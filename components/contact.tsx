import { CopyEmailButton } from "@/components/copy-email-button";
import { Icon } from "@/components/icons";
import { contact } from "@/lib/site";

const channels = [
  { href: contact.linkedin, label: "LinkedIn", handle: contact.linkedinHandle, icon: "linkedin" },
  { href: contact.github, label: "GitHub", handle: contact.githubHandle, icon: "github" },
  { href: `tel:${contact.phone}`, label: "Phone", handle: contact.phoneDisplay, icon: "phone" },
] as const;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 md:py-36">
      <div className="shell">
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[32px] border border-line-strong bg-ink-850 px-6 py-16 text-center sm:px-12 md:py-24"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(80%_110%_at_50%_0%,rgb(79_195_247/0.2),transparent_60%),radial-gradient(60%_80%_at_100%_100%,rgb(129_140_248/0.14),transparent_60%)]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-70 mask-radial" />

          <p className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-white/[0.03] py-1.5 pr-4 pl-3 text-sm text-muted">
            <span className="size-2 animate-ping-soft rounded-full bg-success" />
            07 · Contact
          </p>

          <h2
            id="contact-title"
            className="mx-auto mt-7 max-w-[15ch] font-display text-[2.5rem] leading-[1.04] font-extrabold tracking-[-0.035em] sm:text-6xl"
          >
            Let’s build something that <span className="text-gradient">ships.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-[54ch] text-lg leading-relaxed text-muted">
            I’m open to full-time, contract and freelance roles — remote, hybrid or on-site, and happy to relocate.
            Email is the fastest way to reach me.
          </p>

          <a
            href={`mailto:${contact.email}`}
            className="mt-10 inline-block bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-left-bottom bg-no-repeat pb-1 font-display text-2xl font-bold tracking-tight break-all text-fg transition-[background-size,color] duration-500 hover:bg-[length:100%_2px] hover:text-accent sm:text-4xl md:text-5xl"
          >
            {contact.email}
          </a>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${contact.email}`} className="btn btn-primary">
              <Icon name="mail" className="size-4" />
              Send an email
            </a>
            <CopyEmailButton email={contact.email} />
            <a href={contact.resume} download className="btn btn-ghost">
              <Icon name="download" className="size-4" />
              Résumé (PDF)
            </a>
          </div>

          <ul className="mx-auto mt-12 grid max-w-3xl gap-3 border-t border-line pt-10 sm:grid-cols-3">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] px-4 py-3.5 text-left transition-colors hover:border-accent/50"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                    <Icon name={channel.icon} className="size-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{channel.label}</span>
                    <span className="block truncate font-mono text-xs text-muted">{channel.handle}</span>
                  </span>
                  <Icon
                    name="arrow-up-right"
                    className="ml-auto size-4 shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
