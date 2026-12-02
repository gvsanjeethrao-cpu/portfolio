"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

const left = [
  { href: "/projects", label: "The work" },
  { href: "/information", label: "Info" },
];
const right = [
  { href: "/about", label: "About me" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();

  const item = (l: { href: string; label: string }, dotFirst: boolean) => {
    const active = pathname.startsWith(l.href);
    const dot = <span className={`dot ${active ? "filled" : ""}`} aria-hidden="true" />;
    return (
      <Link key={l.href} href={l.href} className="nav-link" aria-current={active ? "page" : undefined}>
        {dotFirst && dot}
        {l.label}
        {!dotFirst && dot}
      </Link>
    );
  };

  return (
    <header className="nav">
      <div className="nav-side">{left.map((l) => item(l, false))}</div>
      <Link href="/" className="logo" aria-label={`${site.name} — home`}>
        {site.initials}
      </Link>
      <div className="nav-side right">{right.map((l) => item(l, true))}</div>
    </header>
  );
}
