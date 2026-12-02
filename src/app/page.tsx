import Link from "next/link";
import ProjectItem from "@/components/ProjectItem";
import { site, projects } from "@/data/site";

export default function Home() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  // Home shows a compact list; full details live on /projects
  return (
    <>
      <section className="hero">
        <p className="eyebrow">{site.role}</p>
        <h1>
          Hi, I&apos;m {site.name.split(" ")[0]}.<br />
          <em>Welcome.</em>
        </h1>
        <p className="lead">{site.tagline}</p>
        <div className="hero-actions">
          <Link href="/projects" className="btn solid">
            View work
          </Link>
          <Link href="/contact" className="btn">
            Get in touch
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Selected Work</h2>
          <Link href="/projects" className="link-arrow">
            All projects →
          </Link>
        </div>
        {featured.map((p) => (
          <ProjectItem key={p.title} project={p} />
        ))}
      </section>
    </>
  );
}
