import Link from "next/link";
import { LinkPeek } from "@/components/link-peek";
import { readCollection } from "@/lib/content.mjs";
import { profile } from "@/lib/profile.mjs";
import { ProjectCard } from "@/components/project-card";
import { SkillList } from "@/components/skill-list";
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
          <p className="eyebrow">
            <span className="status-dot" /> {profile.name}
          </p>
          <h1>
            Software for couriers, branches <em>and the field.</em>
          </h1>
          <p className="hero-description">{profile.statement}</p>
          <div className="actions">
            <Link className="button" href="/projects">
              View my projects <span aria-hidden="true">→</span>
            </Link>
            {resumeDownloadEnabled() && (
              <Link className="button button-secondary" href="/resume">
                Download my resume <span aria-hidden="true">↓</span>
              </Link>
            )}
            <Link className="text-link" href="/about">
              About me <span aria-hidden="true">→</span>
            </Link>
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
      <section className="section skills-section">
        <h2>What I work with</h2>
        <SkillList skills={profile.skills} />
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
