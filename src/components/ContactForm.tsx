"use client";

import { useState } from "react";
import { site } from "@/data/site";

// Opens the visitor's email app with the message pre-filled.
// No backend or API keys needed, so it works on Vercel out of the box.
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="field">
        <input id="name" placeholder=" " required value={name} onChange={(e) => setName(e.target.value)} />
        <label htmlFor="name">Your name</label>
      </div>
      <div className="field">
        <input id="email" type="email" placeholder=" " required value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="email">Your email</label>
      </div>
      <div className="field">
        <textarea id="message" rows={4} placeholder=" " required value={message} onChange={(e) => setMessage(e.target.value)} />
        <label htmlFor="message">Tell me about your project or role</label>
      </div>
      <button type="submit" className="btn btn-gold">
        Send message <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
