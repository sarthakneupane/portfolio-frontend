"use client";

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Scroll-triggered fade/rise reveal. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

/** Image container that slowly zooms on hover, with an optional cursor label. */
export function ZoomFrame({
  children,
  className = "",
  cursor = false,
}: {
  children: ReactNode;
  className?: string;
  cursor?: boolean;
}) {
  return (
    // The observed element (outer) must never be clipped itself: a fully clipped element has no visible
    // area, so IntersectionObserver (Chromium, esp. mobile) never reports it in view and the reveal
    // never fires, leaving a blank box. The clip-path reveal runs on the inner element via variants.
    <motion.div
      className={`relative overflow-hidden ${className}`}
      data-cursor={cursor ? "view" : undefined}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px 0px" }}
    >
      <motion.div
        className="absolute inset-0"
        variants={{
          hidden: { clipPath: "inset(0 0 100% 0)" },
          visible: { clipPath: "inset(0 0 0% 0)" },
        }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
