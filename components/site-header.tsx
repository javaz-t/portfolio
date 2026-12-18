"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FocusEvent } from "react";
import { navLinks } from "@/lib/content";
import { contact } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/icons";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const getScrolled = () => window.scrollY > 12;
const getServerScrolled = () => false;

export function SiteHeader() {
  const scrolled = useSyncExternalStore(subscribeToScroll, getScrolled, getServerScrolled);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Highlight the nav link for the section in the middle of the viewport;
  // the hero (#top) clears it so nothing stays highlighted on the way back up.
  useEffect(() => {
    const ids = ["top", ...navLinks.map((link) => link.href.slice(1))];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setActive(entry.target.id === "top" ? "" : `#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  // Close the mobile menu when keyboard focus moves outside the navigation.
  function onNavBlur(event: FocusEvent<HTMLElement>) {
    if (menuOpen && !event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setMenuOpen(false);
    }
  }

  const solid = scrolled || menuOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        solid ? "border-line bg-ink-900/80 backdrop-blur-xl backdrop-saturate-150" : "border-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-accent-ink"
      >
        Skip to content
      </a>

      <nav aria-label="Primary" onBlur={onNavBlur}>
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
          <a href="#top" className="group flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-[10px] bg-linear-135 from-accent to-flutter font-display text-[15px] font-extrabold tracking-tight text-accent-ink transition-transform duration-300 group-hover:-rotate-6"
            >
              AJ
            </span>
            <span className="font-display text-[17px] font-semibold tracking-tight">
              Abdul Javaz<span className="sr-only"> — back to top</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={active === link.href ? "true" : undefined}
                  className={cn(
                    "relative block rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors duration-200",
                    active === link.href ? "bg-white/[0.06] text-fg" : "text-muted hover:text-fg",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <a href={contact.resume} download className="btn btn-ghost btn-sm">
              <Icon name="download" className="size-4" />
              Résumé
            </a>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="relative grid size-11 place-items-center rounded-xl border border-line-strong bg-white/[0.03] md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute h-0.5 w-5 rounded bg-fg transition-transform duration-300",
                menuOpen ? "rotate-45" : "-translate-y-1",
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "absolute h-0.5 w-5 rounded bg-fg transition-transform duration-300",
                menuOpen ? "-rotate-45" : "translate-y-1",
              )}
            />
          </button>
        </div>

        <div
          id="mobile-menu"
          hidden={!menuOpen}
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-line bg-ink-900/95 backdrop-blur-xl md:hidden"
        >
          <ul className="shell flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-3.5 text-base font-medium text-fg hover:bg-white/[0.05]"
                >
                  {link.label}
                  <Icon name="arrow-right" className="size-4 text-faint" />
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a href={contact.resume} download className="btn btn-primary w-full">
                <Icon name="download" className="size-4" />
                Download résumé
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
