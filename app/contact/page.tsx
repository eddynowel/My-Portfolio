export default function ContactPage() {
  return (
    <div className="site-shell">
      <section className="page-hero page-hero--contact">
        <span className="section-heading__eyebrow">Contact</span>
        <h1>Let&apos;s talk about what needs clarity.</h1>
        <p className="lead">
          I&apos;m open to product design opportunities and thoughtful collaborations where
          experience quality really matters.
        </p>
      </section>

      <section className="section contact-grid">
        <article className="contact-panel">
          <h2>Email</h2>
          <p>The fastest way to reach me for roles, interviews, or project conversations.</p>
          <div className="button-row">
            <a className="button" href="mailto:eddienoelalmonia@gmail.com">
              eddienoelalmonia@gmail.com
            </a>
          </div>
        </article>

      </section>
    </div>
  );
}
