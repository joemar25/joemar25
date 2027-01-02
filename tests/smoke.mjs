// Run against a production server: npm start -- --port 3000
// Then: node tests/smoke.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { readCollection } from "../lib/content.mjs";
import { toolbox } from "../lib/toolbox.mjs";
import { projectAreas, publishedAreas } from "../lib/project-areas.mjs";
const origin = process.env.PORTFOLIO_TEST_ORIGIN || "http://127.0.0.1:3000";
const resumeEnabled = process.env.PORTFOLIO_TEST_RESUME_ENABLED === "true";
const cases = [
  ["/", 200, "View my projects"],
  ["/about", 200, "Joemar"],
  ["/projects", 200, "GitHub Followers Checker"],
  ["/projects/github-followers-checker", 200, "View source on GitHub"],
  ["/projects/entropy-airquant", 200, "Entropy AirQuant"],
  ["/projects/microservices", 200, "Microservices"],
  [
    "/engineering",
    200,
    "Short notes on software, life and what keeps me motivated",
  ],
  ["/play", 200, "Pick a game."],
  ["/play/snake", 200, "Avoid the walls"],
  ["/play/2048", 200, "Slide matching tiles"],
  ["/play/neon-drift", 200, "Steer through the gaps"],
  ["/play/tic-tac-toe", 200, "Play against"],
  ["/play/nonexistent", 404, "Page not found"],
  ["/contact", 200, "Email and profiles"],
  [
    "/resume",
    resumeEnabled ? 200 : 404,
    resumeEnabled ? "Download my resume" : "Page not found",
  ],
  ["/projects/nonexistent", 404, "Page not found"],
  ["/engineering/nonexistent", 404, "Page not found"],
  ["/admin", 404, "Page not found"],
  ["/blogs/create", 404, "Page not found"],
  ...readCollection("projects").map((project) => [
    `/projects/${project.slug}`,
    200,
    project.demo ?? project.repository ?? project.title,
  ]),
  ...readCollection("articles").map((article) => [
    `/engineering/${article.slug}`,
    200,
    article.title,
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
    assert.equal(
      body.includes('href="/resume"'),
      resumeEnabled,
      `${route}: resume link visibility must follow the server switch`,
    );
    if (route === "/about") {
      assert.ok(body.includes('aria-label="Tic-tac-toe board"'));
      assert.ok(body.includes("New round"));
    }
    for (const [anchor] of body.matchAll(/<a\b[^>]*>/g)) {
      const href = anchor.match(/\bhref="([^"]*)"/)?.[1] ?? "";
      if (/^(https?:)?\/\//i.test(href)) {
        assert.ok(
          anchor.includes('target="_blank"'),
          `${route}: external link must open a new tab: ${href}`,
        );
        const rel = anchor.match(/\brel="([^"]*)"/)?.[1].split(/\s+/) ?? [];
        assert.ok(
          rel.includes("noopener") && rel.includes("noreferrer"),
          `${route}: external link must isolate the new tab: ${href}`,
        );
      } else {
        assert.ok(
          !anchor.includes('target="_blank"'),
          `${route}: internal/email link should retain its native behavior: ${href}`,
        );
      }
    }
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
    assert.equal(
      /<a\b(?=[^>]*class="header-contact")(?=[^>]*aria-current="page")[^>]*>/.test(
        body,
      ),
      route === "/contact",
      `${route}: header contact current state`,
    );
    assert.ok(
      !/<a\b[^>]*href="[/#][^"]*"[^>]*>(?:(?!<\/a>)[\s\S])*↗/.test(body),
      `${route}: ↗ is reserved for external links`,
    );
    if (route === "/contact") {
      assert.ok(body.includes("Main email") && body.includes("Backup email"));
      for (const email of [
        "joemar.cardino00@gmail.com",
        "joemar.cardino000@gmail.com",
      ]) {
        assert.ok(body.includes(`href="mailto:${email}"`));
        assert.ok(body.includes(`aria-label="Copy ${email}"`));
      }
      for (const label of ["LinkedIn URL", "GitHub URL"]) {
        assert.ok(body.includes(`aria-label="Copy ${label}"`));
      }
    } else {
      assert.ok(!body.includes("mailto:"), `${route}: unexpected email link`);
    }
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
  (resumeEnabled ? [403, 503] : [404]).includes(download.status),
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
assert.ok(
  (resumeEnabled ? [400, 403, 503] : [404]).includes(invalidRequest.status),
);
assert.ok(invalidRequest.headers.get("cache-control").includes("no-store"));
console.log(`PASS ${invalidRequest.status} /api/resume (invalid request)`);
if (!resumeEnabled) {
  for (const route of [
    "/resume?RESUME_DOWNLOAD=true",
    "/resume-file/download?token=synthetic-token&RESUME_DOWNLOAD=true",
  ]) {
    const response = await fetch(new URL(route, origin));
    assert.equal(
      response.status,
      404,
      `${route}: query must not override server switch`,
    );
  }
}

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
assert.equal(
  (homepage.match(/class="project-card(?:\s[^"]*)?"/g) || []).length,
  4,
);
const projectCount = readCollection("projects").length;
for (const area of projectAreas) {
  const href = `/projects?area=${area.id}`;
  const linked = publishedAreas(readCollection("projects")).some(
    ({ id }) => id === area.id,
  );
  for (const [name, html] of Object.entries({ homepage, catalog }))
    assert.equal(
      html.includes(`href="${href}"`),
      linked,
      `${area.id}: ${name} links only areas with projects`,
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
  assert.equal(
    [...html.matchAll(/<a\b[^>]*>/g)].some(
      ([tag]) =>
        tag.includes(`href="${href}"`) && tag.includes('aria-current="page"'),
    ),
    linked,
    `${area.id}: selected filter state`,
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
  "PASS populated engineering-area links, filtered cards, empty state and unrecognized queries",
);
assert.equal(
  (catalog.match(/class="project-card"/g) || []).length,
  projectCount,
);
const cards = catalog.split('class="project-card"').slice(1);
assert.ok(
  cards.every((card) => card.includes("<img")),
  "every published project card shows a picture",
);
assert.deepEqual(
  [
    ...catalog.matchAll(
      /href="\/projects\/([a-z0-9-]+)" class="project-card"|class="project-card" href="\/projects\/([a-z0-9-]+)"/g,
    ),
  ]
    .slice(0, 4)
    .map((match) => match[1] ?? match[2]),
  ["courier-operations", "courier-mobile", "courier-desktop", "hub-data-sync"],
  "company case studies lead, main system first",
);
console.log(
  `PASS 4 featured cards, ${projectCount} catalog cards, all with pictures`,
);

const evidencePage = await fetch(
  new URL("/projects/courier-operations", origin),
).then((response) => response.text());
assert.ok(evidencePage.includes("A closer look"));
assert.ok(
  evidencePage.includes("/projects/company-work/courier-operations-detail.svg"),
);
assert.match(evidencePage, /<dialog[^>]*class="lightbox"/);
assert.ok(!evidencePage.includes("full-size"));
const diagram = await fetch(
  new URL("/projects/company-work/courier-operations-detail.svg", origin),
);
assert.equal(diagram.status, 200);
assert.match(diagram.headers.get("content-type"), /image\/svg\+xml/);
for (const page of [homepage, evidencePage])
  assert.match(page, /property="og:image" content="[^"]*opengraph-image/);
const simplePage = await fetch(
  new URL("/projects/cpu-scheduling", origin),
).then((response) => response.text());
assert.ok(!simplePage.includes('aria-label="A closer look"'));
assert.ok(simplePage.includes("See it work") && simplePage.includes("7.5 ms"));
assert.ok(!simplePage.includes('aria-label="Verified project results"'));
assert.ok(!homepage.includes("Enterprise Logistics Management Platform"));
const about = await fetch(new URL("/about", origin)).then((response) =>
  response.text(),
);
assert.ok(about.includes("How I use AI"));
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

const notes = readCollection("articles");
const notesPage = await fetch(new URL("/engineering", origin)).then(
  (response) => response.text(),
);
assert.ok(notes.length > 0, "Engineering needs published notes");
for (const note of notes) {
  assert.ok(
    notesPage.includes(`href="/engineering/${note.slug}"`),
    `Missing article card: ${note.slug}`,
  );
  const html = await fetch(new URL(`/engineering/${note.slug}`, origin)).then(
    (response) => response.text(),
  );
  assert.ok(html.includes('property="og:type" content="article"'));
  assert.match(html, /property="og:image" content="[^"]*opengraph-image/);
  assert.ok(html.includes('name="author" content="Joemar Jane Cardiño"'));
  assert.ok(html.includes("← All writing"));
  assert.ok(html.includes("Keep thinking."));
}
for (const category of new Set(notes.map((note) => note.category))) {
  const topic = category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const html = await fetch(new URL(`/engineering?topic=${topic}`, origin)).then(
    (response) => response.text(),
  );
  for (const note of notes) {
    assert.equal(
      html.includes(`href="/engineering/${note.slug}"`),
      note.category === category,
      `Article filter: ${topic} / ${note.slug}`,
    );
  }
}
const unknownTopic = await fetch(
  new URL("/engineering?topic=unknown", origin),
).then((response) => response.text());
assert.equal(
  (unknownTopic.match(/class="note-card(?: note-card-featured)?"/g) ?? [])
    .length,
  notes.length,
);
console.log(
  `PASS ${notes.length} engineering notes, authorship/sharing metadata and topic filters`,
);

