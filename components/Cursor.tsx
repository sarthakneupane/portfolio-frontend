"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";

const QUERY = "(hover: hover) and (pointer: fine)";

/** Coral cursor dot that grows into a "VIEW" circle over [data-cursor="view"]. Fine pointers only. */
export function Cursor() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(false);
  const enabled = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(QUERY);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) =>
      setActive(!!(e.target as Element | null)?.closest?.("[data-cursor='view']"));
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      className="custom-cursor pointer-events-none fixed left-0 top-0 z-[90] items-center justify-center rounded-full bg-primary text-[0.7rem] font-medium tracking-[0.18em] text-primary-foreground"
      style={{ x: reduce ? x : sx, y: reduce ? y : sy, translateX: "-50%", translateY: "-50%" }}
      animate={{ width: active ? 88 : 12, height: active ? 88 : 12 }}
      transition={{ duration: 0.25 }}
    >
      {active && "VIEW"}
    </motion.div>
  );
}
