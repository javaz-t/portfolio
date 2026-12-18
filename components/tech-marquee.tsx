import { techStrip } from "@/lib/content";

/** Infinite tech-stack ticker. Pure CSS; pauses on hover, stops for reduced motion. */
export function TechMarquee() {
  const items = [...techStrip, ...techStrip];
  return (
    <div aria-hidden="true" className="mask-fade-x overflow-hidden border-y border-line bg-ink-850/60 py-5">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-7 pr-7 font-display text-lg font-semibold tracking-tight text-muted/80 md:text-xl"
          >
            {item}
            <span className="size-1.5 rotate-45 bg-accent/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
