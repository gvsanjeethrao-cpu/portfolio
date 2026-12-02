import Link from "next/link";

// Circular rotating text badge — links to the work page.
export default function SpinBadge({ text }: { text: string }) {
  return (
    <Link href="/projects" className="spin-badge" aria-label="View my work">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path id="circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          {/* textLength = circumference (2π·78 ≈ 490) so the phrase wraps the circle exactly */}
          <textPath href="#circle" textLength="488" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="spin-core">↘</span>
    </Link>
  );
}
