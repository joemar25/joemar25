// One public toolbox for the profile README and portfolio. No proficiency ratings.
export const toolbox = [
  {
    title: "Languages & foundations",
    tools: [
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Python", icon: "python" },
      { name: "PHP", icon: "php" },
      { name: "C#", icon: "csharp" },
      { name: "C++", icon: "cpp" },
      { name: "C" },
      { name: "Rust", icon: "rust" },
      { name: "Java", icon: "java" },
      { name: "HTML5", icon: "html" },
      { name: "CSS", icon: "css" },
    ],
  },
  {
    title: "Web & application development",
    tools: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Laravel", icon: "laravel" },
      { name: "Django", icon: "django" },
      { name: "Flask", icon: "flask" },
      { name: "Node.js", icon: "nodejs" },
      { name: "WordPress", icon: "wordpress" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "Flutter", icon: "flutter" },
      { name: "Android", icon: "android" },
    ],
  },
  {
    title: "Data & delivery",
    tools: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "SQLite", icon: "sqlite" },
      { name: "AWS", icon: "aws" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "VS Code", icon: "vscode" },
      { name: "Webpack", icon: "webpack" },
      { name: "Prettier" },
      { name: "REST APIs" },
    ],
  },
  {
    title: "Design tools",
    tools: [
      { name: "Figma", icon: "figma" },
      { name: "Canva", icon: "canva" },
      { name: "FlutterFlow" },
    ],
  },
];

export const technologyIcons = Object.fromEntries(
  toolbox
    .flatMap((group) => group.tools)
    .filter((tool) => tool.icon)
    .map((tool) => [tool.name, tool.icon]),
);

export const featuredSkills = [
  "TypeScript",
  "React",
  "Next.js",
  "Laravel",
  "Flutter",
  "PostgreSQL",
  "C#",
  "Rust",
  "AWS",
];
