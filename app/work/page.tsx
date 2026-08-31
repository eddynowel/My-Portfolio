import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/projects";

export default function WorkPage() {
  return (
    <div className="site-shell">
      <section className="page-hero page-hero--work">
        <span className="section-heading__eyebrow">Work</span>
        <h1>Case studies that show the thinking, not just the screens.</h1>
        <p className="lead">
          These projects highlight product strategy, UX structure, interface craft, and
          the design decisions behind measurable outcomes.
        </p>
      </section>

      <section className="section" aria-labelledby="all-work-title">
        <SectionHeading
          eyebrow="Portfolio"
          title="A focused set of projects with room to add more over time."
          description="Each case study follows the same storytelling structure so hiring teams can compare work quickly."
        />
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
