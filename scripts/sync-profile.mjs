import fs from "node:fs";
import { profile } from "../lib/profile.mjs";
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

const escape = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function introduction() {
  return [
    `<h3 align="center">${escape(profile.role)}</h3>`,
    `<p align="center">${escape(profile.specialization)}</p>`,
    "",
    `<p align="center">${escape(profile.statement)}</p>`,
  ].join("\n");
}

const file = "README.md";
const original = fs.readFileSync(file, "utf8");
const readme = original.replaceAll("\r\n", "\n");

function replaceSection(text, name, content) {
  const start = `<!-- BEGIN:${name} -->`;
  const end = `<!-- END:${name} -->`;
  const from = text.indexOf(start);
  const to = text.indexOf(end);
  if (from < 0 || to < from)
    throw new Error(`README ${name} markers are missing`);
  return `${text.slice(0, from)}${start}\n${content}\n${text.slice(to)}`;
}

const updated = replaceSection(
  replaceSection(readme, "introduction", introduction()),
  "toolbox",
  toolboxMarkdown(),
);
if (process.argv.includes("--check")) {
  if (readme !== updated)
    throw new Error(
      "README introduction or toolbox is stale; run npm run profile:sync",
    );
  console.log("README introduction and toolbox match the portfolio.");
} else {
  fs.writeFileSync(
    file,
    original.includes("\r\n") ? updated.replaceAll("\n", "\r\n") : updated,
  );
  console.log("Updated README introduction and toolbox from the portfolio.");
}
