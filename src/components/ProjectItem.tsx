import Image from "next/image";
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
        {detailed && (
          <>
            <p className="desc">{project.description}</p>
            {project.highlights && (
              <ul className="points">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
            {project.images && (
              <div className="gallery">
                {project.images.map((img) => (
                  <figure key={img.src}>
                    <Image src={img.src} alt={img.alt} width={3600} height={1800} sizes="(max-width: 880px) 100vw, 760px" />
                    <figcaption>{img.alt}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </>
        )}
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
