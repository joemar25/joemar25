import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { ResourceLink } from "@/components/resource-link";
import { readCollection } from "@/lib/content.mjs";
import { topicId } from "@/lib/engineering.mjs";
import { profile } from "@/lib/profile";
import "./styles.css";

export const metadata: Metadata = {
  title: "Engineering journal",
  description:
    "Personal reflections by Joemar Jane Cardiño on thoughtful software, professional responsibility and the details that make a product easier to use.",
  authors: [{ name: profile.name, url: profile.linkedin }],
  openGraph: {
    title: "Engineering journal by Joemar Jane Cardiño",
    description:
      "The thinking behind the work: personal reflections on building useful software and caring for the people who use it.",
    type: "website",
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
          <p className="eyebrow">ENGINEERING / A PERSONAL JOURNAL</p>
          <h1 id="engineering-title">
            How I think.
            <br />
            <em>Why it matters.</em>
          </h1>
          <p>
            Useful software starts with understanding people. These are my
            reflections on decisions, quality, and the details that make a
            product easier to use.
          </p>
          <ResourceLink className="text-link" href={profile.github}>
            Explore my public work <span aria-hidden="true">↗</span>
          </ResourceLink>
        </div>
        <div className="engineering-principles">
          <div className="principles-heading">
            <span aria-hidden="true">✳</span>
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
            <span>{String(articles.length).padStart(2, "0")} NOTES</span>
          </div>
        </div>
      </section>
      <section className="engineering-notes" aria-labelledby="notes-title">
        <div className="notes-heading">
          <h2 id="notes-title">The notebook.</h2>
          <span>REFLECTIONS ON THE WORK AND THE PEOPLE</span>
        </div>
        {articles.length > 0 && (
          <nav className="note-topics" aria-label="Engineering topics">
            <Link
              href="/engineering"
              aria-current={selected === "all" ? "page" : undefined}
            >
              All notes <span>{articles.length}</span>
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
            New notes are being prepared.{" "}
            <Link href="/projects">Explore the projects behind the work →</Link>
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
          Let’s talk <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </div>
  );
}
