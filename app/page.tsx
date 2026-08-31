import Image from "next/image";
import Link from "next/link";
import { ContactBlock } from "@/components/contact-block";
import { FeaturedWork } from "@/components/featured-work";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { ResumeCta } from "@/components/resume-cta";
import { SectionHeading } from "@/components/section-heading";
import { featuredProjects } from "@/data/projects";

export default function HomePage() {
  return (
    <div className="site-shell">
      <Hero />

      <Reveal>
        <section className="section services-section" id="services" aria-labelledby="services-title">
          <SectionHeading
            eyebrow="What I do"
            title="Services"
            description="I create clear, useful experiences across product, web, and visual design."
            id="services-title"
          />
          <div className="services-grid">
            {[
              ["UI/UX", "Research-backed product experiences that make complex workflows easier to use.", "/assets/brand/Product UX.png"],
              ["Web Design", "Responsive marketing and product websites that communicate clearly and convert.", "/assets/brand/UI Design.png"],
              ["App Design", "Focused mobile experiences shaped around real user needs and everyday behavior.", "/assets/brand/Prototyping.png"],
              ["Graphic Design", "Visual systems, presentation assets, and brand details that make products memorable.", "/assets/brand/Design Sytem.png"],
              ["Agentic + Front-end Development", "Designing AI-powered workflows and translating them into responsive, accessible, production-ready interfaces.", "/assets/brand/Agentic.png"],
            ].map(([title, description, image], index) => (
              <article className={`service-card${image ? " service-card--illustrated" : ""}`} key={title}>
                {image ? (
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(max-width: 720px) 100vw, (max-width: 960px) 50vw, 33vw"
                    className="service-card__background"
                  />
                ) : null}
                <div className="service-card__content">
                  <span className="service-card__number">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <FeaturedWork projects={featuredProjects} />
      </Reveal>

      <Reveal>
        <section className="section" aria-labelledby="about-snapshot-title">
          <div className="highlight-band">
            <article className="about-snapshot">
              <span className="section-heading__eyebrow">About</span>
              <h2 id="about-snapshot-title">UI/UX Designer and Front-end Developer.</h2>
              <p>
                I design and build clear, production-ready digital experiences, connecting
                user needs, visual systems, and implementation reality.
              </p>
              <div className="button-row">
                <Link className="button--ghost" href="/about">
                  Read more about me <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>

            <article className="card">
              <span className="section-heading__eyebrow">Approach</span>
              <h2>From questions to shipped work.</h2>
              <p>
                Understand the problem, simplify the flow, prototype the direction, and
                collaborate closely through implementation.
              </p>
            </article>

            <article className="card">
              <span className="section-heading__eyebrow">What I bring</span>
              <h2>Design that works in the real world.</h2>
              <div className="about-snapshot__skills" aria-label="Core capabilities">
                <span>Figma</span>
                <span>React</span>
                <span>Next.js</span>
                <span>TypeScript</span>
                <span>Tailwind CSS</span>
                <span>Design systems</span>
                <span>UI QA</span>
                <span>Agentic workflows</span>
              </div>
            </article>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <ResumeCta />
      </Reveal>
      <Reveal>
        <ContactBlock />
      </Reveal>
    </div>
  );
}
