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
  // Reads as "Based in …" and "From …".
  location: "the Philippines",
  ambition: "Aspiring to work internationally",
  // The first is the primary address; the second is shown as a backup.
  emails: ["joemar.cardino00@gmail.com", "joemar.cardino000@gmail.com"],
  projectVisibility:
    "This portfolio shows selected public projects. Some professional work remains private to respect confidentiality.",
  github,
  repository: `${github}/joemar25`,
  linkedin: "https://www.linkedin.com/in/joemar25",
  // Plain letters only: this is sent in a download header.
  resumeFile: "Joemar-Cardino-Resume.pdf",
  skills: featuredSkills,
};
