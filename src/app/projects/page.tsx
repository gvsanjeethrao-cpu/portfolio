import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { slug } from "@/lib/slug";
import { projects } from "@/data/site";

export const metadata: Metadata = { title: "Work" };

export default function ProjectsPage() {
  return (
    <div className="container page">
      <Reveal>
        <p className="section-label"><span className="mono">(Work)</span> Case studies</p>
        <h1 className="page-title">
          Selected <span className="italic gold">work</span>
        </h1>
        <p className="lead">
          Projects where data, machine learning, and language models meet real business problems.
        </p>
      </Reveal>

      <div className="cases">
        {projects.map((p, i) => (
          <article key={p.title} id={slug(p.title)} className="case">
            <Reveal className="case-head">
              <span className="case-index">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2>{p.title}</h2>
                <p className="case-summary">{p.summary}</p>
              </div>
            </Reveal>

            {p.images?.[0] && (
              <Reveal className="case-hero">
                <Image
                  src={p.images[0].src}
                  alt={p.images[0].alt}
                  width={1200}
                  height={600}
                  sizes="(max-width: 1100px) 100vw, 1050px"
                  unoptimized={p.images[0].src.endsWith(".svg")}
                />
              </Reveal>
            )}

            <div className="case-body">
              <Reveal className="case-meta">
                <div>
                  <p className="label">Year</p>
                  <p>{p.year}</p>
                </div>
                <div>
                  <p className="label">Stack</p>
                  <div className="chips">
                    {p.tags.map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                </div>
                {(p.link || p.repo) && (
                  <div>
                    <p className="label">Links</p>
                    {p.link && <a className="u-link" href={p.link} target="_blank" rel="noreferrer">Live ↗</a>}
                    {p.repo && <a className="u-link" href={p.repo} target="_blank" rel="noreferrer">Source ↗</a>}
                  </div>
                )}
              </Reveal>

              <Reveal delay={100} className="case-text">
                <p className="case-desc">{p.description}</p>
                {p.highlights && (
                  <ol className="highlights">
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ol>
                )}
              </Reveal>
            </div>

            {p.images && p.images.length > 1 && (
              <div className="case-gallery">
                {p.images.slice(1).map((img, k) => (
                  <Reveal key={img.src} delay={k * 100}>
                    <figure>
                      <Image src={img.src} alt={img.alt} width={1200} height={600} sizes="(max-width: 1100px) 100vw, 1050px" unoptimized={img.src.endsWith(".svg")} />
                      <figcaption className="mono">{img.alt}</figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
