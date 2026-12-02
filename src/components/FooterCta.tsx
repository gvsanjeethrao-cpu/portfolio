"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Big "Let's talk" call-to-action — hidden on the contact page itself.
export default function FooterCta() {
  if (usePathname() === "/contact") return null;
  return (
    <div className="footer-cta">
      <p className="label">Have an idea or a role in mind?</p>
      <Link href="/contact" className="footer-big-link">
        Let&apos;s talk <span aria-hidden="true">↗</span>
      </Link>
    </div>
  );
}
