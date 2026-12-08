import { requestResume, resumeConfig } from "@/lib/resume-server";
export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    return await requestResume(request, resumeConfig());
  } catch {
    return Response.json(
      {
        message:
          "Resume delivery is not available yet. Please contact me on LinkedIn.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
