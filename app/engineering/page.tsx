import type { Metadata } from "next";
import Link from "next/link";
import { LinkPeek } from "@/components/link-peek";
import { ArticleCard } from "@/components/article-card";
import { ResourceLink } from "@/components/resource-link";
import { readCollection } from "@/lib/content.mjs";
import { topicId } from "@/lib/engineering.mjs";
import { profile } from "@/lib/profile.mjs";
import "./styles.css";

export const metadata: Metadata = {
  title: "Writing",
  description: `Personal reflections by ${profile.name} on thoughtful software, professional responsibility and the details that make a product easier to use.`,
  authors: [{ name: profile.name, url: profile.linkedin }],
  openGraph: {
    title: `Writing by ${profile.name}`,
    description:
      "The thinking behind the work: personal reflections on building useful software and caring for the people who use it.",
    type: "website",
    images: "/opengraph-image.png",
  },
};

export default async function Engineering({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string | string[] }>;
}) {
  const articles = readCollection("articles");
  const categories = [...new Set(articles.map((article) => article.category))];
  const requested = (await searchParams).topic;
  const selected =
    typeof requested === "string" &&
    categories.some((category) => topicId(category) === requested)
      ? requested
      : "all";
  const filtered =
    selected === "all"
      ? articles
      : articles.filter((article) => topicId(article.category) === selected);
  return (
    <div className="engineering-page">
      <section className="engineering-hero" aria-labelledby="engineering-title">
        <div>
          <p className="eyebrow">A PERSONAL JOURNAL</p>
          <h1 id="engineering-title">Writing.</h1>
          <p className="engineering-tagline">How I think. Why it matters.</p>
          <p>
            Useful software starts with understanding people. These are my
            reflections on decisions, quality, and the details that make a
            product easier to use.
          </p>
          <ResourceLink className="text-link" href={profile.github}>
            <LinkPeek kind="github" />
            View my GitHub <span aria-hidden="true">↗</span>
          </ResourceLink>
        </div>
        <div className="engineering-principles">
          <div className="principles-heading">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--brand)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m5 15 12-12 4 4L9 19l-6 2 2-6ZM14 6l4 4M5 15l4 4" />
            </svg>
            <span>WHAT I CARE ABOUT</span>
          </div>
          <ol>
            <li>
              <span>01</span> Clarity before complexity.
            </li>
            <li>
              <span>02</span> Care in the details.
            </li>
            <li>
              <span>03</span> Trust in the result.
            </li>
            <li>
              <span>04</span> Room to explore.
            </li>
          </ol>
          <div className="principles-footer">
            <span>A WORKING PERSPECTIVE</span>
            <span>{String(articles.length).padStart(2, "0")} ARTICLES</span>
          </div>
        </div>
      </section>
      <section className="engineering-notes" aria-labelledby="notes-title">
        <div className="notes-heading">
          <h2 id="notes-title">Articles.</h2>
          <span>REFLECTIONS ON THE WORK AND THE PEOPLE</span>
        </div>
        {articles.length > 0 && (
          <nav className="note-topics" aria-label="Filter articles by topic">
            <Link
              href="/engineering"
              aria-current={selected === "all" ? "page" : undefined}
            >
              All articles <span>{articles.length}</span>
            </Link>
            {categories.map((category) => (
              <Link
                key={category}
                href={`/engineering?topic=${topicId(category)}`}
                aria-current={
                  selected === topicId(category) ? "page" : undefined
                }
              >
                {category}
              </Link>
            ))}
          </nav>
        )}
        <div className="notes-grid">
          {filtered.map((article, index) => (
            <ArticleCard
              key={article.slug}
              article={article}
              index={index}
              featured={index === 0}
            />
          ))}
        </div>
        {!articles.length && (
          <p className="notes-empty">
            New articles are being prepared.{" "}
            <Link href="/projects">View my projects →</Link>
          </p>
        )}
      </section>
      <section className="engineering-invitation">
        <span aria-hidden="true">↳</span>
        <div>
          <h2>Have a problem worth untangling?</h2>
          <p>I’d like to hear what you’re building.</p>
        </div>
        <Link className="button" href="/contact">
          <LinkPeek kind="mail" />
          Let’s talk <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  );
}
