import Link from "next/link";
export default function NotFound() {
  return (
    <section className="page-intro">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <p>This page isn’t available.</p>
      <Link className="button" href="/">
        Back to home →
      </Link>
    </section>
  );
}
