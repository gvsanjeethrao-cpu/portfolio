import Link from "next/link";
import DotField from "@/components/DotField";
import RotatingWord from "@/components/RotatingWord";
import LocalTime from "@/components/LocalTime";
import Counter from "@/components/Counter";
import Reveal from "@/components/Reveal";
import WorkList from "@/components/WorkList";
import SpinBadge from "@/components/SpinBadge";
import { site, projects, stats, skills } from "@/data/site";

export default function Home() {
  const [first, ...rest] = site.name.split(" ");
  const marquee = skills.flatMap((s) => s.items);

  return (
    <>
      {/* ── Hero ─────────────────────────────── */}
      <section className="hero">
        <DotField />
        <div className="hero-glow" aria-hidden="true" />
        <div className="container hero-inner">
          <SpinBadge text="Data · Analytics · Applied AI · Open to work · " />
          <p className="hero-kicker">
            <span className="pill">
              <span className="pulse" /> {site.available}
            </span>
            <span className="mono muted">{site.role}</span>
          </p>

          <h1 className="hero-title">
            <span className="line"><span>{first}</span></span>
            <span className="line"><span className="italic gold">{rest.join(" ")}.</span></span>
          </h1>

          <p className="hero-sub">
            I turn messy business data into{" "}
            <RotatingWord words={site.rotatingWords} />
            <br />
            that people actually use.
          </p>

          <div className="hero-actions">
            <Link href="/projects" className="btn btn-gold">
              See my work <span aria-hidden="true">→</span>
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Get in touch
            </Link>
          </div>
        </div>

        <div className="container hero-foot mono">
          <span>{site.location}</span>
          <span className="scroll-cue" aria-hidden="true">
            <span /> Scroll
          </span>
          <LocalTime timeZone={site.timeZone} />
        </div>
      </section>

      {/* ── Marquee ──────────────────────────── */}
      <div className="marquee" aria-label="Skills">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div className="marquee-group" key={k} aria-hidden={k === 1}>
              {marquee.map((m, i) => (
                <span key={m + k} className={i % 2 ? "outline" : ""}>
                  {m} <em>✦</em>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── Selected work ────────────────────── */}
      <section className="container section" id="work">
        <Reveal className="section-label">
          <span className="mono">(01)</span> Selected work
        </Reveal>
        <Reveal delay={100}>
          <WorkList projects={projects} />
        </Reveal>
      </section>

      {/* ── Stats ────────────────────────────── */}
      <section className="container section" id="numbers">
        <Reveal className="section-label">
          <span className="mono">(02)</span> By the numbers
        </Reveal>
        <div className="stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 90} className="stat">
              <div className="stat-num">
                <Counter value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <p>{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── About teaser ─────────────────────── */}
      <section className="container section">
        <Reveal className="section-label">
          <span className="mono">(03)</span> Approach
        </Reveal>
        <Reveal delay={100}>
          <p className="statement">
            From <em>consulting rooms</em> to <em>LLM pipelines</em> — I care about one thing:
            data that is <span className="gold italic">clean</span>,{" "}
            <span className="gold italic">honest</span>, and{" "}
            <span className="gold italic">useful</span> to the people who rely on it.
          </p>
        </Reveal>
        <Reveal delay={200}>
          <Link href="/about" className="u-link big-link">
            More about me →
          </Link>
        </Reveal>
      </section>
    </>
  );
}
