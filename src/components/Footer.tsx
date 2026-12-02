import Link from "next/link";
import CopyEmail from "@/components/CopyEmail";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <Link href="/" className="logo static" aria-label="Home">
            {site.initials}
          </Link>
          <nav className="footer-nav">
            <Link href="/projects">The work</Link>
            <Link href="/information">Info</Link>
            <Link href="/about">About me</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>
            <span className="muted">Get in touch: </span>
            <CopyEmail email={site.email} />
          </p>
          <div className="footer-social">
            <a href={site.resumeUrl} download>Résumé ↓</a>
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>

        <div className="wordmark">{site.name}</div>
        <p className="fineprint">
          © {new Date().getFullYear()} {site.fullName} · {site.location}
        </p>
      </div>
    </footer>
  );
}
