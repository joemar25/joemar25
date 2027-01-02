import Link from "next/link";
import { LinkPeek } from "@/components/link-peek";
import { readCollection } from "@/lib/content.mjs";
import { profile } from "@/lib/profile.mjs";
import { ProjectCard } from "@/components/project-card";
import { SkillList } from "@/components/skill-list";
import { ToolsDisclosure } from "@/components/tools-disclosure";
import { Toolbox } from "@/components/toolbox";
import { ConnectedSystems } from "@/components/connected-systems";
import { publishedAreas } from "@/lib/project-areas.mjs";
import { resumeDownloadEnabled } from "@/lib/resume-server";

export default function Home() {
  const published = readCollection("projects");
  const projects = published.filter((project) => project.featured);
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>{profile.offer}</h1>
          <p className="hero-description">
            I’m {profile.name}. {profile.statement}
          </p>
          <div className="actions">
            <Link className="button" href="/projects">
              View my projects <span aria-hidden="true">→</span>
            </Link>
            {resumeDownloadEnabled() && (
              <Link className="button button-secondary" href="/resume">
                Download my resume <span aria-hidden="true">↓</span>
              </Link>
            )}
          </div>
          <p className="location">
            <span aria-hidden="true">◉</span> Based in {profile.location} ·{" "}
            {profile.ambition}.
          </p>
        </div>
        <ConnectedSystems skills={profile.skills} />
      </section>
      <nav className="expertise-strip" aria-label="Areas of engineering">
        {publishedAreas(published).map((area) => (
          <Link key={area.id} href={`/projects?area=${area.id}`}>
            {area.label}
          </Link>
        ))}
      </nav>
      <section className="section selected-projects">
        <div className="section-heading">
          <div>
            <h2>What I’ve built</h2>
          </div>
          <Link className="text-link" href="/projects">
            View all projects →
          </Link>
        </div>
        <div className="selected-project-list">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              layout="row"
            />
          ))}
        </div>
      </section>
      <section className="section working-with-me">
        <h2>Working with me</h2>
        <ul>
          {profile.workingWithMe.map((habit) => (
            <li key={habit}>{habit}</li>
          ))}
        </ul>
      </section>
      <section className="section skills-section">
        <ToolsDisclosure preview={<SkillList skills={profile.skills} />}>
          <Toolbox compact />
        </ToolsDisclosure>
      </section>
      <section className="contact-band">
        <h2>Hiring, or have a project?</h2>
        <Link href="/contact" className="button">
          <LinkPeek kind="mail" />
          Contact me →
        </Link>
      </section>
    </>
  );
}
