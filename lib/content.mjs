import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { projectDetails } from "./project-details.mjs";

/**
 * @typedef {{ slug: string, title: string, summary: string, category: string, repository: string | undefined, demo: string | undefined, demoStatus: string | undefined, checked: string | undefined, demoNote: string | undefined, content: string } & ReturnType<typeof projectDetails>} ContentEntry
 * @param {{ file: string, source: string }[]} documents
 * @returns {ContentEntry[]}
 */
export function parseDocuments(documents) {
  return documents.flatMap(({ file, source }) => {
    const { data, content } = matter(source);
    if (data.published !== true) return [];
    for (const key of ["title", "summary", "category"]) {
      if (typeof data[key] !== "string" || !data[key].trim())
        throw new Error(`${file}: missing ${key}`);
    }
    const slug = file.slice(0, -3);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
      throw new Error(`${file}: invalid slug`);
    if (
      data.repository &&
      !/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/.test(data.repository)
    ) {
      throw new Error(`${file}: invalid repository URL`);
    }
    if (data.demo !== undefined) {
      if (typeof data.demo !== "string")
        throw new Error(`${file}: invalid demo URL`);
      let url;
      try {
        url = new URL(data.demo);
      } catch {
        throw new Error(`${file}: invalid demo URL`);
      }
      if (url.protocol !== "https:" || url.username || url.password)
        throw new Error(`${file}: invalid demo URL`);
      if (!["reachable", "unverified"].includes(data.demoStatus))
        throw new Error(`${file}: invalid demo status`);
      if (
        typeof data.checked !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(data.checked)
      )
        throw new Error(`${file}: missing demo check date`);
      if (
        data.demoNote !== undefined &&
        (typeof data.demoNote !== "string" || !data.demoNote.trim())
      )
        throw new Error(`${file}: invalid demo note`);
    } else if (
      data.demoStatus !== undefined ||
      data.checked !== undefined ||
      data.demoNote !== undefined
    ) {
      throw new Error(`${file}: demo status requires a demo URL`);
    }
    return [
      {
        slug,
        title: data.title,
        summary: data.summary,
        category: data.category,
        repository:
          typeof data.repository === "string" ? data.repository : undefined,
        demo: data.demo,
        demoStatus: data.demoStatus,
        checked: data.checked,
        demoNote: data.demoNote,
        content,
        ...projectDetails(data, file),
      },
    ];
  });
}

/** @param {string} collection @returns {ContentEntry[]} */
export function readCollection(collection) {
  if (!["projects", "articles"].includes(collection))
    throw new Error("Unknown collection");
  const directory = path.join(process.cwd(), "content", collection);
  const documents = fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .sort()
    .map((file) => ({
      file,
      source: fs.readFileSync(
        path.join(process.cwd(), "content", collection, file),
        "utf8",
      ),
    }));
  return parseDocuments(documents).sort((a, b) => a.order - b.order);
}
