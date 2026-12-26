import { ResourceLink } from "@/components/resource-link";
import Image, { getImageProps } from "next/image";
import type { ProjectMedia as Media } from "@/lib/project-details.mjs";
import { ProjectEmbed } from "@/components/project-embed";

function FullImage({ item, after = false }: { item: Media; after?: boolean }) {
  const src = after ? item.after! : item.src;
  const image = {
    src: after ? src : (item.thumbnail ?? src),
    alt: after ? item.afterAlt! : item.alt!,
    width: item.width!,
    height: item.height!,
    sizes: "(max-width: 850px) 88vw, 750px",
    unoptimized: item.type === "gif",
  };
  const narrow =
    item.narrow && getImageProps({ ...image, ...item.narrow }).props;
  return (
    <ResourceLink className="media-image-link" href={src}>
      {narrow ? (
        <picture>
          <source
            media="(max-width: 600px)"
            srcSet={narrow.srcSet ?? narrow.src}
            sizes={narrow.sizes}
            width={narrow.width}
            height={narrow.height}
          />
          <Image {...image} alt={image.alt} />
        </picture>
      ) : (
        <Image {...image} alt={image.alt} />
      )}
      <span className="text-link">
        Open{" "}
        {after ? "after" : item.type === "comparison" ? "before" : "full-size"}{" "}
        image →
      </span>
    </ResourceLink>
  );
}

export function ProjectMedia({ items }: { items: Media[] }) {
  if (!items.length) return null;
  return (
    <section className="project-media" aria-label="A closer look">
      <h2>A closer look</h2>
      {items.map((item, index) => (
        <figure key={`${item.src}-${index}`}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          {item.type === "video" ? (
            <video
              controls
              muted
              playsInline
              preload="none"
              poster={item.poster}
              aria-label={item.title}
            >
              <source
                src={item.src}
                type={item.src.endsWith(".webm") ? "video/webm" : "video/mp4"}
              />
              {item.captions && (
                <track
                  kind="captions"
                  src={item.captions}
                  srcLang="en"
                  label="English"
                  default
                />
              )}
              <ResourceLink href={item.src}>Download {item.title}</ResourceLink>
            </video>
          ) : item.type === "embed" ? (
            <ProjectEmbed src={item.src} title={item.title} />
          ) : item.type === "gif" ? (
            <details>
              <summary>Show animation: {item.title}</summary>
              <FullImage item={item} />
            </details>
          ) : (
            <div
              className={
                item.type === "comparison" ? "media-comparison" : undefined
              }
            >
              <FullImage item={item} />
              {item.type === "comparison" && <FullImage item={item} after />}
            </div>
          )}
          {item.caption && <figcaption>{item.caption}</figcaption>}
          {item.transcript && (
            <details>
              <summary>Text transcript</summary>
              <p>{item.transcript}</p>
            </details>
          )}
        </figure>
      ))}
    </section>
  );
}
