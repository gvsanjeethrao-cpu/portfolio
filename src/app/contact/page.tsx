import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import Reveal from "@/components/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="container page">
      <Reveal className="page-head">
        <p className="eyebrow">Contact</p>
        <h1 className="page-title">Have a role, a project, or a question? I&apos;d love to hear from you.</h1>
      </Reveal>

      <div className="contact-grid">
        <Reveal className="about-facts">
          <div>
            <p className="label">Email</p>
            <CopyEmail email={site.email} className="large" />
          </div>
          {site.socials.map((s) => (
            <div key={s.label}>
              <p className="label">{s.label}</p>
              <a className="text-link" href={s.href} target="_blank" rel="noreferrer">
                View profile ↗
              </a>
            </div>
          ))}
          <div>
            <p className="label">Résumé</p>
            <a className="text-link" href={site.resumeUrl} download>
              Download PDF ↓
            </a>
          </div>
          <div>
            <p className="label">Location</p>
            <p>{site.location}</p>
          </div>
          <div>
            <p className="label">Status</p>
            <p>
              <span className="status-dot" aria-hidden="true" /> {site.available}
            </p>
          </div>
        </Reveal>
        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </div>
  );
}
