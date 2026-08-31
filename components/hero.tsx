import Image from "next/image";
import Link from "next/link";
import { heroContent } from "@/data/hero";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="home-hero-title">
      <div className="hero__copy">
        <span className="hero__greeting">Hi, I am</span>
        <span className="section-heading__eyebrow hero__name">Eddie Noel</span>
        <h1 id="home-hero-title" className="hero__title">
          UI &amp; UX <span>Designer</span>
        </h1>
        <p className="hero__body">{heroContent.summary}</p>
        <div className="hero__actions">
          <Link className="button" href={heroContent.primaryCta.href}>
            {heroContent.primaryCta.label}
          </Link>
          <a className="button--ghost" href={heroContent.secondaryCta.href}>
            {heroContent.secondaryCta.label}
          </a>
        </div>
      </div>

      <div className="hero__portrait-panel">
        <div className="hero__portrait-wrap">
          <Image
            src={heroContent.portraitImage}
            alt={heroContent.portraitAlt}
            width={1280}
            height={1600}
            priority
            className="hero__portrait"
          />
        </div>
      </div>
    </section>
  );
}
