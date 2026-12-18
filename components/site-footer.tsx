import { Icon } from "@/components/icons";
import { navLinks } from "@/lib/content";
import { contact, site } from "@/lib/site";

export function SiteFooter() {
  const year = site.lastUpdated.slice(0, 4);
  return (
    <footer className="border-t border-line py-10">
      <div className="shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-[10px] bg-linear-135 from-accent to-flutter font-display text-[15px] font-extrabold text-accent-ink">
            AJ
          </span>
          <p className="text-sm text-faint">
            © {year} {site.name} · {site.role}, Bengaluru
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-fg">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="grid size-10 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-accent/60 hover:text-accent"
          >
            <Icon name="linkedin" className="size-4" />
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="grid size-10 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-accent/60 hover:text-accent"
          >
            <Icon name="github" className="size-4" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="grid size-10 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-accent/60 hover:text-accent"
          >
            <Icon name="arrow-up" className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
