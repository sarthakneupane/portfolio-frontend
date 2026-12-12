"use client";

import { motion } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Copy } from "@/data/copy";
import { splitName } from "@/lib/merge";

const ease = [0.22, 1, 0.36, 1] as const;

/** Sideways overflow stays visible; only the vertical edges mask the rise. */
function Line({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="block [clip-path:inset(0_-50vw)]">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Layered stage (all measurements in `em` of the name size so it scales as one unit):
 * SARTHAK (back) → portrait → NEUPANE (front). `portrait` is an <ImageSlot/> from the server page.
 */
export function Hero({ portrait, name, copy }: { portrait: ReactNode; name: string; copy: Copy["hero"] }) {
  const [firstName, lastName] = splitName(name);
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-[120px] md:pb-20">
      <h1 className="sr-only">{name}</h1>
      <motion.p
        className="mb-4 text-center font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-primary sm:text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        {copy.eyebrow}
      </motion.p>
      <div
        aria-hidden
        className="relative mx-auto font-display font-extrabold uppercase tracking-tight text-foreground"
        style={{ fontSize: "clamp(40px, 11.5vw, 190px)", height: "3.5em", maxWidth: "100%" }}
      >
        <div className="absolute inset-x-0 top-0 z-0 text-center leading-[0.85]">
          <Line delay={0.15}>{firstName}</Line>
        </div>

        <motion.div
          className="absolute left-1/2 top-0 z-10 aspect-[2048/2080] w-[3.4em] -translate-x-1/2"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, #000 62%, transparent 98%)",
            maskImage: "linear-gradient(to bottom, #000 62%, transparent 98%)",
          }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease }}
        >
          {portrait}
        </motion.div>

        <div className="absolute inset-x-0 z-20 text-center leading-[0.85]" style={{ top: "1.92em" }}>
          <Line delay={0.3}>{lastName}</Line>
        </div>
      </div>

      <motion.div
        className="relative z-30 mx-auto -mt-[0.5em] max-w-md text-center"
        style={{ fontSize: "clamp(40px, 11.5vw, 190px)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1, ease }}
      >
        <p className="font-sans text-base font-light leading-relaxed text-foreground/90 md:text-lg">
          {copy.intro}
        </p>
        <p className="label mt-4">{copy.locationLine}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-sans">
          <Link href="/work" className="link-arrow">
            {copy.primaryCta}
          </Link>
          <Link href="/contact" className="link-arrow text-primary">
            {copy.secondaryCta}
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
