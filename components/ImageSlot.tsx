import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { ImageRef } from "@/types/common";

interface Props {
  image: ImageRef;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

const isRemote = (src: string) => /^https?:\/\//i.test(src);

function exists(src: string) {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", src));
  } catch {
    return false;
  }
}

/** Server-only: true when the image can actually be rendered (remote URL or a file present in /public). */
export function isRenderable(src: string | null | undefined): src is string {
  return !!src && (isRemote(src) || exists(src));
}

/**
 * Fills its (relatively positioned) parent. Absolute http(s) URLs (from the API) and files that exist in
 * /public render as images; anything else renders an honest, labelled placeholder instead of a broken image.
 */
export function ImageSlot({ image, sizes = "100vw", priority, className = "" }: Props) {
  const { src } = image;
  if (isRenderable(src)) {
    return (
      <Image
        src={src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`${image.alt} (placeholder image)`}
      className={`absolute inset-0 flex items-end justify-start border border-dashed border-border bg-card p-4 ${className}`}
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, transparent 0 14px, hsl(0 0% 11%) 14px 15px)",
      }}
    >
      <span className="label !text-[0.65rem] !tracking-[0.12em] break-words">
        {image.label ?? "Placeholder image"}
      </span>
    </div>
  );
}
