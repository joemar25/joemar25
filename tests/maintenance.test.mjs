import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { checkDocumentation } from "../scripts/check-docs.mjs";
import { fingerprint } from "../scripts/graphify.mjs";

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-maintenance-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, "docs"));
  return root;
}

test("documentation checks fail for missing links and misplaced guides", (t) => {
  const root = fixture(t);
  fs.writeFileSync(
    path.join(root, "docs", "README.md"),
    "[Guide](missing.md)\n",
  );
  fs.writeFileSync(path.join(root, "TODO.md"), "A competing guide\n");
  const { errors } = checkDocumentation(root);
  assert.equal(errors.length, 2);
  assert.ok(errors.some((error) => error.includes("missing.md")));
  assert.ok(errors.some((error) => error.includes("TODO.md")));
});

test("documentation accepts consolidated guides and ignores examples in code fences", (t) => {
  const root = fixture(t);
  fs.writeFileSync(path.join(root, "README.md"), "[Docs](docs/README.md)\n");
  fs.writeFileSync(
    path.join(root, "docs", "README.md"),
    "```md\n[Example](not-a-real-link.md)\n```\n",
  );
  assert.deepEqual(checkDocumentation(root).errors, []);
});

test("documentation rejects oversized maintained archives and links outside the project", (t) => {
  const root = fixture(t);
  fs.mkdirSync(path.join(root, "docs", "archive"));
  fs.writeFileSync(
    path.join(root, "docs", "archive", "history.md"),
    "line\n".repeat(601),
  );
  fs.writeFileSync(
    path.join(root, "docs", "README.md"),
    "[Outside](../../outside.md)\n",
  );
  assert.equal(checkDocumentation(root).errors.length, 2);
});

test("content links resolve to website routes and reject drafts, missing routes and traversal", (t) => {
  const root = fixture(t);
  for (const directory of [
    "app/about",
    "app/engineering/[slug]",
    "content/articles",
  ]) {
    fs.mkdirSync(path.join(root, directory), { recursive: true });
  }
  fs.writeFileSync(
    path.join(root, "app/about/page.tsx"),
    "export default function Page() {}",
  );
  fs.writeFileSync(
    path.join(root, "app/engineering/[slug]/page.tsx"),
    "export default function Page() {}",
  );
  fs.writeFileSync(
    path.join(root, "content/articles/public.md"),
    "---\npublished: true\n---\n[About](/about)\n[Note](/engineering/public)\n",
  );
  fs.writeFileSync(
    path.join(root, "content/articles/draft.md"),
    "---\npublished: false\n---\n",
  );
  assert.deepEqual(checkDocumentation(root).errors, []);
  fs.appendFileSync(
    path.join(root, "content/articles/public.md"),
    "[Draft](/engineering/draft)\n[Missing](/engineering/missing)\n[Outside](/../about)\n",
  );
  const errors = checkDocumentation(root).errors;
  assert.equal(errors.length, 3);
  assert.ok(
    errors.every((error) =>
      error.includes("unknown or unpublished website route"),
    ),
  );
});

test("graph fingerprints change with maintained source but ignore generated tools and private environment files", (t) => {
  const root = fixture(t);
  fs.writeFileSync(path.join(root, "page.tsx"), "export default 1");
  const original = fingerprint(root).digest("hex");
  fs.mkdirSync(path.join(root, ".tools"));
  fs.writeFileSync(path.join(root, ".tools", "noise.json"), "{}");
  fs.writeFileSync(
    path.join(root, ".env.private.json"),
    '{"test":"private fixture"}',
  );
  assert.equal(fingerprint(root).digest("hex"), original);
  fs.writeFileSync(path.join(root, "page.tsx"), "export default 2");
  assert.notEqual(fingerprint(root).digest("hex"), original);
  const changedSource = fingerprint(root).digest("hex");
  fs.writeFileSync(path.join(root, ".graphifyignore"), "new-exclusion/\n");
  assert.notEqual(fingerprint(root).digest("hex"), changedSource);
});
