"use client";

import { useState } from "react";

// Email link with a copy-to-clipboard button.
export default function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <span className={`copy-email ${className}`}>
      <a href={`mailto:${email}`}>{email}</a>
      <button type="button" onClick={copy} aria-label="Copy email address" title="Copy email">
        {copied ? (
          <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
            <rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        )}
      </button>
      <span className={`copied ${copied ? "show" : ""}`} role="status">
        {copied ? "Copied" : ""}
      </span>
    </span>
  );
}