const plainResponse = await fetch(new URL("/plain", origin));
assert.equal(plainResponse.status, 200);
const plainPage = await plainResponse.text();
const plainBody = plainPage.slice(0, plainPage.indexOf("</main>"));
for (const expected of [
  "<h1>Joemar Jane Cardiño</h1>",
  'href="mailto:joemar.cardino00@gmail.com"',
  'href="https://github.com/joemar25"',
  'href="https://www.linkedin.com/in/joemar25"',
])
  assert.ok(plainBody.includes(expected), `/plain: missing ${expected}`);
for (const chrome of ["<header", "<nav", "<img", "neon-cursor", "page-content"])
  assert.ok(!plainBody.includes(chrome), `/plain: unexpected ${chrome}`);
for (const [collection, base] of [
  ["projects", "/projects"],
  ["articles", "/engineering"],
])
  for (const entry of readCollection(collection))
    assert.ok(
      plainBody.includes(`href="${base}/${entry.slug}"`),
      `/plain: missing ${entry.slug}`,
    );
for (const { name } of toolbox.flatMap((group) => group.tools))
  assert.ok(plainBody.includes(name), `/plain: missing ${name}`);
assert.equal(plainBody.includes('href="/resume"'), resumeEnabled);
console.log("PASS plain view: facts and contact links without site chrome");
