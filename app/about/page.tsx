import { ContactBlock } from "@/components/contact-block";

export default function AboutPage() {
  return (
    <div className="site-shell">
      <section className="page-hero page-hero--about">
        <span className="section-heading__eyebrow">About</span>
        <h1>Designing products that feel clear, useful, and trusted.</h1>
        <p className="lead">
          I&apos;m Eddie Noel, a UX/UI designer and front-end developer. I turn complex
          product problems into thoughtful experiences teams can build and people can use.
        </p>
      </section>

      <section className="section">
        <div className="resume-grid">
          <article className="page-card">
            <h2>What I care about</h2>
            <p>
              I focus on products where clarity matters, from onboarding and dashboards to
              account setup and design systems. Good design should make the next step feel
              obvious.
            </p>
          </article>

          <article className="page-card">
            <h2>How I collaborate</h2>
            <p>
              I work closely with product and engineering to make decisions visible early,
              connect design rationale to implementation, and help teams ship with confidence.
            </p>
          </article>
        </div>
      </section>

      <ContactBlock />
    </div>
  );
}
