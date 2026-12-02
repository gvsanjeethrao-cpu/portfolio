import Image from "next/image";
import Link from "next/link";
import CopyEmail from "@/components/CopyEmail";
import Reveal from "@/components/Reveal";
import Shot from "@/components/Shot";
import { slug } from "@/lib/slug";
import { site, projects } from "@/data/site";

export default function Home() {
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const others = projects.filter((p) => p !== featured);
  const strip = projects.flatMap((p) => p.images);

  return (
    <>
      {/* ── Hero ─────────────────────────────── */}
      <section className="hero container">
        <div className="hero-grid">
          <p className="eyebrow">Hi! I&apos;m {site.name}</p>
          <h1 className="hero-title">{site.headline}</h1>
        </div>

        <div className="info-bar">
          <span>
            <span className="muted">Based in</span> 📍 {site.location}
          </span>
          <span>
            <span className="status-dot" aria-hidden="true" /> {site.available}
          </span>
          <CopyEmail email={site.email} />
        </div>
      </section>

      {/* ── Screenshot strip ─────────────────── */}
      <div className="strip" aria-label="Project screenshots">
        <div className="strip-track">
          {[0, 1].map((k) => (
            <div className="strip-group" key={k} aria-hidden={k === 1}>
              {strip.map((s) => (
                <Image
                  key={s.src + k}
                  src={s.src}
                  alt={k === 0 ? s.alt : ""}
                  width={Math.round((s.w / s.h) * 240)}
                  height={240}
                  sizes="400px"
                  unoptimized={s.src.endsWith(".svg")}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── Featured project (dark) ──────────── */}
      <section className="featured">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Featured</p>
            <h2 className="featured-title">{featured.title}</h2>
            <p className="featured-text">{featured.description}</p>
          </Reveal>

          {featured.metrics && (
            <Reveal className="metrics">
              {featured.metrics.map((m) => (
                <div key={m.label}>
                  <p className="metric-value">{m.value}</p>
                  <p className="metric-label">{m.label}</p>
                </div>
              ))}
            </Reveal>
          )}

          <Reveal className="featured-hero">
            <Shot shot={featured.images[0]} caption priority />
          </Reveal>
          <div className="grid-2">
            {featured.images.slice(1, 5).map((s, i) => (
              <Reveal key={s.src} delay={(i % 2) * 80}>
                <Shot shot={s} caption sizes="(max-width: 900px) 100vw, 600px" />
              </Reveal>
            ))}
          </div>

          <Reveal className="center">
            <Link href={`/projects#${slug(featured.title)}`} className="pill-btn light">
              Read the case study
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── More projects ────────────────────── */}
      {others.length > 0 && (
        <section className="container section">
          <Reveal>
            <p className="eyebrow">Additional projects</p>
          </Reveal>
          {others.map((p) => (
            <Reveal key={p.title} className="project-block">
              <div className="project-block-text">
                <p className="eyebrow small">{p.name}</p>
                <h3>{p.summary}</h3>
                <Link href={`/projects#${slug(p.title)}`} className="text-link">
                  Learn more →
                </Link>
              </div>
              <Shot shot={p.images[0]} sizes="(max-width: 900px) 100vw, 700px" />
            </Reveal>
          ))}
        </section>
      )}

      {/* ── Closing ──────────────────────────── */}
      <section className="container closing">
        <Reveal>
          <p className="eyebrow">Thanks for scrolling this far</p>
          <h2>Want to learn a little more about me?</h2>
          <div className="btn-row">
            <Link href="/about" className="pill-btn dark">About me</Link>
            <Link href="/information" className="pill-btn">Experience &amp; skills</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
