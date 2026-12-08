import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { profile } from "@/lib/profile";
import Link from "next/link";
export const metadata: Metadata = { title: "Contact" };
export default function Contact() {
  return (
    <>
      <PageIntro label="SAY HELLO" title="Let’s talk.">
        <p>
          Have an engineering opportunity or a project in mind? I’d like to hear
          about it.
        </p>
      </PageIntro>
      <section className="prose contact-list">
        <Link href="/resume">
          <span>Professional background</span>Download my resume ↗
        </Link>
        <a href={profile.linkedin}>
          <span>Professional network</span>LinkedIn ↗
        </a>
        <a href={profile.github}>
          <span>Code & projects</span>GitHub / joemar25 ↗
        </a>
      </section>
    </>
  );
}
