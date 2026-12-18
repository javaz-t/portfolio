import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="relative isolate grid min-h-dvh place-items-center overflow-hidden px-6 text-center">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-radial" />
      <div>
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-4 font-display text-5xl font-extrabold tracking-[-0.035em] sm:text-6xl">
          This screen didn’t <span className="text-gradient">sync.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-muted">
          The page you’re looking for doesn’t exist or has moved.
        </p>
        <Link href="/" className="btn btn-primary mt-9">
          <Icon name="arrow-right" className="size-4 rotate-180" />
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
