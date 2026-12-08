import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { readCollection } from "@/lib/content.mjs";
export const metadata: Metadata = { title: "Engineering notes" };
export default function Engineering() {
  const articles = readCollection("articles");
  return (
    <>
      <PageIntro label="ENGINEERING NOTES" title="Ideas from the work.">
        <p>
          Notes on application development, data, and the decisions behind
          reliable software.
        </p>
      </PageIntro>
      <section className="prose">
        {articles.length ? (
          articles.map((article) => (
            <p key={article.slug}>
              <Link href={`/engineering/${article.slug}`}>
                {article.title} →
              </Link>
            </p>
          ))
        ) : (
          <>
            <h2>Writing is on its way.</h2>
            <p>
              There are no published articles yet. In the meantime, explore my
              public projects.
            </p>
            <Link className="button" href="/projects">
              Explore projects ↗
            </Link>
          </>
        )}
      </section>
    </>
  );
}
