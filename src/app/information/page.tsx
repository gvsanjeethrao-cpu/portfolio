import type { Metadata } from "next";
import { site, experience, education, skills, type Entry } from "@/data/site";

export const metadata: Metadata = { title: "Information" };

function Rows({ items }: { items: Entry[] }) {
  return (
    <>
      {items.map((e) => (
        <div className="row" key={e.title + e.period}>
          <div className="row-period">{e.period}</div>
          <div>
            <h3>{e.title}</h3>
            <div className="org">
              {e.org}
              {e.place && <span className="place"> · {e.place}</span>}
            </div>
            {e.detail && <p>{e.detail}</p>}
            {e.points && (
              <ul className="points">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </>
  );
}

export default function InformationPage() {
  return (
    <>
      <p className="eyebrow">Information</p>
      <h1 className="page-title">Experience &amp; skills</h1>
      <p className="lead">
        {site.fullName}. Master&apos;s student at Stevens Institute of Technology, based in{" "}
        {site.location}.
      </p>
      {site.resumeUrl && (
        <div className="hero-actions">
          <a href={site.resumeUrl} className="btn" target="_blank" rel="noreferrer">
            Download résumé
          </a>
        </div>
      )}

      <section className="section">
        <div className="section-head"><h2>Experience</h2></div>
        <Rows items={experience} />
      </section>

      <section className="section">
        <div className="section-head"><h2>Education</h2></div>
        <Rows items={education} />
      </section>

      <section className="section">
        <div className="section-head"><h2>Skills</h2></div>
        {skills.map((s) => (
          <div className="row" key={s.group}>
            <div className="row-period">{s.group}</div>
            <div className="skill-list">{s.items.join("  ·  ")}</div>
          </div>
        ))}
      </section>
    </>
  );
}
