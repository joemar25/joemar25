const areas = [
  {
    title: "Enterprise applications",
    description:
      "Full-stack web applications, APIs, operational workflows, and business automation.",
  },
  {
    title: "Desktop & mobile",
    description:
      "Desktop tools, batch processing, and mobile workflows that account for unreliable connectivity.",
  },
  {
    title: "Data & synchronization",
    description:
      "Database integration, bidirectional synchronization, conflict handling, and data integrity.",
  },
  {
    title: "Cloud & operations",
    description:
      "AWS and on-premise infrastructure, deployment, migration, and recovery planning.",
  },
  {
    title: "AI-assisted engineering",
    description:
      "Requirements and context engineering, focused implementation, debugging, and documentation.",
  },
  {
    title: "Quality & reliability",
    description:
      "Security review, failure-path testing, query performance, and regression prevention.",
  },
];

export function EngineeringFocus() {
  return (
    <ul className="engineering-focus">
      {areas.map((area) => (
        <li key={area.title}>
          <h3>{area.title}</h3>
          <p>{area.description}</p>
        </li>
      ))}
    </ul>
  );
}
