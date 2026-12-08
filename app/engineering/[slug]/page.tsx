import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { PageIntro } from "@/components/page-intro";
import { readCollection } from "@/lib/content.mjs";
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
  return (
    <>
      <PageIntro label={article.category} title={article.title}>
        <p>{article.summary}</p>
      </PageIntro>
      <article className="prose">
        <Markdown>{article.content}</Markdown>
      </article>
    </>
  );
}
