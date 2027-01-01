import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const decode = (value) =>
  value.replace(
    /&(?:amp|quot|apos|lt|gt|#(\d+)|#x([\da-f]+));/gi,
    (entity, decimal, hex) =>
      decimal || hex
        ? String.fromCodePoint(parseInt(decimal || hex, hex ? 16 : 10))
        : ({
            "&amp;": "&",
            "&quot;": '"',
            "&apos;": "'",
            "&lt;": "<",
            "&gt;": ">",
          }[entity.toLowerCase()] ?? entity),
  );

function attributes(tag) {
  return Object.fromEntries(
    [
      ...tag.matchAll(/\b([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g),
    ].map(([, key, double, single, bare]) => [
      key.toLowerCase(),
      decode(double ?? single ?? bare),
    ]),
  );
}

export function htmlReferences(html) {
  const references = [];
  const markup = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, "$1</script>")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
  for (const [tag] of markup.matchAll(
    /<(a|link|script|img|source|video|audio|track|iframe)\b[^>]*>/gi,
  )) {
    const attrs = attributes(tag);
    for (const key of ["href", "src", "poster"]) {
      if (attrs[key] !== undefined)
        references.push({
          target: attrs[key],
        });
    }
    if (attrs.srcset && !attrs.srcset.includes("data:"))
      for (const candidate of attrs.srcset.split(","))
        references.push({
          target: candidate.trim().split(/\s+/)[0],
        });
  }
  return references;
}

export function markdownReferences(markdown) {
  const prose = markdown
    .replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1\s*$/gm, "")
    .replace(/`[^`\n]*`/g, "");
  return [
    ...htmlReferences(prose),
    ...[...prose.matchAll(/\]\((<[^>]+>|[^)\s]+)(?:\s+"[^"]*")?\)/g)].map(
      ([, target]) => ({
        target: decode(target.replace(/^<|>$/g, "")),
      }),
    ),
  ];
}

export async function auditLinks({
  origin,
  external = false,
  readme = "",
  request = fetch,
  timeout = 45000,
}) {
  const base = new URL(origin);
  const pending = new Map();
  const results = new Map();
  const fragments = [];
  const errors = [];
  const skipped = new Set();

  function add(target, source) {
    let url;
    try {
      url = new URL(target, source);
    } catch {
      errors.push(`${source}: malformed URL ${target}`);
      return;
    }
    if (!["http:", "https:"].includes(url.protocol)) return;
    const local = url.origin === base.origin;
    if (!local && !external) {
      skipped.add(url.href);
      return;
    }
    if (local && url.hash) fragments.push({ url: url.href, source });
    url.hash = "";
    const key = url.href;
    if (pending.has(key) || results.has(key)) return;
    pending.set(key, { url: key, source, local });
  }

  add(base.href, base.href);
  // README paths are repository-relative, rather than website routes.
  for (const { target } of markdownReferences(readme))
    if (/^(?:https?:)?\/\//i.test(target)) add(target, base.href);

  while (pending.size) {
    const [key, entry] = pending.entries().next().value;
    pending.delete(key);
    results.set(key, entry);
    try {
      // GET matches visitor navigation; many hosts reject HEAD. Consume bodies
      // under the same timeout, including free-host cold starts.
      const response = await request(key, {
        signal: AbortSignal.timeout(timeout),
        redirect: "follow",
      });
      entry.status = response.status;
      entry.final = response.url || key;
      const type = response.headers.get("content-type") ?? "";
      const body = await response.text();
      if (!response.ok) {
        const label = [404, 410].includes(response.status)
          ? "BROKEN"
          : "UNVERIFIED";
        errors.push(
          `${label} ${response.status} ${key} (from ${entry.source})`,
        );
        continue;
      }
      if (entry.local && new URL(entry.final).origin !== base.origin) {
        errors.push(
          `Internal URL redirects outside the site: ${key} -> ${entry.final}`,
        );
        continue;
      }
      if (entry.local && type.includes("text/css"))
        for (const [, quoted, single, bare] of body.matchAll(
          /url\(\s*(?:"([^"]+)"|'([^']+)'|([^\s)]+))\s*\)/gi,
        ))
          add(quoted ?? single ?? bare, entry.final);
      if (entry.local && type.includes("text/html")) {
        entry.ids = new Set(
          [...body.matchAll(/\sid\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(
            ([, double, single]) => decode(double ?? single),
          ),
        );
        for (const reference of htmlReferences(body))
          add(reference.target, entry.final);
      }
    } catch (error) {
      errors.push(`UNVERIFIED ${key}: ${error.message} (from ${entry.source})`);
    }
  }
  for (const { url, source } of fragments) {
    const target = new URL(url);
    let id;
    try {
      id = decodeURIComponent(target.hash.slice(1));
    } catch {
      errors.push(`Malformed fragment ${url} (from ${source})`);
      continue;
    }
    target.hash = "";
    const result = results.get(target.href);
    if (id && result?.ids && !result.ids.has(id))
      errors.push(`Missing fragment ${url} (from ${source})`);
  }
  return { results: [...results.values()], errors, skipped: skipped.size };
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const report = await auditLinks({
    origin: process.env.PORTFOLIO_TEST_ORIGIN || "http://127.0.0.1:3000",
    external: process.argv.includes("--external"),
    readme: fs.readFileSync("README.md", "utf8"),
  });
  for (const result of report.results)
    console.log(
      `${result.status ?? "ERROR"} ${result.url}${result.final && result.final !== result.url ? ` -> ${result.final}` : ""}`,
    );
  for (const error of report.errors) console.error(error);
  console.log(
    `Checked ${report.results.length} URLs; ${report.errors.length} issues; ${report.skipped} external URLs skipped. Email delivery, client-only interactions and external application behavior are not verified.`,
  );
  if (report.errors.length) process.exitCode = 1;
}
