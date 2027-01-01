import Link from "next/link";
import { LinkPeek } from "@/components/link-peek";
import { readCollection } from "@/lib/content.mjs";
import { profile } from "@/lib/profile.mjs";
import { ProjectCard } from "@/components/project-card";
import { SkillList } from "@/components/skill-list";
import { ConnectedSystems } from "@/components/connected-systems";
import { publishedAreas } from "@/lib/project-areas.mjs";
import { EngineeringFocus } from "@/components/engineering-focus";
import { resumeDownloadEnabled } from "@/lib/resume-server";

export default function Home() {
  const published = readCollection("projects");
  const projects = published.filter((project) => project.featured);
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> {profile.role.toUpperCase()}
          </p>
          <h1>
            Software for
            <br />
            the <em>real world.</em>
          </h1>
          <p className="hero-description">
            I’m {profile.name}. {profile.statement}
          </p>
          <p className="professional-focus hero-focus">
            <span className="visually-hidden">
              {profile.highlights.join(", ")}.
            </span>
            <span className="hero-focus-phrases" aria-hidden="true">
              {profile.highlights.map((highlight) => (
                <span key={highlight}>{highlight}.</span>
              ))}
            </span>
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
            <Link className="text-link" href="/about">
              A little about me <span aria-hidden="true">→</span>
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
            <p className="eyebrow">A LOOK AT MY WORK</p>
            <h2>
              Selected projects<span>.</span>
            </h2>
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
      <section className="about-band">
        <p className="eyebrow">THE WAY I THINK</p>
        <h2>
          Useful software starts
          <br />
          with understanding
          <br />
          <em>the problem.</em>
        </h2>
        <div>
          <p>
            My interests sit at the intersection of application development,
            operational workflows, and reliable systems. I care about the
            details that make software useful beyond its first release.
          </p>
          <Link className="text-link" href="/about">
            More about my approach →
          </Link>
        </div>
      </section>
      <section className="section skills-section">
        <p className="eyebrow">HOW I APPROACH THE WORK</p>
        <h2>Engineering across systems.</h2>
        <EngineeringFocus />
      </section>
      <section className="section skills-section">
        <p className="eyebrow">MY TOOLBOX</p>
        <h2>Across the stack.</h2>
        <SkillList skills={profile.skills} />
      </section>
      <section className="contact-band">
        <p className="eyebrow">LET’S BUILD SOMETHING USEFUL</p>
        <h2>
          Have a problem
          <br />
          worth solving?
        </h2>
        <Link href="/contact" className="button">
          <LinkPeek kind="mail" />
          Let’s talk →
        </Link>
      </section>
    </>
  );
}
