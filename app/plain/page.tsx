import type { Metadata } from "next";
import Link from "next/link";
import { ResourceLink } from "@/components/resource-link";
import { readCollection } from "@/lib/content.mjs";
import { profile } from "@/lib/profile.mjs";
import { resumeDownloadEnabled } from "@/lib/resume-server";
import "./styles.css";

export const metadata: Metadata = {
  title: "Plain view",
  description: `${profile.name}, ${profile.role}. Everything on one page.`,
};

export default function Plain() {
  const projects = readCollection("projects");
  return (
    <div className="plain" data-copyable>
      <p className="plain-switch">
        <Link href="/">← Full site</Link>
      </p>
      <h1>{profile.name}</h1>
      <p>
        {profile.role}
        <br />
        Based in {profile.location} · {profile.ambition}
      </p>
      <p>{profile.statement}</p>

      <h2>Contact</h2>
      <ul>
        <li>
          Email:{" "}
          <ResourceLink href={`mailto:${profile.emails[0]}`}>
            {profile.emails[0]}
          </ResourceLink>
        </li>
        <li>
          LinkedIn:{" "}
          <ResourceLink href={profile.linkedin}>
            {profile.linkedin.replace("https://www.", "")}
          </ResourceLink>
        </li>
        <li>
          GitHub:{" "}
          <ResourceLink href={profile.github}>
            {profile.github.replace("https://", "")}
          </ResourceLink>
        </li>
        {resumeDownloadEnabled() && (
          <li>
            <Link href="/resume">Resume</Link>
          </li>
        )}
      </ul>

      <h2>Skills</h2>
      <p>{profile.skills.join(", ")}</p>

      <h2>Selected projects</h2>
      <ul className="plain-projects">
        {projects
          .filter((project) => project.featured)
          .map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              <br />
              {project.summary}
            </li>
          ))}
      </ul>
      <p>
        <Link href="/projects">All {projects.length} public projects</Link>
      </p>
      <p>{profile.projectVisibility}</p>
    </div>
  );
}
