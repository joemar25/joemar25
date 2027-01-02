import { ResourceLink } from "@/components/resource-link";
import { LinkPeek } from "@/components/link-peek";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentMarkdown } from "@/components/content-markdown";
import { readCollection } from "@/lib/content.mjs";
import { PageIntro } from "@/components/page-intro";
import { ProjectLab } from "@/components/project-lab";
import { ProjectMedia } from "@/components/project-media";
import { demoStatusLabel } from "@/lib/demo-status";
export const dynamicParams = false;
export function generateStaticParams() {
  return readCollection("projects").map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = readCollection("projects").find(
    (project) => project.slug === slug,
  );
  return {
    title: project?.title ?? "Project not found",
    description: project?.summary,
  };
}
export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = readCollection("projects").find(
    (project) => project.slug === slug,
  );
  if (!project) notFound();
  return (
    <>
      <Link className="back-link text-link" href="/projects">
        ← All projects
      </Link>
      <PageIntro
        label={[project.classification, project.category]
          .filter(Boolean)
          .join(" · ")}
        title={project.title}
      >
        <p>{project.summary}</p>
      </PageIntro>
      {(project.demo || project.repository) && (
        <div className="project-links">
          <div className="actions">
            {project.demo && (
              <ResourceLink className="button" href={project.demo}>
                {project.demoStatus === "reachable"
                  ? "Open live demo"
                  : "Try the demo"}{" "}
                ↗
              </ResourceLink>
            )}
            {project.repository && (
              <ResourceLink
                className={`button${project.demo ? " button-secondary" : ""}`}
                href={project.repository}
              >
                <LinkPeek kind="github" />
                View source on GitHub ↗
              </ResourceLink>
            )}
          </div>
          {project.demo && (
            <p className="project-status">
              {demoStatusLabel(project.demoStatus, project.checked)}.{" "}
              {project.demoNote ??
                (project.demoStatus === "reachable"
                  ? "The page loaded; sign-in and full features were not tested."
                  : "It did not respond when last checked and may need time to start.")}
            </p>
          )}
        </div>
      )}
      {project.brief && (
        <dl className="brief">
          <div>
            <dt>Purpose</dt>
            <dd>{project.brief.purpose}</dd>
          </div>
          <div>
            <dt>How it works</dt>
            <dd>{project.brief.approach}</dd>
          </div>
          <div>
            <dt>What it achieved</dt>
            <dd>{project.brief.outcome}</dd>
          </div>
        </dl>
      )}
      <ProjectLab slug={project.slug} />
      {project.media.length > 0 && (
        <div className="prose">
          <ProjectMedia items={project.media} />
        </div>
      )}
      <article className="prose">
        {(project.role || project.stack.length > 0) && (
          <dl className="project-facts">
            {project.role && (
              <div>
                <dt>My contribution</dt>
                <dd>{project.role}</dd>
              </div>
            )}
            {project.stack.length > 0 && (
              <div>
                <dt>Technology stack</dt>
                <dd>{project.stack.join(" · ")}</dd>
              </div>
            )}
          </dl>
        )}
        <details className="project-notes">
          <summary>Technical notes</summary>
          {project.capabilities.length > 0 && (
            <section aria-label="Engineering capabilities">
              <h2>Engineering focus</h2>
              <ul>
                {project.capabilities.map((capability) => (
                  <li key={capability}>{capability}</li>
                ))}
              </ul>
            </section>
          )}
          <ContentMarkdown>{project.content}</ContentMarkdown>
        </details>
        {project.metrics.length > 0 && (
          <section aria-label="Verified project results">
            <h2>Verified results</h2>
            <dl className="project-metrics">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>
                    <strong>{metric.value}</strong>
                    <p>{metric.context}</p>
                    <ResourceLink href={metric.source}>
                      Measurement evidence ↗
                    </ResourceLink>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        <p>
          <Link href="/projects">← All projects</Link>
        </p>
        <p>
          <Link href="/contact">
            <LinkPeek kind="mail" />
            Get in touch →
          </Link>
        </p>
      </article>
    </>
  );
}
