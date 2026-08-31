import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card card">
      <div className="project-card__media">
        <Image
          src={project.coverImage}
          alt={`${project.title} project preview`}
          width={1600}
          height={1000}
        />
      </div>

      <div className="project-card__content">
        <div className="meta-row">
          <span>{project.role}</span>
          <span>{project.timeline}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="lead">{project.summary}</p>
        <div className="pill-row" aria-label="Project tools">
          {project.tools.map((tool) => (
            <span className="pill" key={tool}>
              {tool}
            </span>
          ))}
        </div>
        <div className="button-row">
          <Link className="button--ghost" href={`/work/${project.slug}`}>
            View Project details <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
