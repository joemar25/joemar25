// Run against a production server: npm start -- --port 3000
// Then: node tests/smoke.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { readCollection } from "../lib/content.mjs";
import { projectAreas } from "../lib/project-areas.mjs";
const origin = process.env.PORTFOLIO_TEST_ORIGIN || "http://127.0.0.1:3000";
const cases = [
  ["/", 200, "Software for"],
  ["/about", 200, "Joemar"],
  ["/projects", 200, "GitHub Followers Checker"],
  ["/projects/github-followers-checker", 200, "View source on GitHub"],
  ["/projects/entropy-airquant", 200, "Entropy AirQuant"],
  ["/projects/microservices", 200, "Microservices"],
  ["/engineering", 200, "There are no published articles yet"],
  ["/contact", 200, "Download my resume"],
  ["/resume", 200, "Download my resume"],
  ["/projects/nonexistent", 404, "Page not found"],
  ["/engineering/nonexistent", 404, "Page not found"],
  ["/admin", 404, "Page not found"],
  ["/blogs/create", 404, "Page not found"],
  ...readCollection("projects").map((project) => [
    `/projects/${project.slug}`,
    200,
    project.demo ?? project.repository ?? project.title,
  ]),
  ...fs
    .readdirSync("content/projects")
    .filter(
      (file) =>
        file.endsWith(".md") &&
        !readCollection("projects").some(
          (project) => `${project.slug}.md` === file,
        ),
    )
    .map((file) => [`/projects/${file.slice(0, -3)}`, 404, "Page not found"]),
];
for (const [route, status, expected] of cases) {
  const response = await fetch(new URL(route, origin));
  const body = await response.text();
  assert.equal(response.status, status, route);
  assert.ok(body.includes(expected), `${route}: expected content missing`);
  if (status === 200) {
    const navigation = body.match(
      /<nav\b[^>]*aria-label="Main navigation"[^>]*>([\s\S]*?)<\/nav>/,
    )?.[1];
    assert.ok(navigation, `${route}: primary navigation missing`);
    const currentLinks = [...navigation.matchAll(/<a\b[^>]*>/g)].filter(
      (match) => match[0].includes('aria-current="page"'),
    );
    const currentSection = ["/projects", "/about", "/engineering"].find(
      (href) => route === href || route.startsWith(`${href}/`),
    );
    assert.equal(
      currentLinks.length,
      currentSection ? 1 : 0,
      `${route}: active navigation count`,
    );
    if (currentSection)
      assert.ok(
        currentLinks[0][0].includes(`href="${currentSection}"`),
        `${route}: wrong active navigation section`,
      );
    assert.ok(!body.includes("mailto:"), `${route}: personal email exposed`);
    assert.ok(
      body.includes('name="description"'),
      `${route}: missing description`,
    );
    assert.ok(
      body.includes("Skip to content"),
      `${route}: missing keyboard skip link`,
    );
  }
  console.log(`PASS ${status} ${route}`);
}

const download = await fetch(new URL("/resume-file/download", origin));
const cursorAsset = await fetch(new URL("/cursors/neon-arrow.svg", origin));
assert.equal(cursorAsset.status, 200, "Custom cursor asset must be available");
assert.ok(cursorAsset.headers.get("content-type").includes("image/svg+xml"));
console.log("PASS 200 /cursors/neon-arrow.svg");
assert.ok(
  [403, 503].includes(download.status),
  "Ungated resume download must fail",
);
assert.ok(download.headers.get("cache-control").includes("no-store"));
assert.equal(download.headers.get("referrer-policy"), "no-referrer");
console.log(`PASS ${download.status} /resume-file/download (no token)`);

const invalidRequest = await fetch(new URL("/api/resume", origin), {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: "null",
});
assert.ok([400, 403, 503].includes(invalidRequest.status));
assert.ok(invalidRequest.headers.get("cache-control").includes("no-store"));
console.log(`PASS ${invalidRequest.status} /api/resume (invalid request)`);

const icons = fs
  .readdirSync("public/icons")
  .filter((file) => file.endsWith(".svg"));
for (const icon of icons) {
  const response = await fetch(new URL(`/icons/${icon}`, origin));
  assert.equal(response.status, 200, icon);
  assert.match(response.headers.get("content-type"), /image\/svg\+xml/);
  assert.ok((await response.text()).includes("<svg"), icon);
}
console.log(`PASS ${icons.length} local SVG asset responses`);

