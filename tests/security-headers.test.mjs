import assert from "node:assert/strict";
import test from "node:test";
import {
  contentSecurityPolicy,
  securityHeaders,
} from "../lib/security-headers.mjs";

const directive = (policy, name) =>
  policy.split("; ").find((item) => item.startsWith(`${name} `));

test("production policy blocks inline scripts, eval, framing and plugins", () => {
  const policy = contentSecurityPolicy("abc123");
  const scripts = directive(policy, "script-src");
  assert.ok(scripts.includes("'nonce-abc123'"));
  assert.ok(!scripts.includes("unsafe"));
  assert.ok(!directive(policy, "style-src").includes("unsafe"));
  assert.equal(directive(policy, "frame-ancestors"), "frame-ancestors 'none'");
  assert.equal(directive(policy, "object-src"), "object-src 'none'");
  assert.equal(directive(policy, "base-uri"), "base-uri 'none'");
});

test("development alone allows eval", () => {
  assert.ok(contentSecurityPolicy("n", true).includes("'unsafe-eval'"));
  assert.ok(!contentSecurityPolicy("n").includes("'unsafe-eval'"));
});

test("static headers are present once", () => {
  const keys = securityHeaders.map(({ key }) => key);
  assert.equal(new Set(keys).size, keys.length);
  for (const key of ["Strict-Transport-Security", "X-Frame-Options"])
    assert.ok(keys.includes(key));
});
