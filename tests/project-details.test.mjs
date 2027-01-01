import assert from "node:assert/strict";
import { test } from "node:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { profile } from "../lib/profile.mjs";
import { projectDetails, embedUrl } from "../lib/project-details.mjs";
import { parseDocuments, readCollection } from "../lib/content.mjs";
import { toolbox, featuredSkills, technologyIcons } from "../lib/toolbox.mjs";

function fixture(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-media-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  fs.mkdirSync(path.join(directory, "projects", "example"), {
    recursive: true,
  });
  for (const name of [
    "before.png",
    "after.png",
    "poster.webp",
    "walkthrough.mp4",
    "walkthrough.webm",
    "animation.gif",
    "captions.vtt",
  ]) {
    fs.writeFileSync(
      path.join(directory, "projects", "example", name),
      name === "captions.vtt"
        ? "WEBVTT\n"
        : "Synthetic test asset; not public media",
    );
  }
  fs.writeFileSync(
    path.join(directory, "projects", "example", "architecture.svg"),
    '<svg xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10"/></svg>',
  );
  return directory;
}
const image = {
  type: "image",
  approved: true,
  title: "Synthetic interface",
  description: "An isolated test fixture.",
  src: "/projects/example/before.png",
  alt: "Synthetic test image",
  width: 640,
  height: 400,
};

test("optional project sections stay empty and unapproved media never becomes public", () => {
  const result = projectDetails(
    { media: [{ ...image, approved: false, src: "/missing.png" }] },
    "project.md",
  );
  assert.deepEqual(result.media, []);
  assert.deepEqual(result.metrics, []);
  assert.deepEqual(result.stack, []);
  assert.equal(result.cover, undefined);
});

test("all supported media kinds preserve their captions and accessible alternatives", (t) => {
  const directory = fixture(t);
  const result = projectDetails(
    {
      cover: image,
      media: [
        image,
        { ...image, type: "gif", src: "/projects/example/animation.gif" },
        {
          ...image,
          type: "diagram",
          src: "/projects/example/architecture.svg",
        },
        {
          ...image,
          type: "comparison",
          after: "/projects/example/after.png",
          afterAlt: "After the change",
        },
        {
          type: "video",
          approved: true,
          title: "Silent workflow",
          description: "Synthetic workflow",
          src: "/projects/example/walkthrough.mp4",
          poster: "/projects/example/poster.webp",
          transcript: "A user opens the synthetic example.",
        },
        {
          type: "video",
          approved: true,
          title: "Captioned workflow",
          description: "Synthetic workflow",
          src: "/projects/example/walkthrough.webm",
          captions: "/projects/example/captions.vtt",
        },
        {
          type: "embed",
          approved: true,
          title: "External walkthrough",
          description: "An approved external video.",
          src: "https://www.youtube-nocookie.com/embed/abcdefghijk",
        },
      ],
    },
    "project.md",
    directory,
  );
  assert.equal(result.media.length, 7);
  assert.equal(result.cover.alt, image.alt);
  assert.equal(result.media[3].afterAlt, "After the change");
  assert.ok(result.media[4].transcript);
  assert.ok(result.media[5].captions);
});

test("approved media rejects missing assets, traversal, remote images, active SVGs and incomplete accessibility", (t) => {
  const directory = fixture(t);
  for (const src of [
    "/projects/example/missing.png",
    "/projects/../secret.png",
    "/projects/%2e%2e/secret.png",
    "https://example.com/image.png",
    "//example.com/image.png",
    "/projects/example/before.png?x=1",
  ]) {
    assert.throws(() =>
      projectDetails({ media: [{ ...image, src }] }, "project.md", directory),
    );
  }
  for (const svg of [
    '<svg onload="alert(1)"/>',
    "<svg><script>alert(1)</script></svg>",
    '<svg><use href="https://example.com/"/></svg>',
    '<svg><style>@import "https://example.com/";</style></svg>',
  ]) {
    fs.writeFileSync(
      path.join(directory, "projects", "example", "unsafe.svg"),
      svg,
    );
    assert.throws(
      () =>
        projectDetails(
          { media: [{ ...image, src: "/projects/example/unsafe.svg" }] },
          "project.md",
          directory,
        ),
      /active SVG/,
    );
  }
  assert.throws(
    () =>
      projectDetails(
        { media: [{ ...image, alt: "" }] },
        "project.md",
        directory,
      ),
    /alt text/,
  );
  assert.throws(
    () =>
      projectDetails(
        { media: [{ ...image, src: "/projects/example/animation.gif" }] },
        "project.md",
        directory,
      ),
    /invalid local media path/,
  );
  assert.throws(
    () =>
      projectDetails(
        { media: [{ ...image, width: 0 }] },
        "project.md",
        directory,
      ),
    /dimensions/,
  );
  assert.throws(
    () =>
      projectDetails(
        {
          media: [
            {
              ...image,
              type: "video",
              src: "/projects/example/walkthrough.mp4",
            },
          ],
        },
        "project.md",
        directory,
      ),
    /captions or a text transcript/,
  );
  assert.throws(
    () =>
      projectDetails(
        {
          cover: {
            ...image,
            type: "gif",
            src: "/projects/example/animation.gif",
          },
        },
        "project.md",
        directory,
      ),
    /static thumbnail/,
  );
});

