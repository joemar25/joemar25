import assert from "node:assert/strict";
import { test } from "node:test";
import { readCollection } from "../lib/content.mjs";
import { projectAreas, publishedAreas } from "../lib/project-areas.mjs";

test("every published project belongs to at least one filter", () => {
  const filed = new Set(projectAreas.flatMap(({ slugs }) => slugs));
  assert.deepEqual(
    readCollection("projects")
      .map(({ slug }) => slug)
      .filter((slug) => !filed.has(slug)),
    [],
  );
});

test("empty areas are not offered and counts ignore unpublished slugs", () => {
  const areas = publishedAreas([
    { slug: "entropy-airquant" },
    { slug: "not-listed" },
  ]);
  assert.deepEqual(
    areas.map(({ id, count }) => [id, count]),
    [
      ["web-applications", 1],
      ["cloud-data", 1],
    ],
  );
  assert.deepEqual(publishedAreas([]), []);
});
