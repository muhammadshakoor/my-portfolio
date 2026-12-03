"use client";

import { useEffect } from "react";

/**
 * Feeds the cursor position to the `.spotlight` card under the pointer as
 * --mx / --my, which the card's glow and border gradients are centred on
 * (styles in globals.css).
 *
 * One delegated listener for the whole site instead of a handler per card,
 * throttled to one write per animation frame. Touch devices and visitors
 * who prefer reduced motion never attach it.
 */
export default function SpotlightTracker() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduced.matches) return;

    let frame = 0;
    let last: PointerEvent | null = null;

    const update = () => {
      frame = 0;
      if (!last) return;
      const card = (last.target as Element | null)?.closest?.(".spotlight") as HTMLElement | null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${last.clientX - rect.left}px`);
      card.style.setProperty("--my", `${last.clientY - rect.top}px`);
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(update);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
