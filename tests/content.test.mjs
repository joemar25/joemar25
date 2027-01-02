import assert from "node:assert/strict";
import { test } from "node:test";
import { parseDocuments, readCollection } from "../lib/content.mjs";
import fs from "node:fs";
const published =
  "---\ntitle: Example\nsummary: Public overview\ncategory: Engineering\npublished: true\n---\nPublic content";
test("unapproved and draft case studies never enter public route data", () => {
  const documents = [
    { file: "approved.md", source: published },
    {
      file: "private.md",
      source: "---\npublished: false\n---\nConfidential draft",
    },
    {
      file: "unapproved.md",
      source: "---\ntitle: Unapproved\n---\nUnapproved",
    },
  ];
  assert.deepEqual(
    parseDocuments(documents).map((p) => p.slug),
    ["approved"],
  );
});
test("published content with an unsafe repository link fails the build", () => {
  assert.throws(
    () =>
      parseDocuments([
        {
          file: "unsafe.md",
          source: published.replace(
            "published: true",
            "published: true\nrepository: javascript:alert(1)",
          ),
        },
      ]),
    /invalid repository URL/,
  );
});
test("malformed published content fails instead of creating incomplete pages", () => {
  assert.throws(
    () =>
      parseDocuments([
        {
          file: "broken.md",
          source: published.replace("title: Example\n", ""),
        },
      ]),
    /missing title/,
  );
});
test("only intended content collections can be read", () => {
  assert.throws(() => readCollection("../archive"), /Unknown collection/);
});
test("current content has unique slugs and configured GitHub repository links", () => {
  const projects = readCollection("projects");
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
  for (const project of projects.filter((p) => p.repository))
    assert.match(project.repository, /^https:\/\/github\.com\/joemar25\//);
});

test("published personal journal entries omit code excerpts and internal configuration", () => {
  const articles = readCollection("articles");
  assert.ok(articles.length > 0);
  for (const article of articles) {
    assert.ok(
      !article.content.includes("```"),
      `${article.slug}: public code block`,
    );
    assert.doesNotMatch(
      article.content,
      /process\.env|RESUME_DOWNLOAD|\b(?:lib|app)\/[\w/.-]+/,
    );
  }
});

test("demo links reject unsafe URLs and incomplete availability evidence", () => {
  const demo =
    "demo: https://example.com/\ndemoStatus: reachable\nchecked: '2026-12-08'\n";
  for (const invalid of [
    demo.replace("https://example.com/", "javascript:alert(1)"),
    demo.replace("https://example.com/", "http://example.com/"),
    demo.replace("https://example.com/", "https://user:secret@example.com/"),
    demo.replace("reachable", "working"),
    demo + "demoNote: 5\n",
    demo.replace("checked: '2026-12-08'\n", ""),
    demo.replace("demo: https://example.com/\n", ""),
  ]) {
    assert.throws(() =>
      parseDocuments([
        {
          file: "demo.md",
          source: published.replace(
            "published: true",
            invalid + "published: true",
          ),
        },
      ]),
    );
  }
  assert.equal(
    parseDocuments([
      {
        file: "demo.md",
        source: published.replace("published: true", demo + "published: true"),
      },
    ])[0].demo,
    "https://example.com/",
  );
});

test("README and portfolio preserve the same eight demo destinations", () => {
  const readme = fs.readFileSync("README.md", "utf8");
  const demos = [...readme.matchAll(/\[Demo\]\((https:\/\/[^)]+)\)/g)].map(
    (match) => match[1],
  );
  assert.equal(demos.length, 8);
  assert.deepEqual(
    readCollection("projects")
      .filter((p) => p.demo)
      .map((p) => p.demo)
      .sort(),
    demos.sort(),
  );
});

test("README technology icons are local SVGs with accessible labels", () => {
  const readme = fs.readFileSync("README.md", "utf8");
  const images = [...readme.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
  for (const image of images.filter((tag) =>
    tag.includes('src="public/icons/'),
  )) {
    const file = image.match(/src="([^"]+)"/)[1];
    assert.ok(fs.readFileSync(file, "utf8").includes("<svg"), file);
    assert.match(image, /alt="[^"]+"/);
  }
  assert.ok(!readme.includes("techstack-generator.vercel.app"));
});
