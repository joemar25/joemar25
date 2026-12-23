// Node-only implementation. Application imports go through resume-server.ts.
import { createHmac, timingSafeEqual } from "node:crypto";
import { readFile, realpath, stat } from "node:fs/promises";
import path from "node:path";
import { profile } from "./profile.mjs";
import { resumeDownloadEnabled } from "./resume-availability.mjs";

const hour = 60 * 60 * 1000;
const headers = {
  "Cache-Control": "private, no-store",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
};
const json = (message, status) =>
  Response.json({ message }, { status, headers });
const sign = (value, secret) =>
  createHmac("sha256", secret).update(value).digest("base64url");

export function resumeConfig(env = process.env) {
  if (!resumeDownloadEnabled(env)) throw new Error("Resume download disabled");
  const origin = new URL(env.RESUME_SITE_URL || "https://unconfigured.invalid");
  if (
    !env.RESUME_SITE_URL ||
    origin.username ||
    origin.password ||
    origin.pathname !== "/" ||
    origin.search ||
    origin.hash ||
    (origin.protocol !== "https:" &&
      !(
        env.NODE_ENV !== "production" &&
        origin.protocol === "http:" &&
        ["localhost", "127.0.0.1"].includes(origin.hostname)
      )) ||
    !env.RESUME_FILE_PATH ||
    !env.RESUME_DOWNLOAD_SECRET ||
    env.RESUME_DOWNLOAD_SECRET.length < 32 ||
    !env.RESEND_API_KEY ||
    !env.RESUME_EMAIL_FROM ||
    !env.TURNSTILE_SITE_KEY ||
    !env.TURNSTILE_SECRET_KEY
  )
    throw new Error("Resume delivery is not configured");
  return {
    origin: origin.origin,
    file: env.RESUME_FILE_PATH,
    secret: env.RESUME_DOWNLOAD_SECRET,
    apiKey: env.RESEND_API_KEY,
    from: env.RESUME_EMAIL_FROM,
    siteKey: env.TURNSTILE_SITE_KEY,
    turnstileSecret: env.TURNSTILE_SECRET_KEY,
  };
}

export async function resumePdf(config) {
  const file = await realpath(config.file);
  const relative = path.relative(path.resolve("public"), file);
  if (
    !relative ||
    (!relative.startsWith(`..${path.sep}`) &&
      relative !== ".." &&
      !path.isAbsolute(relative))
  ) {
    throw new Error("Resume must be outside public");
  }
  const info = await stat(file);
  if (!info.isFile() || info.size > 5 * 1024 * 1024)
    throw new Error("Invalid resume file");
  const pdf = await readFile(file);
  if (pdf.subarray(0, 5).toString() !== "%PDF-") throw new Error("Invalid PDF");
  return pdf;
}

// Stable within each UTC hour: provider idempotency deduplicates repeat sends.
// Token contains an opaque HMAC of the recipient, never their email address.
export function downloadToken(email, secret, now = Date.now()) {
  const bucket = Math.floor(now / hour);
  const payload = `${bucket}.${sign(`recipient:${email}`, secret)}`;
  return `${payload}.${sign(`resume:${payload}`, secret)}`;
}

export function validDownloadToken(token, secret, now = Date.now()) {
  if (typeof token !== "string" || token.length > 180) return false;
  const parts = token.split(".");
  if (
    parts.length !== 3 ||
    !/^\d{1,10}$/.test(parts[0]) ||
    !parts.slice(1).every((part) => /^[\w-]{43}$/.test(part))
  )
    return false;
  const bucket = Number(parts[0]);
  if (now < bucket * hour || now >= (bucket + 2) * hour) return false;
  const expected = sign(`resume:${parts[0]}.${parts[1]}`, secret);
  return timingSafeEqual(Buffer.from(expected), Buffer.from(parts[2]));
}

async function limitedBody(request) {
  if (!request.body) throw new Error("Empty request");
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 8192) {
        await reader.cancel();
        throw new Error("Request too large");
      }
      chunks.push(Buffer.from(value));
    }
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } finally {
    reader.releaseLock();
  }
}

export async function requestResume(
  request,
  config,
  fetcher = fetch,
  now = Date.now(),
) {
  if (request.headers.get("origin") !== config.origin)
    return json("Please request the resume from this website.", 403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return json("Please submit the resume form.", 415);
  let body;
  try {
    body = await limitedBody(request);
  } catch {
    return json("Please check your request and try again.", 400);
  }
  const email =
    typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (
    email.length > 254 ||
    !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/.test(
      email,
    )
  )
    return json("Enter a valid email address.", 400);
  if (
    body.consent !== true ||
    typeof body.challenge !== "string" ||
    !body.challenge ||
    body.challenge.length > 2048
  )
    return json(
      "Agree to receive the resume and complete the security check.",
      400,
    );
  try {
    await resumePdf(config);
    const verification = await fetcher(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          secret: config.turnstileSecret,
          response: body.challenge,
        }),
        signal: AbortSignal.timeout(10000),
      },
    );
    const challenge = await verification.json();
    if (
      !verification.ok ||
      challenge.success !== true ||
      challenge.hostname !== new URL(config.origin).hostname ||
      challenge.action !== "resume"
    )
      return json(
        "The security check expired or failed. Please try again.",
        400,
      );
    const token = downloadToken(email, config.secret, now);
    const link = `${config.origin}/resume-file/download?token=${token}`;
    const result = await fetcher("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `resume-${sign(token, config.secret)}`,
      },
      body: JSON.stringify({
        from: config.from,
        to: [email],
        subject: `Your requested resume — ${profile.name}`,
        text: `Thank you for your interest. Download my resume here:\n\n${link}\n\nThis link expires within two hours. If it has expired, request a fresh link from ${config.origin}/resume.\n\nYou received this email because a resume was requested for this address. This request does not subscribe you to marketing emails. If you did not request it, you can ignore this message.`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!result.ok || typeof (await result.json()).id !== "string")
      return json("We couldn’t send the email. Please try again shortly.", 502);
    return json(
      "Your resume email has been accepted for sending. Check your inbox and spam folder. Repeat requests within the same hour reuse the original email.",
      200,
    );
  } catch {
    // Do not log recipients, tokens, credentials or provider responses.
    return json(
      "Resume delivery is temporarily unavailable. Please try again later.",
      503,
    );
  }
}

export async function downloadResume(request, config, now = Date.now()) {
  if (
    !validDownloadToken(
      new URL(request.url).searchParams.get("token"),
      config.secret,
      now,
    )
  )
    return new Response(
      "This link is invalid or expired. Request a new link at /resume.",
      { status: 403, headers },
    );
  try {
    const pdf = await resumePdf(config);
    return new Response(pdf, {
      headers: {
        ...headers,
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${profile.resumeFile}"`,
      },
    });
  } catch {
    return new Response(
      "Resume temporarily unavailable. Please try again later.",
      { status: 503, headers },
    );
  }
}
