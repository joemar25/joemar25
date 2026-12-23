import { ResourceLink } from "@/components/resource-link";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentMarkdown } from "@/components/content-markdown";
import { readCollection } from "@/lib/content.mjs";
import { PageIntro } from "@/components/page-intro";
import { ProjectMedia } from "@/components/project-media";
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
      <PageIntro
        label={[project.classification, project.category]
          .filter(Boolean)
          .join(" · ")}
        title={project.title}
      >
        <p>{project.summary}</p>
      </PageIntro>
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
        {project.demo && (
          <div className="demo-note">
            <p>
              {project.demoStatus === "reachable"
                ? "Demo page responded"
                : "Demo availability unverified"}
              {" · Checked "}
              {project.checked}
            </p>
            <p>
              {project.demoStatus === "reachable"
                ? "The public page was reachable. Sign-in and end-to-end features have not been tested."
                : "The last request timed out. The hosted service may need time to start; this does not confirm that the app is offline."}
            </p>
            <ResourceLink className="text-link" href={project.demo}>
              {project.demoStatus === "reachable"
                ? "Visit demo"
                : "Try original demo"}{" "}
              ↗
            </ResourceLink>
          </div>
        )}
        <ContentMarkdown>{project.content}</ContentMarkdown>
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
        <ProjectMedia items={project.media} />
        {project.repository && (
          <ResourceLink className="button" href={project.repository}>
            View source on GitHub ↗
          </ResourceLink>
        )}
        <p>
          <Link href="/projects">← All projects</Link>
        </p>
      </article>
    </>
  );
}
