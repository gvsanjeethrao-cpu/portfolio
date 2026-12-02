import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { site, experience, education, skills, type Entry } from "@/data/site";

export const metadata: Metadata = { title: "Information" };

function Timeline({ items }: { items: Entry[] }) {
  return (
    <ol className="timeline">
      {items.map((e, i) => (
        <Reveal as="li" key={e.title + e.period} delay={i * 80} className="tl-item">
          <span className="tl-dot" aria-hidden="true" />
          <p className="tl-period mono">{e.period}</p>
          <h3>{e.title}</h3>
          <p className="tl-org">
            {e.org}
            {e.place && <span className="muted"> — {e.place}</span>}
          </p>
          {e.detail && <p className="tl-detail">{e.detail}</p>}
          {e.points && (
            <ul className="dash-list">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
        </Reveal>
      ))}
    </ol>
  );
}

export default function InformationPage() {
  return (
    <div className="container page">
      <Reveal>
        <p className="section-label"><span className="mono">(Info)</span> Résumé</p>
        <h1 className="page-title">
          Experience <span className="italic gold">&amp;</span> skills
        </h1>
        <p className="lead">
          {site.fullName}. Master&apos;s student at Stevens Institute of Technology, based in{" "}
          {site.location}.
        </p>
        {site.resumeUrl && (
          <div className="hero-actions">
            <a href={site.resumeUrl} className="btn btn-gold" target="_blank" rel="noreferrer">
              Download résumé ↓
            </a>
          </div>
        )}
      </Reveal>

      <div className="info-grid">
        <Reveal className="info-side"><h2>Experience</h2></Reveal>
        <Timeline items={experience} />

        <Reveal className="info-side"><h2>Education</h2></Reveal>
        <Timeline items={education} />

        <Reveal className="info-side"><h2>Skills</h2></Reveal>
        <div className="skill-groups">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={i * 80} className="skill-group">
              <p className="label">{s.group}</p>
              <div className="chips">
                {s.items.map((it) => (
                  <span key={it} className="chip">{it}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
