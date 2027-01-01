import { ResourceLink } from "@/components/resource-link";
import type { Metadata } from "next";
import Link from "next/link";
import { LinkPeek } from "@/components/link-peek";
import { PageIntro } from "@/components/page-intro";
import { profile } from "@/lib/profile.mjs";
import { Toolbox } from "@/components/toolbox";
import { BreakRoom } from "@/components/break-room";
import "./styles.css";
export const metadata: Metadata = { title: "About" };
export default function About() {
  return (
    <div className="about-layout">
      <div className="about-intro">
        <PageIntro title={`Hi, I’m ${profile.firstName}.`}>
          <p>
            {profile.role}. {profile.specialization}.
          </p>
        </PageIntro>
      </div>
      <section className="prose about-content">
        <p>
          I work alone as the developer for a logistics company. The system they
          had was failing and nobody was maintaining it. I started again from
          scratch, followed the users’ stories and built the new one piece by
          piece. It works much better than the one before.
        </p>
        <p>
          Today it is four systems that work together: a{" "}
          <Link href="/projects/courier-operations">web platform</Link>, a{" "}
          <Link href="/projects/courier-mobile">mobile app</Link>, a{" "}
          <Link href="/projects/courier-desktop">desktop app</Link> and{" "}
          <Link href="/projects/hub-data-sync">data sync</Link>.
        </p>
        <p>{profile.background}</p>
        <p>{profile.projectVisibility}</p>
        <h2>How I use AI</h2>
        <p>
          {profile.aiPractice} The{" "}
          <ResourceLink href={profile.repository}>code is public</ResourceLink>.
        </p>
        <Toolbox />
        <p>
          <Link href="/projects">View my projects →</Link>
        </p>
        <p>
          <Link href="/contact">
            <LinkPeek kind="mail" />
            Get in touch →
          </Link>
        </p>
      </section>
      <aside className="about-play">
        <BreakRoom />
        <Link className="text-link" href="/play">
          Play more games →
        </Link>
      </aside>
    </div>
  );
}
