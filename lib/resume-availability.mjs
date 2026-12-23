export function resumeDownloadEnabled(env = process.env) {
  return env.RESUME_DOWNLOAD === "true";
}

export function disabledResumeResponse() {
  return new Response("Not found", {
    status: 404,
    headers: {
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "no-referrer",
    },
  });
}
