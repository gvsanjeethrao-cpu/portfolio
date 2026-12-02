import Image from "next/image";
import type { Shot as ShotType } from "@/data/site";

// A framed project screenshot with an optional caption.
export default function Shot({
  shot,
  caption = false,
  sizes = "(max-width: 900px) 100vw, 1200px",
  priority = false,
}: {
  shot: ShotType;
  caption?: boolean;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <figure className="shot">
      <div className="shot-frame">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.w}
          height={shot.h}
          sizes={sizes}
          priority={priority}
          unoptimized={shot.src.endsWith(".svg")}
        />
      </div>
      {caption && <figcaption>{shot.alt}</figcaption>}
    </figure>
  );
}
