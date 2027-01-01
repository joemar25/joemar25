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
    "Web, mobile and desktop apps, and the data sync between them",
  statement:
    "I’m the solo full-stack developer at a logistics company. Their old system was no longer maintained, so I rebuilt it from scratch: web, mobile, desktop, and the sync that connects them.",
  background:
    "Much of my work is making software hold up when the signal drops, two people edit the same record, or an upload stops halfway.",
  offer: "I can help with your web, mobile or desktop app.",
  workingWithMe: [
    "I start by asking how you work today, so I build what you need.",
    "I show you progress along the way and tell you early if there is a problem.",
    "If something isn’t right, please tell me. I’m still learning, and your feedback makes the work better.",
  ],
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
      title: "Quality & reliability",
      description:
        "Security review, failure-path testing, query performance, and regression prevention.",
    },
  ],
  aiPractice:
    "I use AI tools when I code, including on this website. I decide what to build, review what comes back and test it before it goes live.",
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
