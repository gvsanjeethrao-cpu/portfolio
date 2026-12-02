import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { about, site } from "@/data/site";

export const metadata: Metadata = { title: "About Me" };

export default function AboutPage() {
  const [intro, ...rest] = about;
  return (
    <div className="container page">
      <Reveal className="page-head">
        <p className="eyebrow">About me</p>
        <h1 className="page-title">{intro}</h1>
      </Reveal>

      <div className="about-grid">
        <Reveal className="about-facts">
          <div>
            <p className="label">Based in</p>
            <p>{site.location}</p>
          </div>
          <div>
            <p className="label">Studying</p>
            <p>Master&apos;s, Stevens Institute of Technology</p>
          </div>
          <div>
            <p className="label">Focus</p>
            <p>Analytics · Business Intelligence · Applied AI</p>
          </div>
          <div>
            <p className="label">Status</p>
            <p>
              <span className="status-dot" aria-hidden="true" /> {site.available}
            </p>
          </div>
        </Reveal>

        <Reveal className="about-text">
          {rest.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <div className="btn-row left">
            <Link href="/contact" className="pill-btn dark">Get in touch</Link>
            <Link href="/projects" className="pill-btn">See my work</Link>
            <a href={site.resumeUrl} className="pill-btn" download>Résumé ↓</a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
