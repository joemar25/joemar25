import { ResourceLink } from "@/components/resource-link";
import type { Metadata } from "next";
import Link from "next/link";
import { LinkPeek } from "@/components/link-peek";
import { PageIntro } from "@/components/page-intro";
import { profile } from "@/lib/profile.mjs";
import { SkillList } from "@/components/skill-list";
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
        <p>
          My work spans full-stack web development, desktop and mobile
          applications, data synchronization, and cloud infrastructure. My
          approach starts with understanding the workflow and the people who
          depend on it.
        </p>
        <h2>Engineering evidence</h2>
        <p>
          <Link href="/projects/github-followers-checker">
            GitHub account integration
          </Link>
          ,{" "}
          <Link href="/projects/entropy-airquant">
            sensor-data visualization
          </Link>
          , and <Link href="/projects/file-organizer">file automation</Link>{" "}
          show different parts of my development work. Each overview separates
          implemented behavior from work that still needs validation.
        </p>
        <p>{profile.projectVisibility}</p>
        <h2>AI-assisted engineering</h2>
        <p>
          I use AI to support implementation planning, code changes, test
          planning, debugging, refactoring, and documentation. In this portfolio
          repository, the workflow starts with requirements and constraints,
          keeps changes focused, and checks the result with tests and a
          production build.
        </p>
        <ul>
          <li>Define scope and acceptance criteria before implementation.</li>
          <li>
            Build useful context from source code, dependencies, and business
            rules before asking an agent to propose a change.
          </li>
          <li>
            Inspect generated changes and test failure paths and regressions.
          </li>
          <li>
            Keep confidential material and credentials out of public content.
          </li>
          <li>
            Keep architectural decisions and release approval under human
            control.
          </li>
        </ul>
        <p>
          AI output is a starting point for review. Passing automated checks
          does not establish security, production readiness, or business impact.
          The{" "}
          <ResourceLink href={profile.repository}>
            portfolio repository
          </ResourceLink>{" "}
          provides the implementation context for this workflow.
        </p>
        <h2>Engineering focus</h2>
        <EngineeringFocus />
        <h2>Tools across the stack</h2>
        <SkillList skills={profile.skills} />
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
