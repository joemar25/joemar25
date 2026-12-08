import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { test } from "node:test";
import { themeBootstrap, themeStorageKey } from "../lib/theme.mjs";

test("theme restoration defaults to Vice, preserves Sage and treats stored values as data", () => {
  for (const [saved, expected] of [
    [null, "vice"],
    ["sage", "sage"],
    ["vice", "vice"],
    ["unknown", "vice"],
    ["vice; globalThis.executed = true", "vice"],
  ]) {
    const document = { documentElement: { dataset: {} } };
    const context = vm.createContext({
      document,
      localStorage: {
        getItem(key) {
          assert.equal(key, themeStorageKey);
          return saved;
        },
      },
    });
    vm.runInContext(themeBootstrap, context);
    assert.equal(document.documentElement.dataset.theme, expected);
    assert.equal(context.executed, undefined);
  }
});

test("blocked preference storage still renders the default Vice theme", () => {
  const document = { documentElement: { dataset: {} } };
  vm.runInNewContext(themeBootstrap, {
    document,
    localStorage: {
      getItem() {
        throw new Error("Storage blocked");
      },
    },
  });
  assert.equal(document.documentElement.dataset.theme, "vice");
});

function luminance(hex) {
  const channels = hex
    .slice(1)
    .match(/../g)
    .map((pair) => {
      const channel = parseInt(pair, 16) / 255;
      return channel <= 0.04045
        ? channel / 12.92
        : ((channel + 0.055) / 1.055) ** 2.4;
    });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

test("both theme palettes preserve AA contrast for normal text, button labels and selections", () => {
  const css = fs.readFileSync("app/globals.css", "utf8");
  for (const selector of [
    /:root\s*\{([^}]+)\}/,
    /:root\[data-theme="vice"\]\s*\{([^}]+)\}/,
  ]) {
    const palette = Object.fromEntries(
      [
        ...css.match(selector)[1].matchAll(/--([\w-]+):\s*(#[a-f\d]{6});/gi),
      ].map((match) => [match[1], match[2]]),
    );
    for (const [foreground, background] of [
      ["ink", "paper"],
      ["muted", "paper"],
      ["paper", "button-hover"],
      ["ink", "accent"],
      ["selection-ink", "accent"],
      ["ink", "node-bg"],
      ["node-cloud-ink", "node-cloud-bg"],
    ]) {
      const values = [
        luminance(palette[foreground]),
        luminance(palette[background]),
      ].sort((a, b) => b - a);
      const ratio = (values[0] + 0.05) / (values[1] + 0.05);
      assert.ok(
        ratio >= 4.5,
        `${foreground} on ${background}: ${ratio.toFixed(2)}:1`,
      );
    }
  }
});
