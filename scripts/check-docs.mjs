import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
let root = projectRoot;
const excluded = new Set([
  ".git",
  "node_modules",
  ".next",
  ".tools",
  ".venv",
  "venv",
  "out",
  "generated",
  "private",
  "__pycache__",
]);
let errors = [];
let count = 0;

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isSymbolicLink() || excluded.has(entry.name)) continue;
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name.endsWith(".md")) check(file);
  }
}

function check(file) {
  const relative = path.relative(root, file).replaceAll("\\", "/");
  const entrypoint =
    ["README.md", "AGENTS.md", ".github/pull_request_template.md"].includes(
      relative,
    ) || /^\.agents\/skills\/[^/]+\/SKILL\.md$/.test(relative);
  if (
    !entrypoint &&
    !relative.startsWith("docs/") &&
    !relative.startsWith("content/")
  )
    errors.push(`${relative}: project documentation belongs under docs/`);
  const source = fs.readFileSync(file, "utf8");
  if (source.trimEnd().split(/\r?\n/).length > 600)
    errors.push(
      `${relative}: split maintained Markdown before it exceeds 600 lines`,
    );
  const markdown = source
    .replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1\s*$/gm, "")
    .replace(/`[^`\n]*`/g, "");
  for (const match of markdown.matchAll(
    /\]\((<[^>]+>|[^)\s]+)(?:\s+"[^"]*")?\)/g,
  )) {
    const target = match[1].replace(/^<|>$/g, "");
    if (/^(?:[a-z][\w+.-]*:|#|\/\/)/i.test(target)) continue;
    const local = decodeURIComponent(target.split(/[?#]/)[0]);
    if (!local) continue;
    const resolved = path.resolve(path.dirname(file), local);
    if (!resolved.startsWith(root + path.sep) || !fs.existsSync(resolved))
      errors.push(`${relative}: broken or out-of-project link ${target}`);
  }
  count++;
}

export function checkDocumentation(directory) {
  root = directory;
  errors = [];
  count = 0;
  walk(root);
  return { errors, count };
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const result = checkDocumentation(projectRoot);
  if (result.errors.length) {
    console.error(result.errors.join("\n"));
    process.exit(1);
  }
  console.log(
    `Documentation policy passed (${result.count} Markdown files; locations, links and size). External links and heading anchors are not checked.`,
  );
}
