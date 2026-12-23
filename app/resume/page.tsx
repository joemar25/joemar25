import { ResourceLink } from "@/components/resource-link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ResumeForm } from "@/components/resume-form";
import {
  resumeConfig,
  resumePdf,
  resumeDownloadEnabled,
} from "@/lib/resume-server";
import { notFound } from "next/navigation";
import { profile } from "@/lib/profile.mjs";
export const metadata: Metadata = { title: "Download my resume" };
export const dynamic = "force-dynamic";
export default async function Resume() {
  if (!resumeDownloadEnabled()) notFound();
  let siteKey = "";
  try {
    const config = resumeConfig();
    await resumePdf(config);
    siteKey = config.siteKey;
  } catch {
    /* Keep unavailable until configured with an approved PDF. */
  }
  return (
    <>
      <PageIntro label="PROFESSIONAL BACKGROUND" title="Download my resume.">
        <p>Enter your email to receive a private link to my resume as a PDF.</p>
      </PageIntro>
      <section className="prose resume-section" aria-label="Request a resume">
        {siteKey ? (
          <ResumeForm siteKey={siteKey} />
        ) : (
          <p role="status">
            My resume download isn’t available yet. You can reach me on{" "}
            <ResourceLink href={profile.linkedin}>LinkedIn</ResourceLink> in the
            meantime.
          </p>
        )}
      </section>
    </>
  );
}
