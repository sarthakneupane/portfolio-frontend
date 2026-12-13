"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { thumbSrc, wrapIndex } from "@/lib/gallery";
import type { ImageRef } from "@/types/common";

interface Props {
  images: ImageRef[];
  startIndex?: number;
  label: string;
  onClose: () => void;
}

export function Lightbox({ images, startIndex = 0, label, onClose }: Props) {
  const count = images.length;
  const [index, setIndex] = useState(wrapIndex(startIndex, count));
  const [failed, setFailed] = useState<number[]>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const stripRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = useCallback((step: number) => setIndex((i) => wrapIndex(i + step, count)), [count]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        go(1);
      } else if (event.key === "ArrowLeft") {
        go(-1);
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button"));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && (active === first || active === dialogRef.current)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  useEffect(() => {
    stripRefs.current[index]?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [index]);

  const current = images[index];
  if (!current) return null;
  const mainSrc = (failed.includes(index) ? thumbSrc(current) : current.src) as string;
  const neighbours = count > 1 ? [wrapIndex(index + 1, count), wrapIndex(index - 1, count)] : [];

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      className="fixed inset-0 z-[100] flex flex-col bg-black/95 text-foreground outline-none"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 md:px-8">
        <p className="label !text-foreground" aria-live="polite">
          {index + 1} / {count}
        </p>
        <button type="button" onClick={onClose} className="link-arrow" aria-label="Close gallery">
          CLOSE ✕
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <Image
          key={index}
          src={mainSrc}
          alt={current.alt}
          fill
          sizes="100vw"
          priority
          className="object-contain"
          onError={() => setFailed((list) => [...list, index])}
        />
        <div aria-hidden className="pointer-events-none absolute left-0 top-0 h-px w-px overflow-hidden opacity-0">
          {neighbours.map((n) => (
            <Image key={n} src={images[n].src as string} alt="" fill sizes="100vw" loading="eager" />
          ))}
        </div>
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/70 px-3 py-4 text-2xl md:left-6"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/70 px-3 py-4 text-2xl md:right-6"
            >
              →
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className="flex gap-2 overflow-x-auto px-4 py-3 md:px-8">
          {images.map((image, i) => (
            <li key={`${image.src}-${i}`} className="shrink-0">
              <button
                type="button"
                ref={(el) => {
                  stripRefs.current[i] = el;
                }}
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={`relative block h-14 w-20 overflow-hidden border ${i === index ? "border-primary" : "border-border opacity-60 hover:opacity-100"}`}
              >
                <Image src={thumbSrc(image) as string} alt="" fill sizes="80px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>,
    document.body,
  );
}
