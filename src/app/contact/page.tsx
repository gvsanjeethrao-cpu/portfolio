import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import Reveal from "@/components/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="container page">
      <Reveal>
        <p className="section-label"><span className="mono">(Contact)</span> Say hello</p>
        <h1 className="page-title huge">
          Let&apos;s build <br />
          something <span className="italic gold">great.</span>
        </h1>
      </Reveal>

      <Reveal delay={100}>
        <CopyEmail email={site.email} />
      </Reveal>

      <div className="contact-grid">
        <Reveal className="contact-side">
          <div>
            <p className="label">Elsewhere</p>
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="u-link">
                {s.label} ↗
              </a>
            ))}
          </div>
          <div>
            <p className="label">Location</p>
            <p>{site.location}</p>
          </div>
          <div>
            <p className="label">Status</p>
            <p><span className="pulse" /> {site.available}</p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </div>
  );
}
