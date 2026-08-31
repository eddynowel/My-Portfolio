"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/types/project";

type FeaturedWorkProps = {
  projects: Project[];
};

export function FeaturedWork({ projects }: FeaturedWorkProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex];

  if (!activeProject) {
    return null;
  }

  const goToSlide = (index: number) => {
    setActiveIndex((index + projects.length) % projects.length);
  };

  return (
    <section className="section featured-work" aria-labelledby="featured-work-title">
      <div className="section-heading">
        <span className="section-heading__eyebrow">Our work</span>
        <h2 id="featured-work-title">Selected work &amp; projects</h2>
      </div>

      <div className="featured-work__frame" aria-live="polite">
        <div className="featured-work__copy" key={activeProject.slug}>
          <span className="featured-work__timeline">{activeProject.timeline}</span>
          <h3>{activeProject.title}</h3>
          <p>{activeProject.summary}</p>
          <div className="pill-row" aria-label="Project tools">
            {activeProject.tools.slice(0, 3).map((tool) => (
              <span className="pill" key={tool}>{tool}</span>
            ))}
          </div>
          <Link className="button--ghost featured-work__link" href={`/work/${activeProject.slug}`}>
            View Project Details <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="featured-work__media">
          <Image
            key={activeProject.slug}
            src={activeProject.coverImage}
            alt={`${activeProject.title} project preview`}
            fill
            sizes="(max-width: 720px) 100vw, 58vw"
            priority={activeIndex === 0}
          />
        </div>
      </div>

      <div className="featured-work__controls">
        <div className="featured-work__arrows">
          <button type="button" onClick={() => goToSlide(activeIndex - 1)} aria-label="Previous project">
            ←
          </button>
          <button type="button" onClick={() => goToSlide(activeIndex + 1)} aria-label="Next project">
            →
          </button>
        </div>
        <div className="featured-work__dots" role="tablist" aria-label="Featured projects">
          {projects.map((project, index) => (
            <button
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Show ${project.title}`}
              className={index === activeIndex ? "is-active" : ""}
              key={project.slug}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
        <Link className="button--ghost" href="/work">
          View all projects <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
