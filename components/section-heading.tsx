import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
};

export function SectionHeading({ id, index, eyebrow, title, intro, className }: SectionHeadingProps) {
  return (
    <div data-reveal className={cn("mb-12 md:mb-16", className)}>
      <div className="flex items-center gap-4">
        <span className="font-mono text-sm text-accent">{index}</span>
        <span className="eyebrow">{eyebrow}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-linear-to-r from-line-strong to-transparent" />
      </div>
      <h2
        id={id}
        className="mt-6 max-w-3xl font-display text-[2.15rem] leading-[1.08] font-bold tracking-[-0.03em] md:text-5xl"
      >
        {title}
      </h2>
      {intro ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p> : null}
    </div>
  );
}
