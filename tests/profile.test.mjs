import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { profile } from "../lib/profile.mjs";

const files = ["app", "components", "lib"]
  .flatMap((root) =>
    fs
      .readdirSync(root, { recursive: true })
      .map((file) => path.join(root, String(file))),
  )
  .filter(
    (file) =>
      /\.(tsx?|mjs)$/.test(file) && path.basename(file) !== "profile.mjs",
  );

test("personal details are written only in lib/profile.mjs", () => {
  assert.ok(files.length > 40);
  const facts = [
    profile.name,
    profile.role,
    profile.specialization,
    profile.statement,
    profile.location.replace(/^the /, ""),
    profile.ambition,
    profile.background,
    profile.aiPractice.introduction,
    profile.aiPractice.limits,
    ...profile.aiPractice.habits,
    ...profile.focusAreas.map((area) => area.description),
    profile.projectVisibility,
    profile.github,
    profile.linkedin,
    profile.resumeFile,
    ...profile.highlights.map((highlight) => `${highlight}.`),
    ...profile.emails,
  ].map((fact) => fact.toLowerCase());
  for (const file of files) {
    const source = fs
      .readFileSync(file, "utf8")
      .replace(/\s+/g, " ")
      .toLowerCase();
    for (const fact of facts)
      assert.ok(
        !source.includes(fact),
        `${file} repeats "${fact}"; read it from lib/profile.mjs`,
      );
  }
});

test("the resume file name is safe for a download header", () => {
  assert.match(profile.resumeFile, /^[\w-]+\.pdf$/);
});