const homepage = await fetch(new URL("/", origin)).then((response) =>
  response.text(),
);
const catalog = await fetch(new URL("/projects", origin)).then((response) =>
  response.text(),
);
assert.ok(
  homepage.includes('data-theme="vice"'),
  "Vice theme must be the server default",
);
assert.ok(
  homepage.includes('aria-label="Website theme"'),
  "Theme selector missing",
);
assert.ok(
  homepage.includes('data-theme-value="vice"'),
  "Vice theme option missing",
);
assert.ok(
  homepage.includes('aria-haspopup="menu"'),
  "Custom theme menu missing",
);
assert.equal((homepage.match(/class="project-card"/g) || []).length, 3);
const projectCount = readCollection("projects").length;
for (const area of projectAreas) {
  const href = `/projects?area=${area.id}`;
  assert.ok(
    homepage.includes(`href="${href}"`),
    `${area.id}: home link missing`,
  );
  const response = await fetch(new URL(href, origin));
  assert.equal(response.status, 200);
  const html = await response.text();
  const expected = readCollection("projects").filter((project) =>
    area.slugs.includes(project.slug),
  );
  assert.equal(
    (html.match(/class="project-card"/g) || []).length,
    expected.length,
  );
  for (const project of readCollection("projects")) {
    assert.equal(
      html.includes(`href="/projects/${project.slug}"`),
      expected.some((item) => item.slug === project.slug),
      `${area.id}: incorrect visibility for ${project.slug}`,
    );
  }
  assert.ok(
    [...html.matchAll(/<a\b[^>]*>/g)].some(
      ([tag]) =>
        tag.includes(`href="${href}"`) && tag.includes('aria-current="page"'),
    ),
    `${area.id}: selected filter missing`,
  );
  if (!expected.length)
    assert.ok(html.includes("No published projects in this area yet"));
}
for (const query of ["area=unknown", "area=web-applications&area=cloud-data"]) {
  const html = await fetch(new URL(`/projects?${query}`, origin)).then(
    (response) => response.text(),
  );
  assert.equal(
    (html.match(/class="project-card"/g) || []).length,
    projectCount,
  );
}
console.log(
  "PASS four engineering-area links, filtered cards, empty state and unrecognized queries",
);
assert.equal(
  (catalog.match(/class="project-card"/g) || []).length,
  projectCount,
);
assert.ok(
  catalog.includes(`<span>${String(projectCount).padStart(2, "0")}</span>`),
);
console.log(
  `PASS 3 featured cards, ${projectCount} catalog cards, two-digit numbering`,
);

const evidencePage = await fetch(
  new URL("/projects/portfolio-engineering", origin),
).then((response) => response.text());
assert.ok(evidencePage.includes("Project demonstrations"));
assert.ok(evidencePage.includes("/projects/portfolio/content-and-resume.svg"));
const diagram = await fetch(
  new URL("/projects/portfolio/content-and-resume.svg", origin),
);
assert.equal(diagram.status, 200);
assert.match(diagram.headers.get("content-type"), /image\/svg\+xml/);
const simplePage = await fetch(new URL("/projects/word-to-pdf", origin)).then(
  (response) => response.text(),
);
assert.ok(!simplePage.includes('aria-label="Project demonstrations"'));
assert.ok(!simplePage.includes('aria-label="Verified project results"'));
assert.ok(!homepage.includes("Enterprise Logistics Management Platform"));
const about = await fetch(new URL("/about", origin)).then((response) =>
  response.text(),
);
assert.ok(about.includes("AI-assisted engineering"));
console.log(
  "PASS project media, hidden empty sections, draft exclusion and professional positioning",
);

const nonces = new Set();
for (const route of ["/", "/", "/projects/word-to-pdf", "/nonexistent"]) {
  const response = await fetch(new URL(route, origin), {
    headers: { "x-nonce": "attacker" },
  });
  const html = await response.text();
  const policy = response.headers.get("content-security-policy");
  const nonce = policy?.match(/script-src[^;]*'nonce-([^']+)'/)?.[1];
  assert.ok(nonce && nonce !== "attacker", `${route}: CSP nonce missing`);
  nonces.add(nonce);
  const scripts = [...html.matchAll(/<script\b[^>]*>/g)];
  assert.ok(scripts.length > 0);
  for (const [tag] of scripts)
    assert.ok(tag.includes(`nonce="${nonce}"`), `${route}: blocked ${tag}`);
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.ok(response.headers.get("strict-transport-security"));
  assert.equal(response.headers.get("x-powered-by"), null);
}
assert.equal(nonces.size, 4, "Every response needs a fresh nonce");
console.log("PASS security headers and per-request script nonces");
