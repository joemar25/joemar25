import fs from "node:fs";
import path from "node:path";

/** @typedef {{ type: string, title: string, description: string, src: string, alt?: string, width?: number, height?: number, caption?: string, thumbnail?: string, poster?: string, captions?: string, transcript?: string, after?: string, afterAlt?: string, narrow?: { src: string, width: number, height: number } }} ProjectMedia */
/** @typedef {{ label: string, value: string, context: string, source: string }} ProjectMetric */

export const projectClassifications = [
  "Personal",
  "Professional",
  "Academic",
  "Research",
  "Open source",
  "Proof of concept",
];

function requiredText(value, field, file) {
  if (typeof value !== "string" || !value.trim())
    throw new Error(`${file}: missing ${field}`);
  return value.trim();
}

export function httpsUrl(value, field, file) {
  if (typeof value !== "string")
    throw new Error(`${file}: invalid ${field} URL`);
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${file}: invalid ${field} URL`);
  }
  if (url.protocol !== "https:" || url.username || url.password)
    throw new Error(`${file}: invalid ${field} URL`);
  return value;
}

function localAsset(value, extensions, file, directory) {
  if (
    typeof value !== "string" ||
    !/^\/projects\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.[a-zA-Z0-9]+$/.test(
      value,
    ) ||
    !extensions.test(value)
  )
    throw new Error(`${file}: invalid local media path`);
  const root = path.resolve(directory);
  const target = path.resolve(root, `.${value}`);
  // These paths are restricted to reviewed public media. Public assets ship
  // separately; do not let tracing expand an injectable test root to the repo.
  if (
    !fs.existsSync(/* turbopackIgnore: true */ target) ||
    !fs.statSync(/* turbopackIgnore: true */ target).isFile() ||
    !fs
      .realpathSync(/* turbopackIgnore: true */ target)
      .startsWith(fs.realpathSync(/* turbopackIgnore: true */ root) + path.sep)
  )
    throw new Error(`${file}: missing or unsafe media asset ${value}`);
  if (
    value.endsWith(".svg") &&
    /<(?:script|foreignObject|animate|set|style|image|use)\b|\bon\w+\s*=|\b(?:href|src)\s*=|<!ENTITY|<!DOCTYPE|url\s*\(|@import/i.test(
      fs.readFileSync(/* turbopackIgnore: true */ target, "utf8"),
    )
  )
    throw new Error(`${file}: active SVG media is not allowed`);
  return value;
}

export function embedUrl(value, file = "media") {
  const url = httpsUrl(value, "embed", file);
  if (
    !/^https:\/\/www\.youtube-nocookie\.com\/embed\/[A-Za-z0-9_-]{11}$/.test(
      url,
    ) &&
    !/^https:\/\/player\.vimeo\.com\/video\/\d+$/.test(url)
  )
    throw new Error(`${file}: unsupported embed provider or parameters`);
  return url;
}

const imageExtension = /\.(?:png|jpe?g|webp|avif|svg)$/;

/** @returns {ProjectMedia | undefined} */
function parseMedia(item, file, directory) {
  if (!item || typeof item !== "object" || item.approved !== true)
    return undefined;
  const { type } = item;
  if (
    !["image", "gif", "diagram", "video", "embed", "comparison"].includes(type)
  )
    throw new Error(`${file}: unsupported media type`);
  const result = {
    type,
    title: requiredText(item.title, "media title", file),
    description: requiredText(item.description, "media description", file),
    src:
      type === "embed"
        ? embedUrl(item.src, file)
        : localAsset(
            item.src,
            type === "video"
              ? /\.(?:mp4|webm)$/
              : type === "gif"
                ? /\.gif$/
                : imageExtension,
            file,
            directory,
          ),
  };
  if (item.caption !== undefined)
    result.caption = requiredText(item.caption, "media caption", file);
  if (["image", "gif", "diagram", "comparison"].includes(type)) {
    result.alt = requiredText(item.alt, "media alt text", file);
    for (const dimension of ["width", "height"]) {
      if (
        !Number.isInteger(item[dimension]) ||
        item[dimension] < 1 ||
        item[dimension] > 8192
      )
        throw new Error(`${file}: invalid media dimensions`);
      result[dimension] = item[dimension];
    }
    if (item.thumbnail !== undefined)
      result.thumbnail = localAsset(
        item.thumbnail,
        imageExtension,
        file,
        directory,
      );
  }
  if (item.narrow !== undefined) {
    if (!["image", "diagram"].includes(type))
      throw new Error(`${file}: only images can have a narrow version`);
    const { src, width, height } = item.narrow ?? {};
    if (
      ![width, height].every((n) => Number.isInteger(n) && n > 0 && n <= 8192)
    )
      throw new Error(`${file}: invalid narrow dimensions`);
    result.narrow = {
      src: localAsset(src, imageExtension, file, directory),
      width,
      height,
    };
  }
  if (type === "comparison") {
    result.after = localAsset(item.after, imageExtension, file, directory);
    result.afterAlt = requiredText(item.afterAlt, "comparison alt text", file);
  }
  if (type === "video") {
    if (item.poster !== undefined)
      result.poster = localAsset(item.poster, imageExtension, file, directory);
    if (item.captions !== undefined)
      result.captions = localAsset(item.captions, /\.vtt$/, file, directory);
    if (item.transcript !== undefined)
      result.transcript = requiredText(
        item.transcript,
        "video transcript",
        file,
      );
    if (!result.captions && !result.transcript)
      throw new Error(`${file}: video requires captions or a text transcript`);
  }
  return result;
}

/** @returns {{ classification: string | undefined, role: string | undefined, brief: { purpose: string, approach: string, outcome: string } | undefined, stack: string[], capabilities: string[], featured: boolean, order: number, cover: ProjectMedia | undefined, media: ProjectMedia[], metrics: ProjectMetric[] }} */
export function projectDetails(
  data,
  file,
  directory = path.join(process.cwd(), "public"),
) {
  if (
    data.classification !== undefined &&
    !projectClassifications.includes(data.classification)
  )
    throw new Error(`${file}: invalid project classification`);
  if (
    data.classification === "Professional" &&
    data.disclosureApproved !== true
  )
    throw new Error(
      `${file}: professional publication requires disclosure approval`,
    );
  function texts(field) {
    if (data[field] === undefined) return [];
    if (!Array.isArray(data[field]) || data[field].length > 30)
      throw new Error(`${file}: invalid ${field}`);
    return data[field].map((value) => requiredText(value, field, file));
  }
  if (data.featured !== undefined && typeof data.featured !== "boolean")
    throw new Error(`${file}: invalid featured flag`);
  if (
    data.order !== undefined &&
    (!Number.isInteger(data.order) || data.order < 1 || data.order > 99)
  )
    throw new Error(`${file}: invalid order`);
  if (
    data.media !== undefined &&
    (!Array.isArray(data.media) || data.media.length > 20)
  )
    throw new Error(`${file}: invalid media list`);
  const cover = parseMedia(data.cover, file, directory);
  if (cover && !["image", "gif", "diagram"].includes(cover.type))
    throw new Error(`${file}: cover must be an image`);
  if (cover?.type === "gif" && !cover.thumbnail)
    throw new Error(`${file}: animated cover requires a static thumbnail`);
  if (data.metrics !== undefined && !Array.isArray(data.metrics))
    throw new Error(`${file}: invalid metrics list`);
  const metrics = (data.metrics ?? []).map((item) => {
    if (!item || item.verified !== true)
      throw new Error(`${file}: unpublished metric evidence`);
    const value = requiredText(item.value, "metric value", file);
    if (!/\d/.test(value)) throw new Error(`${file}: placeholder metric`);
    return {
      label: requiredText(item.label, "metric label", file),
      value,
      context: requiredText(item.context, "metric context", file),
      source: httpsUrl(item.source, "metric source", file),
    };
  });
  const brief =
    data.brief === undefined
      ? undefined
      : {
          purpose: requiredText(data.brief?.purpose, "brief purpose", file),
          approach: requiredText(data.brief?.approach, "brief approach", file),
          outcome: requiredText(data.brief?.outcome, "brief outcome", file),
        };
  return {
    classification: data.classification,
    brief,
    role:
      data.role === undefined
        ? undefined
        : requiredText(data.role, "project role", file),
    stack: texts("stack"),
    capabilities: texts("capabilities"),
    featured: data.featured === true,
    order: data.order ?? 100,
    cover,
    media: (data.media ?? [])
      .map((item) => parseMedia(item, file, directory))
      .filter(Boolean),
    metrics,
  };
}
