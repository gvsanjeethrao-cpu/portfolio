import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { about, site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  const [intro, ...rest] = about;
  return (
    <div className="container page">
      <Reveal>
        <p className="section-label"><span className="mono">(About)</span> Hello there</p>
        <h1 className="page-title">
          A little <span className="italic gold">about me</span>
        </h1>
      </Reveal>

      <div className="about-grid">
        <Reveal className="about-card">
          <div className="monogram" aria-hidden="true">
            {site.name.split(" ").map((s) => s[0]).join("")}
          </div>
          <dl>
            <div><dt className="label">Based in</dt><dd>{site.location}</dd></div>
            <div><dt className="label">Studying</dt><dd>Master&apos;s, Stevens Institute of Technology</dd></div>
            <div><dt className="label">Focus</dt><dd>Analytics · BI · Applied AI</dd></div>
            <div><dt className="label">Status</dt><dd><span className="pulse" /> {site.available}</dd></div>
          </dl>
        </Reveal>

        <div className="about-text">
          <Reveal><p className="statement small">{intro}</p></Reveal>
          {rest.map((para, i) => (
            <Reveal key={i} delay={i * 80}><p>{para}</p></Reveal>
          ))}
          <Reveal>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-gold">Say hello →</Link>
              <Link href="/information" className="btn btn-ghost">View résumé</Link>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
