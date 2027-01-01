import Link from "next/link";
import { LoadingImage } from "@/components/loading-image";
import { NarrowSource } from "@/components/narrow-source";
import type { ContentEntry } from "@/lib/content.mjs";
import { demoStatusLabel } from "@/lib/demo-status";

export function ProjectCard({
  project,
  index,
  layout = "card",
}: {
  project: ContentEntry;
  index: number;
  layout?: "card" | "row";
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`project-card${layout === "row" ? " project-card-row" : ""}`}
    >
      <div className="project-art" aria-hidden="true">
        {project.cover ? (
          <picture>
            <NarrowSource narrow={project.cover.narrow} sizes="88vw" />
            <LoadingImage
              src={project.cover.thumbnail ?? project.cover.src}
              alt=""
              fill
              sizes={
                layout === "row"
                  ? "(max-width: 700px) 88vw, 44vw"
                  : "(max-width: 600px) 88vw, 30vw"
              }
              unoptimized={project.cover.type === "gif"}
            />
          </picture>
        ) : (
          <>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div className="art-grid" />
            <b>{["{ }", "</>", "⌘"][index % 3]}</b>
          </>
        )}
      </div>
      <div className="card-copy">
        <p className="eyebrow">
          {project.classification ? `${project.classification} · ` : ""}
          {project.category}
        </p>
        <h3>
          {project.title}
          {layout === "card" && <span aria-hidden="true">→</span>}
        </h3>
        <p>{project.summary}</p>
        {project.stack.length > 0 && (
          <ul className="card-stack" aria-label="Technologies">
            {project.stack.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        )}
        {project.demoStatus && (
          <p className="project-status">
            {demoStatusLabel(project.demoStatus, project.checked)}
          </p>
        )}
        {layout === "row" && (
          <span className="project-card-cta">
            Explore project <span aria-hidden="true">→</span>
          </span>
        )}
      </div>
    </Link>
  );
}
