"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="copy-email">
      <a href={`mailto:${email}`} className="email-big">
        {email}
      </a>
      <button type="button" onClick={copy} className="btn btn-ghost small">
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </div>
  );
}
