import type { CSSProperties } from "react";

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Stagger helper for elements marked with `data-reveal`. */
export function revealDelay(ms: number): CSSProperties {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}

/** Inline animation delay for CSS keyframe entrances (hero). */
export function animationDelay(ms: number): CSSProperties {
  return { animationDelay: `${ms}ms` };
}
