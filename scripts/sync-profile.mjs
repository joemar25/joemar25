import fs from "node:fs";
import { toolbox } from "../lib/toolbox.mjs";

function toolboxMarkdown() {
  return toolbox
    .map(
      (group) =>
        `### ${group.title}\n\n<p>\n${group.tools
          .map((tool) =>
            tool.icon
              ? `  <img src="public/icons/${tool.icon}.svg" alt="${tool.name}" title="${tool.name}" width="40" height="40">`
              : `  <span>${tool.name}</span>`,
          )
          .join(
            "\n",
          )}\n</p>\n\n${group.tools.map((tool) => tool.name).join(" · ")}`,
    )
    .join("\n\n");
}

const start = "<!-- BEGIN:toolbox -->";
const end = "<!-- END:toolbox -->";
const file = "README.md";
const original = fs.readFileSync(file, "utf8");
const readme = original.replaceAll("\r\n", "\n");
const block = `${start}\n${toolboxMarkdown()}\n${end}`;
if (!readme.includes(start) || !readme.includes(end))
  throw new Error("README toolbox markers are missing");
const updated = readme.replace(
  /<!-- BEGIN:toolbox -->[\s\S]*?<!-- END:toolbox -->/,
  block,
);
if (process.argv.includes("--check")) {
  if (readme !== updated)
    throw new Error("README toolbox is stale; run npm run profile:sync");
  console.log("README and portfolio toolbox match.");
} else {
  fs.writeFileSync(
    file,
    original.includes("\r\n") ? updated.replaceAll("\n", "\r\n") : updated,
  );
  console.log("Updated README toolbox from the shared catalog.");
}
