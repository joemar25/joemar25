import assert from "node:assert/strict";
import { test } from "node:test";
import {
  auditLinks,
  htmlReferences,
  markdownReferences,
} from "../scripts/check-links.mjs";

test("link extraction preserves queries, quoted apostrophes, source sets and posters, without crawling script data", () => {
  const refs = htmlReferences(`
    <!-- <a href="/ignored-comment"> -->
    <script src="/bundle.js">const example = '<a href="/ignored-script">';</script>
    <a href="/projects?area=cloud&amp;page=2#results">Projects</a>
    <img src='/cover.webp' srcset="/small.webp 1x, /large.webp 2x">
    <video src="/demo.mp4" poster="/poster.webp"></video>
    <a href="https://example.test/?text='hello'">Example</a>
  `);
  assert.deepEqual(
    refs.map(({ target }) => target),
    [
      "/bundle.js",
      "/projects?area=cloud&page=2#results",
      "/cover.webp",
      "/small.webp",
      "/large.webp",
      "/demo.mp4",
      "/poster.webp",
      "https://example.test/?text='hello'",
    ],
  );
  assert.deepEqual(
    markdownReferences(
      '```md\n[Example](https://ignored.test)\n```\n[Real](https://example.test)\n<img src="https://image.test/?a=1&amp;b=2">',
    ).map(({ target }) => target),
    ["https://image.test/?a=1&b=2", "https://example.test"],
  );
});

const origin = "http://portfolio.test";
function site(routes, requested) {
  return async (url) => {
    requested.push(url);
    const [body, status = 200, type = "text/html", final] = routes[
      url.slice(origin.length)
    ] ?? ["Missing", 404];
    const response = new Response(body, {
      status,
      headers: { "content-type": type },
    });
    Object.defineProperty(response, "url", { value: final ?? url });
    return response;
  };
}

test("crawler follows nested routes, query filters, fragments, CSS assets and optimized images, and deduplicates", async () => {
  const requested = [];
  const request = site(
    {
      "/": [
        '<a href="/projects?area=web#list">Web</a><a href="/projects?area=web#list">Again</a><link href="/styles.css"><img src="/_next/image?url=%2Fcover.webp&amp;w=640"><a href="mailto:hello@example.test">Email</a><a href="https://external.test">External</a>',
      ],
      "/projects?area=web": [
        '<main id="list"><a href="/detail">Detail</a></main>',
      ],
      "/detail": ['<a href="/#main">Home</a><main id="detail">Detail</main>'],
      "/styles.css": [
        'body { background: url("/cursor.svg"); mask: url(data:image/svg+xml,test); }',
        200,
        "text/css",
      ],
      "/cursor.svg": ["<svg></svg>", 200, "image/svg+xml"],
      "/_next/image?url=%2Fcover.webp&w=640": ["image", 200, "image/webp"],
    },
    requested,
  );
  const report = await auditLinks({ origin, request });
  assert.deepEqual(report.errors, [
    `Missing fragment ${origin}/#main (from ${origin}/detail)`,
  ]);
  assert.equal(requested.length, 6);
  assert.equal(report.skipped, 1);
  assert.ok(requested.includes(`${origin}/cursor.svg`));
  assert.equal(requested.filter((url) => url.includes("area=web")).length, 1);
});

test("crawler reports missing routes and assets, blocked external checks and fetch errors without calling them dead links", async () => {
  const routes = site(
    {
      "/": [
        '<a href="/missing">Missing</a><img src="/gone.webp"><a href="/timeout">Timeout</a><a href="https://blocked.test">Blocked</a><a href="/redirect">Redirect</a>',
      ],
      "/gone.webp": ["Gone", 410],
      "/redirect": ["Elsewhere", 200, "text/html", "https://external.test/"],
    },
    [],
  );
  const request = (url) => {
    if (url === "https://blocked.test/")
      return new Response("Blocked", { status: 403 });
    if (url.endsWith("/timeout")) throw new Error("request timed out");
    return routes(url);
  };
  const report = await auditLinks({ origin, request, external: true });
  assert.equal(report.errors.length, 5);
  assert.ok(report.errors.some((error) => error.startsWith("BROKEN 404")));
  assert.ok(report.errors.some((error) => error.startsWith("BROKEN 410")));
  assert.ok(report.errors.some((error) => error.startsWith("UNVERIFIED 403")));
  assert.ok(report.errors.some((error) => error.includes("request timed out")));
  assert.ok(report.errors.some((error) => error.includes("redirects outside")));
});
