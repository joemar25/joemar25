import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { ProjectCard } from "@/components/project-card";
import { readCollection } from "@/lib/content.mjs";
import { projectAreas, publishedAreas } from "@/lib/project-areas.mjs";
import { profile } from "@/lib/profile.mjs";
export const metadata: Metadata = { title: "Projects" };
export default async function Projects({
  searchParams,
}: {
  searchParams: Promise<{ area?: string | string[] }>;
}) {
  const { area } = await searchParams;
  const selectedArea = projectAreas.find((item) => item.id === area);
  const projects = readCollection("projects").sort(
    (a, b) => Number(b.featured) - Number(a.featured),
  );
  const visibleProjects = selectedArea
    ? projects.filter((project) => selectedArea.slugs.includes(project.slug))
    : projects;
  return (
    <>
      <PageIntro label="SELECTED WORK" title="Projects.">
        <p>
          Web applications, automation tools, and academic engineering projects.
          Explore implementation decisions, actual technologies, and
          verification scope alongside demos and available source code.
        </p>
        <p>{profile.projectVisibility}</p>
      </PageIntro>
      <nav
        className="project-filters"
        aria-label="Filter projects by engineering area"
      >
        <Link
          href="/projects"
          aria-current={!selectedArea ? "page" : undefined}
        >
          All projects <span>{projects.length}</span>
        </Link>
        {publishedAreas(projects).map((item) => (
          <Link
            key={item.id}
            href={`/projects?area=${item.id}`}
            aria-current={selectedArea?.id === item.id ? "page" : undefined}
          >
            {item.label} <span>{item.count}</span>
          </Link>
        ))}
      </nav>
      <p className="project-results">
        Showing {visibleProjects.length}{" "}
        {visibleProjects.length === 1 ? "project" : "projects"}
        {selectedArea && ` in ${selectedArea.label}`}
      </p>
      {visibleProjects.length === 0 && (
        <p className="section">
          No published projects in this area yet.{" "}
          <Link className="text-link" href="/projects">
            View all projects →
          </Link>
        </p>
      )}
      <div className="project-grid section">
        {visibleProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </>
  );
}
