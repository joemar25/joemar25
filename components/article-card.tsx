import Link from "next/link";
import type { ContentEntry } from "@/lib/content.mjs";
import { readingMinutes } from "@/lib/engineering.mjs";

export function ArticleCard({
  article,
  index,
  featured = false,
}: {
  article: ContentEntry;
  index: number;
  featured?: boolean;
}) {
  const mark =
    article.category === "User experience"
      ? "Aa"
      : article.category === "Professional practice"
        ? "◌"
        : "↳";
  return (
    <Link
      href={`/engineering/${article.slug}`}
      className={`note-card${featured ? " note-card-featured" : ""}`}
    >
      <div className="note-card-top">
        <span>
          {featured
            ? "START HERE"
            : `ARTICLE / ${String(index + 1).padStart(2, "0")}`}
        </span>
        <span>{readingMinutes(article.content)} MIN READ</span>
      </div>
      <div className="note-card-mark" aria-hidden="true">
        {mark}
        <span>+</span>
      </div>
      <div className="note-card-copy">
        <span className="note-category">{article.category}</span>
        <h3>{article.title}</h3>
        <p>{article.summary}</p>
        <span className="note-card-action">
          Read the article <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
