import Link from "next/link";

export function ResumeCta() {
  return (
    <section className="section" aria-labelledby="resume-cta-title">
      <div className="cta">
        <div>
          <span className="section-heading__eyebrow">Resume</span>
          <h2 id="resume-cta-title">Need the concise version?</h2>
          <p className="lead">
            You can scan my background, product focus, and recent experience in one place.
          </p>
        </div>
        <div className="button-row">
          <Link className="button" href="/resume">
            View resume
          </Link>
          <a className="button--ghost" href="/Almonia_Eddie_Noel_Resume.pdf">
            Download PDF
          </a>
        </div>
      </div>
    </section>
  );
}
