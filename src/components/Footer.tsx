import FooterCta from "@/components/FooterCta";
import LocalTime from "@/components/LocalTime";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <FooterCta />

        <div className="footer-grid">
          <div>
            <p className="label">Email</p>
            <a href={`mailto:${site.email}`} className="u-link">{site.email}</a>
          </div>
          <div>
            <p className="label">Elsewhere</p>
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="u-link">
                {s.label} ↗
              </a>
            ))}
          </div>
          <div>
            <p className="label">Local time</p>
            <LocalTime timeZone={site.timeZone} />
          </div>
          <div>
            <p className="label">© {new Date().getFullYear()}</p>
            <span>{site.location}</span>
          </div>
        </div>
      </div>
      <div className="wordmark" aria-hidden="true">
        {site.name}
      </div>
    </footer>
  );
}
