"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const links = [
  { href: "/projects", label: "Work" },
  { href: "/information", label: "Info" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const initials = site.name
    .split(" ")
    .map((s) => s[0])
    .join("");

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Home">
          <span className="brand-mark">{initials}</span>
          <span className="brand-name">{site.name}</span>
        </Link>
        <nav className="nav">
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={pathname.startsWith(l.href) ? "active" : ""}
            >
              <sup>0{i + 1}</sup>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
