import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";

test("focus never toggles the page entry animation, which would replay it as a blink", () => {
  const css = fs.readFileSync("app/globals.css", "utf8");
  assert.match(css, /animation: page-arrive/);
  assert.doesNotMatch(css, /\.page-(content|intro):focus-within/);
});

test("the neon cursor stays visible while the page scrolls", () => {
  const source = fs.readFileSync("components/neon-cursor.tsx", "utf8");
  assert.doesNotMatch(source, /addEventListener\(\s*"scroll"/);
});
