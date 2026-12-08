import Link from "next/link";
import Image from "next/image";
import type { ContentEntry } from "@/lib/content.mjs";

export function ProjectCard({
  project,
  index,
}: {
  project: ContentEntry;
  index: number;
}) {
  return (
    <Link href={`/projects/${project.slug}`} className="project-card">
      <div className="project-art" aria-hidden="true">
        {project.cover ? (
          <Image
            src={project.cover.thumbnail ?? project.cover.src}
            alt=""
            fill
            sizes="(max-width: 600px) 88vw, 30vw"
            unoptimized={project.cover.type === "gif"}
          />
        ) : (
          <>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div className="art-grid" />
            <b>{["{ }", "↗", "⌘"][index % 3]}</b>
          </>
        )}
      </div>
      <div className="card-copy">
        <p className="eyebrow">
          {project.classification ? `${project.classification} · ` : ""}
          {project.category}
        </p>
        <h3>
          {project.title} <span aria-hidden="true">↗</span>
        </h3>
        <p>{project.summary}</p>
        {project.demoStatus && (
          <p className="project-status">
            {project.demoStatus === "reachable"
              ? "Demo page responded"
              : "Demo availability unverified"}
          </p>
        )}
      </div>
    </Link>
  );
}
