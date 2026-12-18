"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Progress (0 → 1) of an element through the viewport, read once per frame.
 *
 * `start` and `end` are the element-top positions, as fractions of the
 * viewport height, where progress is 0 and 1. Under reduced motion the value
 * is pinned to 1, so every scroll-driven scene renders in its final state.
 */
export function useScrollProgress<T extends HTMLElement>({
  start = 1,
  end = 0,
  measure = "top",
}: {
  start?: number;
  end?: number;
  /** Track the element's top edge, or progress through a tall sticky track. */
  measure?: "top" | "track";
} = {}) {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    const read = () => {
      frame = 0;
      if (reduce) {
        setProgress(1);
        return;
      }
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      let value: number;
      if (measure === "track") {
        const distance = rect.height - vh;
        value = distance > 0 ? -rect.top / distance : 1;
      } else {
        const from = start * vh;
        const to = end * vh;
        value = (from - rect.top) / (from - to);
      }
      setProgress(Math.min(1, Math.max(0, value)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    frame = requestAnimationFrame(read);
    if (reduce) return () => cancelAnimationFrame(frame);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [start, end, measure]);

  return { ref, progress };
}
