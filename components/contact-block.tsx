import Link from "next/link";

export function ContactBlock() {
  return (
    <section className="section" aria-labelledby="contact-block-title">
      <div className="contact-panel">
        <span className="section-heading__eyebrow">Contact</span>
        <h2 id="contact-block-title">Open to thoughtful product teams.</h2>
        <p className="lead">
          If you&apos;re hiring for a product design role or want to talk through a design
          challenge, I&apos;d love to hear what you&apos;re building.
        </p>
        <div className="button-row">
          <Link className="button" href="/contact">
            Start a conversation
          </Link>
          <a className="button--ghost" href="mailto:eddienoelalmonia@gmail.com">
            eddienoelalmonia@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
