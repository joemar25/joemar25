import {
  downloadResume,
  resumeConfig,
  resumeDownloadEnabled,
  disabledResumeResponse,
} from "@/lib/resume-server";
export const runtime = "nodejs";
export async function GET(request: Request) {
  if (!resumeDownloadEnabled()) return disabledResumeResponse();
  try {
    return await downloadResume(request, resumeConfig());
  } catch {
    return new Response("Resume delivery is not available yet.", {
      status: 503,
      headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }
}