test("external video embeds accept only explicit provider paths without autoplay or tracking parameters", () => {
  assert.equal(
    embedUrl("https://player.vimeo.com/video/12345"),
    "https://player.vimeo.com/video/12345",
  );
  for (const value of [
    "javascript:alert(1)",
    "https://example.com/embed/abcdefghijk",
    "https://www.youtube-nocookie.com.evil.test/embed/abcdefghijk",
    "https://www.youtube-nocookie.com/embed/abcdefghijk?autoplay=1",
    "https://www.youtube.com/watch?v=abcdefghijk",
  ])
    assert.throws(() => embedUrl(value));
});

test("professional publication and numerical results require explicit evidence", () => {
  assert.throws(
    () => projectDetails({ classification: "Professional" }, "project.md"),
    /disclosure approval/,
  );
  const metric = {
    label: "Synthetic benchmark",
    value: "12 ms",
    context: "Isolated synthetic test, not a production claim.",
    source: "https://example.com/evidence",
    verified: true,
  };
  assert.equal(
    projectDetails({ metrics: [metric] }, "project.md").metrics[0].value,
    "12 ms",
  );
  for (const invalid of [
    { ...metric, verified: false },
    { ...metric, value: "—%" },
    { ...metric, source: "" },
    { ...metric, context: "" },
  ])
    assert.throws(() => projectDetails({ metrics: [invalid] }, "project.md"));
  assert.deepEqual(
    parseDocuments([
      {
        file: "draft.md",
        source:
          "---\npublished: false\nclassification: Professional\nmetrics: [unverified]\n---\nPrivate draft",
      },
    ]),
    [],
  );
});

test("featured work and shared tools have inspectable source and local icons", () => {
  const projects = readCollection("projects");
  assert.equal(projects.filter((project) => project.featured).length, 4);
  assert.ok(
    projects
      .filter((project) => project.featured)
      // The loader already rejects published professional work without approval.
      .every(
        (project) =>
          project.stack.length > 0 &&
          (project.repository || project.classification === "Professional"),
      ),
  );
  const tools = toolbox.flatMap((group) => group.tools);
  assert.equal(new Set(tools.map((tool) => tool.name)).size, tools.length);
  assert.ok(
    featuredSkills.every(
      (skill) =>
        tools.some((tool) => tool.name === skill) && technologyIcons[skill],
    ),
  );
  for (const tool of tools.filter((tool) => tool.icon))
    assert.ok(fs.existsSync(`public/icons/${tool.icon}.svg`));
  assert.equal(
    projects.find((project) => project.slug === "entropy-airquant").repository,
    "https://github.com/joemar25/Entropy",
  );
});

test("profile synchronization detects drift, preserves other content and handles Windows line endings", (t) => {
  const directory = fixture(t);
  const file = path.join(directory, "README.md");
  const script = fileURLToPath(
    new URL("../scripts/sync-profile.mjs", import.meta.url),
  );
  const run = (...args) =>
    spawnSync(process.execPath, [script, ...args], {
      cwd: directory,
      encoding: "utf8",
    });
  fs.writeFileSync(
    file,
    "# Keep this header\r\n<!-- BEGIN:introduction -->\r\nold\r\n<!-- END:introduction -->\r\nKeep this middle\r\n<!-- BEGIN:toolbox -->\r\nstale\r\n<!-- END:toolbox -->\r\nKeep this footer\r\n",
  );
  assert.notEqual(run("--check").status, 0);
  assert.ok(fs.readFileSync(file, "utf8").includes("stale"));
  assert.equal(run().status, 0);
  const updated = fs.readFileSync(file, "utf8");
  assert.ok(updated.startsWith("# Keep this header\r\n"));
  assert.ok(updated.endsWith("Keep this footer\r\n"));
  assert.ok(updated.includes("Next.js"));
  assert.ok(updated.includes("END:introduction -->\r\nKeep this middle\r\n"));
  assert.ok(updated.includes(`>${profile.role}</h3>`));
  assert.equal(run("--check").status, 0);
  fs.writeFileSync(file, "# Missing markers\n");
  assert.notEqual(run().status, 0);
});

test("build packaging check fails when a trace includes private workspace files", (t) => {
  const directory = fixture(t);
  const server = path.join(directory, ".next", "server");
  fs.mkdirSync(server, { recursive: true });
  const trace = path.join(server, "route.nft.json");
  const script = fileURLToPath(new URL("./build-trace.mjs", import.meta.url));
  const run = () =>
    spawnSync(process.execPath, [script], { cwd: directory, encoding: "utf8" });
  fs.writeFileSync(trace, JSON.stringify({ files: ["../../lib/content.mjs"] }));
  assert.equal(run().status, 0);
  for (const file of [
    "../../.env",
    "../../.env.local",
    "../../private/resume.pdf",
    "../../.tools/tool.py",
    "../../archive/retired.py",
    "../../.git/config",
  ]) {
    fs.writeFileSync(trace, JSON.stringify({ files: [file] }));
    assert.notEqual(run().status, 0, file);
  }
});
