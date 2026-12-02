import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Shot from "@/components/Shot";
import { slug } from "@/lib/slug";
import { projects } from "@/data/site";

export const metadata: Metadata = { title: "The Work" };

export default function ProjectsPage() {
  return (
    <div className="container page">
      <Reveal className="page-head">
        <p className="eyebrow">The work</p>
        <h1 className="page-title">Projects where data, machine learning, and language models meet real problems</h1>
      </Reveal>

      {projects.map((p) => (
        <article key={p.title} id={slug(p.title)} className="case">
          <Reveal className="case-intro">
            <div>
              <p className="eyebrow small">
                {p.name} · {p.year}
              </p>
              <h2>{p.title}</h2>
            </div>
            <p className="case-summary">{p.summary}</p>
          </Reveal>

          <Reveal>
            <Shot shot={p.images[0]} caption priority />
          </Reveal>

          <div className="case-body">
            <Reveal className="case-meta">
              <p className="label">Stack</p>
              <ul className="tag-list">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {(p.link || p.repo) && (
                <>
                  <p className="label">Links</p>
                  {p.link && <a className="text-link" href={p.link} target="_blank" rel="noreferrer">Live demo ↗</a>}
                  {p.repo && <a className="text-link" href={p.repo} target="_blank" rel="noreferrer">Source code ↗</a>}
                </>
              )}
            </Reveal>

            <Reveal className="case-text">
              <p className="lead">{p.description}</p>
              {p.highlights && (
                <ul className="bullets">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </Reveal>
          </div>

          {p.images.length > 1 && (
            <div className="grid-2">
              {p.images.slice(1).map((s) => (
                <Reveal key={s.src}>
                  <Shot shot={s} caption sizes="(max-width: 900px) 100vw, 600px" />
                </Reveal>
              ))}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
