"use client";

import { useEffect } from "react";

/**
 * One tiny client island that powers page-wide motion:
 *  - scroll reveals for any element marked `data-reveal`
 *  - the mouse-follow glow on `.spotlight` cards (fine pointers only)
 *
 * Content is fully visible without JavaScript; motion is opt-in once this runs.
 */
export function ClientEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    // Anything already on screen is shown immediately so nothing flickers on load.
    const threshold = window.innerHeight * 0.92;
    for (const el of targets) {
      if (el.getBoundingClientRect().top < threshold) el.dataset.revealed = "instant";
    }
    root.dataset.motion = "on";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealed = "animate";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    for (const el of targets) {
      if (!el.dataset.revealed) observer.observe(el);
    }

    // Spotlight glow follows the pointer, throttled to one update per frame.
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let frame = 0;
    let lastEvent: PointerEvent | null = null;
    const update = () => {
      frame = 0;
      if (!lastEvent) return;
      const card = (lastEvent.target as Element | null)?.closest<HTMLElement>(".spotlight");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${lastEvent.clientX - rect.left}px`);
      card.style.setProperty("--my", `${lastEvent.clientY - rect.top}px`);
    };
    const onPointerMove = (event: PointerEvent) => {
      lastEvent = event;
      if (!frame) frame = requestAnimationFrame(update);
    };
    if (finePointer) document.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      observer.disconnect();
      document.removeEventListener("pointermove", onPointerMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
