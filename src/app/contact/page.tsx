import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <p className="eyebrow">Contact</p>
      <h1 className="page-title">Let&apos;s talk</h1>
      <p className="lead">
        Have a project, opportunity, or just want to connect? My inbox is always open.
      </p>

      <div className="contact-grid">
        <div>
          <div className="contact-item">
            <div className="label">Email</div>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          {site.socials.map((s) => (
            <div className="contact-item" key={s.label}>
              <div className="label">{s.label}</div>
              <a href={s.href} target="_blank" rel="noreferrer">
                {s.href.replace(/^https?:\/\/(www\.)?/, "")}
              </a>
            </div>
          ))}
          <div className="contact-item">
            <div className="label">Location</div>
            <span>{site.location}</span>
          </div>
        </div>
        <ContactForm />
      </div>
    </>
  );
}
