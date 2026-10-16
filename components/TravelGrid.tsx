"use client";

import { motion } from "motion/react";
import { useMemo, useState, type ReactNode } from "react";
import { travelFilters } from "@/data/travel";
import type { TravelStory } from "@/types/travel";

type Filter = (typeof travelFilters)[number];

/**
 * Client-side filter. Cards are server-rendered and passed in as `cards`
 * (index-aligned with `stories`) so images stay optimised.
 */
export function TravelGrid({ stories, cards }: { stories: TravelStory[]; cards: ReactNode[] }) {
  const [active, setActive] = useState<Filter>("All Stories");
  const visible = useMemo(
    () =>
      stories
        .map((s, i) => ({ s, card: cards[i] }))
        .filter(({ s }) => active === "All Stories" || s.categories.includes(active as never)),
    [stories, cards, active],
  );

  return (
    <div>
      <div role="group" aria-label="Filter travel stories" className="mb-12 flex flex-wrap gap-2">
        {travelFilters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
            className={`min-h-11 border px-5 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
              active === f
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border hover:border-foreground"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} stories shown
      </p>
      <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(({ s, card }) => (
          <motion.div
            key={`${active}-${s.slug}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {card}
          </motion.div>
        ))}
      </div>
      {visible.length === 0 && <p className="text-muted-foreground">No stories in this category yet.</p>}
    </div>
  );
}
