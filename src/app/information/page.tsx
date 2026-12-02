import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { site, experience, education, skills, type Entry } from "@/data/site";

export const metadata: Metadata = { title: "Info" };

function Rows({ items }: { items: Entry[] }) {
  return (
    <>
      {items.map((e) => (
        <Reveal key={e.title + e.period} className="row">
          <p className="row-period">{e.period}</p>
          <div>
            <h3>{e.title}</h3>
            <p className="row-org">
              {e.org}
              {e.place && <span className="muted"> · {e.place}</span>}
            </p>
            {e.detail && <p className="muted">{e.detail}</p>}
            {e.points && (
              <ul className="bullets">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>
      ))}
    </>
  );
}

export default function InformationPage() {
  return (
    <div className="container page">
      <Reveal className="page-head">
        <p className="eyebrow">Info</p>
        <h1 className="page-title">Experience, education &amp; skills</h1>
        <p className="lead muted">
          {site.fullName} — Master&apos;s student at Stevens Institute of Technology, based in{" "}
          {site.location}.
        </p>
        {site.resumeUrl && (
          <div className="btn-row left">
            <a href={site.resumeUrl} className="pill-btn dark" target="_blank" rel="noreferrer">
              Download résumé
            </a>
          </div>
        )}
      </Reveal>

      <section className="info-section">
        <h2 className="section-title">Experience</h2>
        <Rows items={experience} />
      </section>

      <section className="info-section">
        <h2 className="section-title">Education</h2>
        <Rows items={education} />
      </section>

      <section className="info-section">
        <h2 className="section-title">Skills</h2>
        {skills.map((s) => (
          <Reveal key={s.group} className="row">
            <p className="row-period">{s.group}</p>
            <ul className="tag-list">
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
