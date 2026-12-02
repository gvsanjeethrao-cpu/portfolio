"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/site";
import { slug } from "@/lib/slug";

// Numbered project rows; hovering shows a floating preview that follows the cursor.
export default function WorkList({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * 0.15;
      p.y += (p.ty - p.y) * 0.15;
      if (preview.current) {
        preview.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  function onMove(e: React.PointerEvent) {
    pos.current.tx = e.clientX;
    pos.current.ty = e.clientY;
  }

  return (
    <div className="worklist" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
      {projects.map((p, i) => (
        <Link
          key={p.title}
          href={`/projects#${slug(p.title)}`}
          className={`work-row ${active !== null && active !== i ? "dim" : ""}`}
          onPointerEnter={() => setActive(i)}
        >
          <span className="work-index">{String(i + 1).padStart(2, "0")}</span>
          <span className="work-title">{p.title}</span>
          <span className="work-meta">
            {p.tags.slice(0, 2).join(" · ")}
            <span className="work-year">{p.year}</span>
          </span>
          <span className="work-arrow" aria-hidden="true">
            →
          </span>
        </Link>
      ))}

      <div ref={preview} className={`work-preview ${active !== null ? "show" : ""}`} aria-hidden="true">
        {projects.map((p, i) =>
          p.images?.[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={p.title} src={p.images[0].src} alt="" className={active === i ? "on" : ""} />
          ) : null
        )}
      </div>
    </div>
  );
}
