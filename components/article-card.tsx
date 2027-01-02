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
        <svg viewBox="0 0 64 64" fill="none" focusable="false">
          {article.category === "User experience" ? (
            <>
              <rect x="10" y="12" width="44" height="34" rx="5" />
              <path
                className="note-mark-detail"
                d="M10 22h44M18 17h1m5 0h1M18 30h16m-16 7h10"
              />
              <path d="m38 33 2 20 5-6 7-2-14-12Z" />
            </>
          ) : article.category === "Professional practice" ? (
            <>
              <path d="M32 17c-7-5-15-5-23-3v34c8-2 16-2 23 3 7-5 15-5 23-3V14c-8-2-16-2-23 3Zm0 0v34" />
              <path
                className="note-mark-detail"
                d="m16 23 9 2m-9 6 9 2m14-8 9-2m-9 10 9-2"
              />
            </>
          ) : article.category === "Life and family" ? (
            <>
              <path d="M32 51 13 33C1 21 18 7 28 19l4 4 4-4C46 7 63 21 51 33L32 51Z" />
              <path className="note-mark-detail" d="M17 24c0-3 2-5 5-5" />
            </>
          ) : (
            <>
              <rect x="8" y="9" width="18" height="16" rx="4" />
              <rect x="38" y="39" width="18" height="16" rx="4" />
              <path d="M17 25v14a8 8 0 0 0 8 8h13m-5-5 5 5-5 5" />
              <path
                className="note-mark-detail"
                d="M26 17h13a8 8 0 0 1 8 8v7m-4-4 4 4 4-4"
              />
            </>
          )}
        </svg>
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
