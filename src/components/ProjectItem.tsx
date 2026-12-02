import type { Project } from "@/data/site";

export default function ProjectItem({
  project,
  detailed = false,
}: {
  project: Project;
  detailed?: boolean;
}) {
  return (
    <article className="project">
      <div className="project-year">{project.year}</div>
      <div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        {detailed && <p className="desc">{project.description}</p>}
        <div className="tags">
          {project.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        {(project.link || project.repo) && (
          <div className="project-links">
            {project.link && (
              <a className="link-arrow" href={project.link} target="_blank" rel="noreferrer">
                Live ↗
              </a>
            )}
            {project.repo && (
              <a className="link-arrow" href={project.repo} target="_blank" rel="noreferrer">
                Source ↗
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
