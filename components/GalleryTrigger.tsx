"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import type { ImageRef } from "@/types/common";
import { Lightbox } from "./Lightbox";

interface Props {
  images: ImageRef[];
  startIndex?: number;
  label: string;
  /** Accessible name of the opened dialog; defaults to `label`. */
  dialogLabel?: string;
  badge?: string;
  className?: string;
  children: ReactNode;
}

/** Makes its (server-rendered) children open a lightbox of `images` when clicked or activated with Enter/Space. */
export function GalleryTrigger({ images, startIndex = 0, label, dialogLabel, badge, className = "", children }: Props) {
  const [open, setOpen] = useState(false);

  if (images.length === 0) {
    return <div className={className}>{children}</div>;
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(true);
    }
  };

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        aria-label={label}
        aria-haspopup="dialog"
        data-cursor="view"
        onClick={() => setOpen(true)}
        onKeyDown={onKeyDown}
        className={`relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`}
      >
        {children}
        {badge && (
          <span className="label pointer-events-none absolute bottom-3 right-3 z-10 bg-background/80 px-2 py-1 !text-[0.65rem]">
            {badge}
          </span>
        )}
      </div>
      {open && <Lightbox images={images} startIndex={startIndex} label={dialogLabel ?? label} onClose={() => setOpen(false)} />}
    </>
  );
}
