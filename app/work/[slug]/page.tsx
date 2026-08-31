import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  return {
    title: `${project.title} | Eddie Noel`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="site-shell">
      <section className="case-study-hero case-study-hero--image">
        <Image
          className="case-study-hero__background"
          src={project.coverImage}
          alt=""
          fill
          sizes="100vw"
          priority
          aria-hidden="true"
        />
        <span className="section-heading__eyebrow">Case study</span>
        <h1>{project.title}</h1>
        <p className="lead">{project.summary}</p>
        <div className="button-row">
          <Link className="button--ghost" href="/work">
            Back to all work
          </Link>
        </div>
      </section>

      <section className="section case-study-layout">
        <div className="story-stack">
          <article className="story-block">
            <span className="section-heading__eyebrow">Background</span>
            <h2>Background</h2>
            {project.backgroundLead ? (
              <p className="case-study-lead"><strong>{project.backgroundLead}</strong></p>
            ) : null}
            <p>{project.challenge}</p>
            <p>{project.context}</p>
          </article>

          <article className="story-block">
            <span className="section-heading__eyebrow">My contribution</span>
            <h2>My contribution</h2>
            {project.contributionLead ? (
              <p className="case-study-lead"><strong>{project.contributionLead}</strong></p>
            ) : null}
            <p>
              {project.contributionBody ?? (
                <>
                  I worked as <strong>{project.role}</strong> across a timeline of{" "}
                  <strong>{project.timeline}</strong>, balancing product goals with delivery
                  realities.
                </>
              )}
            </p>
            <p>
              <strong>Role:</strong> {project.role}
              {project.focus?.length ? (
                <>
                  <br />
                  <strong>Focus:</strong> {project.focus.join(" · ")}
                </>
              ) : null}
            </p>
          </article>

          <article className="story-block case-study-process">
            <span className="section-heading__eyebrow">Process</span>
            <h2>Process</h2>
            <div className="case-study-process__steps">
              {project.processSections.map((section, index) => (
                <div className="case-study-process__step" key={section.title}>
                  <span className="case-study-process__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{section.title}</h3>
                  <p>{section.summary}</p>
                  {section.bullets.length ? (
                    <ul>
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </article>

        </div>

        <aside className="detail-sidebar" aria-label="Project details">
          <dl className="detail-card">
            <dt>Role</dt>
            <dd>{project.role}</dd>
            <dt>Timeline</dt>
            <dd>{project.timeline}</dd>
            <dt>Tools</dt>
            <dd>{project.tools.join(", ")}</dd>
          </dl>
        </aside>
      </section>
    </div>
  );
}
