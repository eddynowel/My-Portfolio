import Link from "next/link";

export default function NotFound() {
  return (
    <div className="site-shell">
      <section className="page-hero">
        <span className="section-heading__eyebrow">404</span>
        <h1>This page stepped out of the flow.</h1>
        <p className="lead">
          The link may have changed, or the case study hasn&apos;t been published yet.
        </p>
        <div className="button-row">
          <Link className="button" href="/work">
            Back to work
          </Link>
        </div>
      </section>
    </div>
  );
}
