import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentMarkdown } from "@/components/content-markdown";
import { PageIntro } from "@/components/page-intro";
import { readCollection } from "@/lib/content.mjs";
import Link from "next/link";
import { LinkPeek } from "@/components/link-peek";
import { ArticleCard } from "@/components/article-card";
import { readingMinutes } from "@/lib/engineering.mjs";
import { profile } from "@/lib/profile.mjs";
import "../styles.css";
export const dynamicParams = false;
export function generateStaticParams() {
  return readCollection("articles").map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = readCollection("articles").find(
    (article) => article.slug === slug,
  );
  return {
    title: article?.title ?? "Article not found",
    description: article?.summary,
    authors: [{ name: profile.name, url: profile.linkedin }],
    openGraph: {
      type: "article",
      images: "/opengraph-image.png",
      title: article?.title ?? "Article not found",
      description: article?.summary,
      authors: [profile.linkedin],
      section: article?.category,
    },
    twitter: {
      card: "summary_large_image",
      title: article?.title,
      description: article?.summary,
    },
  };
}
export default async function Article({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = readCollection("articles").find(
    (article) => article.slug === slug,
  );
  if (!article) notFound();
  const related = readCollection("articles")
    .filter((note) => note.slug !== slug)
    .slice(0, 2);
  return (
    <div className="engineering-article">
      <Link className="back-link text-link" href="/engineering">
        ← All writing
      </Link>
      <PageIntro label={article.category} title={article.title}>
        <p>{article.summary}</p>
      </PageIntro>
      <div className="article-byline">
        <span>By {profile.name}</span>
        <span>{readingMinutes(article.content)} min read</span>
        <span>Personal journal</span>
      </div>
      <article className="prose article-body">
        <ContentMarkdown>{article.content}</ContentMarkdown>
      </article>
      {related.length > 0 && (
        <section className="related-notes" aria-labelledby="related-title">
          <div className="notes-heading">
            <h2 id="related-title">Keep thinking.</h2>
            <Link className="text-link" href="/engineering">
              All writing →
            </Link>
          </div>
          <div className="notes-grid">
            {related.map((note, index) => (
              <ArticleCard key={note.slug} article={note} index={index} />
            ))}
          </div>
        </section>
      )}
      <div className="article-contact">
        <p>Have a similar challenge?</p>
        <Link className="button" href="/contact">
          <LinkPeek kind="mail" />
          Start a conversation →
        </Link>
      </div>
    </div>
  );
}
