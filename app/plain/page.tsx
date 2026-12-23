import type { Metadata } from "next";
import Link from "next/link";
import { ResourceLink } from "@/components/resource-link";
import { readCollection } from "@/lib/content.mjs";
import { demoStatusLabel } from "@/lib/demo-status";
import { profile } from "@/lib/profile.mjs";
import { resumeDownloadEnabled } from "@/lib/resume-server";
import { toolbox } from "@/lib/toolbox.mjs";
import "./styles.css";

export const metadata: Metadata = {
  title: "Plain view",
  description: `${profile.name}, ${profile.role}. Everything on one page.`,
};

export default function Plain() {
  const published = readCollection("projects");
  const projects = [
    ...published.filter((project) => project.featured),
    ...published.filter((project) => !project.featured),
  ];
  return (
    <div className="plain" data-copyable>
      <p className="plain-switch">
        <Link href="/">← Full site</Link>
      </p>
      <h1>{profile.name}</h1>
      <p>
        {profile.role}
        <br />
        {profile.specialization}
        <br />
        Based in {profile.location} · {profile.ambition}
      </p>
      <p>{profile.statement}</p>
      <p>{profile.background}</p>

      <h2>Contact</h2>
      <ul>
        {profile.emails.map((email, index) => (
          <li key={email}>
            {index === 0 ? "Email" : "Backup email"}:{" "}
            <ResourceLink href={`mailto:${email}`}>{email}</ResourceLink>
          </li>
        ))}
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

      <h2>What I do</h2>
      <ul>
        {profile.focusAreas.map((area) => (
          <li key={area.title}>
            <strong>{area.title}:</strong> {area.description}
          </li>
        ))}
      </ul>

      <h2>Tools</h2>
      <ul>
        {toolbox.map((group) => (
          <li key={group.title}>
            <strong>{group.title}:</strong>{" "}
            {group.tools.map((tool) => tool.name).join(", ")}
          </li>
        ))}
      </ul>

      <h2>Projects ({projects.length})</h2>
      <p>{profile.projectVisibility}</p>
      <ul className="plain-entries">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`}>{project.title}</Link> (
            {[project.classification, project.category]
              .filter(Boolean)
              .join(", ")}
            )
            <br />
            {project.summary}
            {project.role && (
              <>
                <br />
                Role: {project.role}
              </>
            )}
            {project.stack.length > 0 && (
              <>
                <br />
                Built with: {project.stack.join(", ")}
              </>
            )}
            {(project.demo || project.repository) && <br />}
            {project.demo && (
              <ResourceLink href={project.demo}>
                {demoStatusLabel(project.demoStatus, project.checked)}
              </ResourceLink>
            )}
            {project.demo && project.repository && " | "}
            {project.repository && (
              <ResourceLink href={project.repository}>Source code</ResourceLink>
            )}
          </li>
        ))}
      </ul>

      <h2>How I work with AI</h2>
      <p>{profile.aiPractice.introduction}</p>
      <ul>
        {profile.aiPractice.habits.map((habit) => (
          <li key={habit}>{habit}</li>
        ))}
      </ul>
      <p>{profile.aiPractice.limits}</p>

      <h2>Writing</h2>
      <ul className="plain-entries">
        {readCollection("articles").map((article) => (
          <li key={article.slug}>
            <Link href={`/engineering/${article.slug}`}>{article.title}</Link>
            <br />
            {article.summary}
          </li>
        ))}
      </ul>
    </div>
  );
}
