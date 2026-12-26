import type { Metadata } from "next";
import Link from "next/link";
import { LinkPeek } from "@/components/link-peek";
export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="page-intro">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <p>This page isn’t available.</p>
      <div className="actions">
        <Link className="button" href="/">
          Go to home →
        </Link>
        <Link className="text-link" href="/projects">
          View my projects →
        </Link>
        <Link className="text-link" href="/contact">
          <LinkPeek kind="mail" />
          Contact me →
        </Link>
      </div>
    </section>
  );
}
