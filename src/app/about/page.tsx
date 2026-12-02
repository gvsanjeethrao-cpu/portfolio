import type { Metadata } from "next";
import Link from "next/link";
import { about } from "@/data/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <p className="eyebrow">About me</p>
      <h1 className="page-title">A little about me</h1>
      <div className="prose" style={{ marginTop: 48 }}>
        {about.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      <div className="hero-actions">
        <Link href="/contact" className="btn">
          Say hello
        </Link>
      </div>
    </>
  );
}
