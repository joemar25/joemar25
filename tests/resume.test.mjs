import assert from "node:assert/strict";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import {
  resumeDownloadEnabled,
  disabledResumeResponse,
} from "../lib/resume-availability.mjs";
import {
  downloadToken,
  validDownloadToken,
  resumeConfig,
  resumePdf,
  requestResume,
  downloadResume,
} from "../lib/resume.mjs";

const now = 1796688000000;
const secret = "synthetic-test-secret-32-characters-only";
const env = {
  RESUME_DOWNLOAD: "true",
  NODE_ENV: "production",
  RESUME_SITE_URL: "https://portfolio.example",
  RESUME_FILE_PATH: "private/resume.pdf",
  RESUME_DOWNLOAD_SECRET: secret,
  RESEND_API_KEY: "synthetic-key",
  RESUME_EMAIL_FROM: "resume@portfolio.example",
  TURNSTILE_SITE_KEY: "synthetic-site-key",
  TURNSTILE_SECRET_KEY: "synthetic-secret",
};
const input = {
  email: "Recruiter@example.com",
  consent: true,
  challenge: "synthetic-challenge",
};
function request(body = input, origin = env.RESUME_SITE_URL) {
  return new Request(`${origin}/api/resume`, {
    method: "POST",
    headers: { origin, "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}
async function fixture(t) {
  const directory = await mkdtemp(path.join(os.tmpdir(), "portfolio-resume-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const file = path.join(directory, "resume.pdf");
  await writeFile(file, "%PDF-1.7\nsynthetic test bytes");
  return { ...resumeConfig(env), file };
}
const verified = {
  success: true,
  hostname: "portfolio.example",
  action: "resume",
};

test("resume switch requires explicit true, denies configured access when off and disables caching", () => {
  assert.equal(resumeDownloadEnabled({ resume_download: "true" }), false);
  for (const value of [undefined, "false", "", "TRUE", "1", true]) {
    const disabled = { ...env, RESUME_DOWNLOAD: value };
    assert.equal(resumeDownloadEnabled(disabled), false);
    assert.throws(() => resumeConfig(disabled), /disabled/);
  }
  assert.equal(resumeDownloadEnabled(env), true);
  const response = disabledResumeResponse();
  assert.equal(response.status, 404);
  assert.ok(response.headers.get("cache-control").includes("no-store"));
  assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow");
});

test("configuration fails closed for missing secrets, invalid origins and insecure production", () => {
  for (const key of Object.keys(env).filter((key) => key !== "NODE_ENV")) {
    assert.throws(() => resumeConfig({ ...env, [key]: "" }));
  }
  for (const url of [
    "http://portfolio.example",
    "https://user:pass@portfolio.example",
    "https://portfolio.example/path",
    "https://portfolio.example?x=1",
    "file:///tmp/file",
  ]) {
    assert.throws(() => resumeConfig({ ...env, RESUME_SITE_URL: url }));
  }
  assert.throws(() =>
    resumeConfig({ ...env, RESUME_DOWNLOAD_SECRET: "short" }),
  );
});

test("signed links reject forgery, future/expired links, wrong secrets and missing tokens", () => {
  const token = downloadToken("recruiter@example.com", secret, now);
  assert.equal(validDownloadToken(token, secret, now), true);
  assert.equal(validDownloadToken(token, secret, now + 2 * 3600000), false);
  assert.equal(validDownloadToken(token, secret, now - 2 * 3600000), false);
  for (const invalid of [
    null,
    "",
    "x".repeat(1000),
    token + "x",
    token.replace(/.$/, "!"),
    token.replace(/^\d+/, "9999999999"),
  ]) {
    assert.equal(validDownloadToken(invalid, secret, now), false);
  }
  assert.equal(validDownloadToken(token, "different-secret", now), false);
  assert.ok(!token.includes("recruiter"));
});

test("request validation blocks foreign origins, malformed/oversized bodies, email injection and missing consent/challenge", async (t) => {
  const config = await fixture(t);
  const noNetwork = () => {
    throw new Error("Network must not be called");
  };
  assert.equal(
    (
      await requestResume(
        request(input, "https://attacker.example"),
        config,
        noNetwork,
      )
    ).status,
    403,
  );
  for (const body of [
    "{",
    " ".repeat(9000),
    null,
    { ...input, email: "x@example.com\r\nBcc: y@example.com" },
    { ...input, email: "a,b@example.com" },
    { ...input, consent: false },
    { ...input, challenge: "" },
  ]) {
    assert.equal(
      (await requestResume(request(body), config, noNetwork)).status,
      400,
    );
  }
  const wrongType = new Request(`${config.origin}/api/resume`, {
    method: "POST",
    headers: { origin: config.origin },
    body: "email=x",
  });
  assert.equal((await requestResume(wrongType, config, noNetwork)).status, 415);
});

test("failed, wrong-host and wrong-action challenges cannot send mail", async (t) => {
  const config = await fixture(t);
  for (const challenge of [
    { success: false },
    { ...verified, hostname: "attacker.example" },
    { ...verified, action: "login" },
  ]) {
    let count = 0;
    const response = await requestResume(request(), config, async (url) => {
      count++;
      assert.ok(url.includes("siteverify"));
      return Response.json(challenge);
    });
    assert.equal(response.status, 400);
    assert.equal(count, 1);
  }
});

test("provider receives a private signed link; duplicate requests have identical idempotency keys and bodies", async (t) => {
  const config = await fixture(t);
  const sends = [];
  const fetcher = async (url, options) => {
    if (url.includes("siteverify")) return Response.json(verified);
    assert.equal(url, "https://api.resend.com/emails");
    sends.push(options);
    return Response.json({ id: "synthetic-message-id" });
  };
  for (let i = 0; i < 2; i++) {
    const response = await requestResume(request(), config, fetcher, now + i);
    assert.equal(response.status, 200);
    const body = await response.text();
    assert.ok(!body.includes("token="));
    assert.ok(!body.includes(input.email));
  }
  assert.equal(
    sends[0].headers["Idempotency-Key"],
    sends[1].headers["Idempotency-Key"],
  );
  assert.equal(sends[0].body, sends[1].body);
  const mail = JSON.parse(sends[0].body);
  assert.deepEqual(mail.to, ["recruiter@example.com"]);
  const link = mail.text.match(
    /https:\/\/\S+\/resume-file\/download\?token=\S+/,
  )[0];
  assert.equal(
    validDownloadToken(new URL(link).searchParams.get("token"), secret, now),
    true,
  );
});

test("provider failures and timeouts produce safe errors instead of false delivery success", async (t) => {
  const config = await fixture(t);
  for (const response of [
    Response.json({ error: "synthetic-private-error" }, { status: 429 }),
    Response.json({}),
  ]) {
    const result = await requestResume(request(), config, async (url) =>
      url.includes("siteverify") ? Response.json(verified) : response,
    );
    assert.equal(result.status, 502);
    assert.ok(!(await result.text()).includes("synthetic-private"));
  }
  const result = await requestResume(request(), config, async () => {
    throw new Error("synthetic-private-error");
  });
  assert.equal(result.status, 503);
  assert.ok(!(await result.text()).includes("synthetic-private"));
});

test("downloads require a valid token, return PDF attachment and prohibit caching", async (t) => {
  const config = await fixture(t);
  const token = downloadToken("recruiter@example.com", secret, now);
  const response = await downloadResume(
    new Request(`${config.origin}/resume-file/download?token=${token}`),
    config,
    now,
  );
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("Content-Type"), "application/pdf");
  assert.ok(
    response.headers.get("Content-Disposition").startsWith("attachment;"),
  );
  assert.ok(response.headers.get("Cache-Control").includes("no-store"));
  assert.equal(response.headers.get("Referrer-Policy"), "no-referrer");
  assert.ok((await response.text()).startsWith("%PDF-"));
  for (const suffix of [
    "",
    "?token=forged",
    `?token=${token}&file=../../.env`,
  ]) {
    const result = await downloadResume(
      new Request(`${config.origin}/resume-file/download${suffix}`),
      config,
      now,
    );
    assert.equal(result.status, suffix.includes("file=") ? 200 : 403);
    if (result.ok) assert.ok((await result.text()).startsWith("%PDF-"));
  }
});

test("missing/invalid PDFs cannot send mail and public file locations are rejected", async (t) => {
  const config = await fixture(t);
  await writeFile(config.file, "not a pdf");
  await assert.rejects(resumePdf(config));
  const response = await requestResume(request(), config, () => {
    throw new Error("must not send");
  });
  assert.equal(response.status, 503);
  await assert.rejects(resumePdf({ ...config, file: "public/.gitkeep" }));
  const token = downloadToken("recruiter@example.com", secret, now);
  assert.equal(
    (
      await downloadResume(
        new Request(`${config.origin}/resume-file/download?token=${token}`),
        config,
        now,
      )
    ).status,
    503,
  );
});
