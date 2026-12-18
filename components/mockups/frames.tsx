import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";
import { cn } from "@/lib/utils";

/** Device chrome for the CSS-drawn app mockups. Decorative only. */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative aspect-[282/580] w-[282px] max-w-full shrink-0 rounded-[46px] bg-linear-155 from-[#2a3854] via-[#111a2c] to-[#0a0f1b] p-2.5 shadow-phone",
        className,
      )}
    >
      <div className="absolute top-[21px] left-1/2 z-10 h-6 w-[84px] -translate-x-1/2 rounded-[14px] bg-ink-950" />
      <div className="relative flex h-full flex-col overflow-hidden rounded-[37px] text-[12px] leading-[1.35] text-[#0e1726]">
        {children}
      </div>
    </div>
  );
}

export function StatusBar({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <div
      className={cn(
        "absolute inset-x-7 top-[15px] z-10 flex items-center justify-between text-[11.5px] font-semibold tracking-tight",
        tone === "light" ? "text-white" : "text-[#0e1726]",
      )}
    >
      <span>9:41</span>
      <span className="flex items-end gap-[3px]">
        {[4, 6, 8, 10].map((h) => (
          <span key={h} className="w-[3px] rounded-[1px] bg-current" style={{ height: h }} />
        ))}
        <span className="ml-1.5 flex h-[10px] w-[20px] items-center rounded-[3px] border border-current/60 p-px">
          <span className="h-full w-[70%] rounded-[1.5px] bg-current" />
        </span>
      </span>
    </div>
  );
}

export function BrowserFrame({
  url,
  children,
  className,
}: {
  url: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative w-full max-w-[520px] overflow-hidden rounded-[14px] bg-white text-[12px] leading-[1.35] text-[#0e1726] shadow-window",
        className,
      )}
    >
      <div className="flex h-[34px] items-center gap-3 border-b border-[#dce3ee] bg-[#e9eef6] px-3">
        <span className="flex gap-1.5">
          <span className="size-[9px] rounded-full bg-[#ff5f57]" />
          <span className="size-[9px] rounded-full bg-[#febc2e]" />
          <span className="size-[9px] rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto flex max-w-[260px] min-w-0 flex-1 items-center justify-center gap-1.5 rounded-[7px] bg-white px-2.5 py-1 text-[10.5px] text-[#5b6b85]">
          <Icon name="lock" className="size-3 shrink-0" />
          <span className="truncate">{url}</span>
        </span>
        <span className="w-[39px]" />
      </div>
      {children}
    </div>
  );
}

export function FloatCard({
  icon,
  title,
  sub,
  className,
  style,
}: {
  icon: IconName;
  title: string;
  sub: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={cn(
        "absolute z-20 flex animate-bob items-center gap-3 rounded-2xl border border-line-strong bg-ink-800/85 px-3.5 py-2.5 text-[13px] font-semibold whitespace-nowrap text-fg shadow-float backdrop-blur-md",
        className,
      )}
      style={style}
    >
      <span className="grid size-8 place-items-center rounded-[10px] bg-accent/15 text-accent">
        <Icon name={icon} className="size-4" />
      </span>
      <span className="leading-tight">
        {title}
        <span className="block font-mono text-[11px] font-normal text-muted">{sub}</span>
      </span>
    </div>
  );
}

/** Small caption so visitors know these are illustrations, not screenshots. */
export function ConceptLabel({ className }: { className?: string }) {
  return (
    <figcaption
      className={cn(
        "absolute bottom-4 left-5 z-10 font-mono text-[10.5px] tracking-[0.14em] text-faint/80 uppercase",
        className,
      )}
    >
      Concept illustration
    </figcaption>
  );
}
