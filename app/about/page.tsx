import { ResourceLink } from "@/components/resource-link";
import type { Metadata } from "next";
import Link from "next/link";
import { LinkPeek } from "@/components/link-peek";
import { PageIntro } from "@/components/page-intro";
import { profile } from "@/lib/profile.mjs";
import { Toolbox } from "@/components/toolbox";
import { EngineeringFocus } from "@/components/engineering-focus";
import { BreakRoom } from "@/components/break-room";
import "./styles.css";
export const metadata: Metadata = { title: "About" };
export default function About() {
  return (
    <div className="about-layout">
      <div className="about-intro">
        <PageIntro
          label="BEHIND THE WORK"
          title={`Hi, I’m ${profile.firstName}.`}
        >
          <p>
            {profile.role} | {profile.specialization}
          </p>
        </PageIntro>
      </div>
      <section className="prose about-content">
        <h2>Across applications and systems</h2>
        <p>{profile.statement}</p>
        <p>{profile.background}</p>
        <h2>What I have built</h2>
        <p>
          My main work is four connected systems for courier operations: a{" "}
          <Link href="/projects/courier-operations">web platform</Link>, a{" "}
          <Link href="/projects/courier-mobile">mobile app</Link>, a{" "}
          <Link href="/projects/branch-desktop">branch desktop app</Link> and{" "}
          <Link href="/projects/hub-data-sync">data sync</Link>.
        </p>
        <p>{profile.projectVisibility}</p>
        <h2>AI-assisted engineering</h2>
        <p>{profile.aiPractice.introduction}</p>
        <ul className="about-habits">
          {profile.aiPractice.habits.map((habit) => (
            <li key={habit}>{habit}</li>
          ))}
        </ul>
        <p>
          {profile.aiPractice.limits} The{" "}
          <ResourceLink href={profile.repository}>
            portfolio repository
          </ResourceLink>{" "}
          provides the implementation context for this workflow.
        </p>
        <h2>Engineering focus</h2>
        <EngineeringFocus />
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
