import { featuredSkills } from "./toolbox.mjs";

const github = "https://github.com/joemar25";

/**
 * The one place to edit your details. The designed pages, Plain view, page
 * metadata and resume email all read from here. Projects live in
 * content/projects, and featured skills in lib/toolbox.mjs.
 */
export const profile = {
  name: "Joemar Jane Cardiño",
  firstName: "Joemar",
  role: "Full-Stack Software Engineer",
  specialization:
    "Enterprise Systems, Desktop & Mobile Applications, Cloud & AI-Assisted Engineering",
  statement:
    "I build enterprise applications, desktop and mobile tools, and data synchronization systems for real-world business operations, with a focus on reliability, security, and maintainability.",
  highlights: [
    "Enterprise applications",
    "Desktop & mobile tools",
    "Reliable data synchronization",
  ],
  background:
    "My work spans full-stack web development, desktop and mobile applications, data synchronization, and cloud infrastructure. My approach starts with understanding the workflow and the people who depend on it.",
  focusAreas: [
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
  ],
  aiPractice: {
    introduction:
      "I use AI to support implementation planning, code changes, test planning, debugging, refactoring, and documentation. In this portfolio repository, the workflow starts with requirements and constraints, keeps changes focused, and checks the result with tests and a production build.",
    habits: [
      "Define scope and acceptance criteria before implementation.",
      "Build useful context from source code, dependencies, and business rules before asking an agent to propose a change.",
      "Inspect generated changes and test failure paths and regressions.",
      "Keep confidential material and credentials out of public content.",
      "Keep architectural decisions and release approval under human control.",
    ],
    limits:
      "AI output is a starting point for review. Passing automated checks does not establish security, production readiness, or business impact.",
  },
  // Reads as "Based in …" and "From …".
  location: "the Philippines",
  ambition: "Aspiring to work internationally",
  // The first is the primary address; the second is shown as a backup.
  emails: ["joemar.cardino00@gmail.com", "joemar.cardino000@gmail.com"],
  projectVisibility:
    "This portfolio shows selected public projects and company work described in general terms. Company names and private details are left out.",
  github,
  repository: `${github}/joemar25`,
  linkedin: "https://www.linkedin.com/in/joemar25",
  // Plain letters only: this is sent in a download header.
  resumeFile: "Joemar-Cardino-Resume.pdf",
  skills: featuredSkills,
};
