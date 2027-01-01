// Curated from published project overviews; an area is not disclosure approval.
export const projectAreas = [
  {
    id: "web-applications",
    label: "Web applications",
    slugs: [
      "ai-generated-portfolio",
      "alis-go",
      "animal-guesser",
      "courier-operations",
      "django-template",
      "entropy-airquant",
      "github-followers-checker",
      "ojt-blog",
      // "portfolio-engineering": retained as an unpublished reference for future reuse.
      "tic-tac-toe",
      "zuitt-portfolio",
    ],
  },
  {
    id: "mobile-experiences",
    label: "Mobile experiences",
    slugs: ["courier-mobile", "field-inspection"],
  },
  {
    id: "system-integrations",
    label: "System integrations",
    slugs: [
      "alis-go",
      "github-followers-checker",
      "hub-data-sync",
      "field-inspection",
      "microservices",
      "courier-desktop",
      // "portfolio-engineering": retained as an unpublished reference for future reuse.
      "word-to-pdf",
    ],
  },
  {
    id: "cloud-data",
    label: "Cloud & data",
    slugs: ["entropy-airquant", "hub-data-sync"],
  },
  {
    id: "automation-academic",
    label: "Automation & academic",
    slugs: [
      "cpu-scheduling",
      "eight-puzzle",
      "file-organizer",
      "sorting-algorithms",
      "word-to-pdf",
    ],
  },
];

/**
 * Areas worth linking to: each has at least one published project.
 * @param {{ slug: string }[]} projects
 */
export function publishedAreas(projects) {
  return projectAreas
    .map((area) => ({
      ...area,
      count: projects.filter(({ slug }) => area.slugs.includes(slug)).length,
    }))
    .filter(({ count }) => count > 0);
}
