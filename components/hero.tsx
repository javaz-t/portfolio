import Image from "next/image";
import portraitSquare from "@/assets/portrait-square.jpg";
import { Icon } from "@/components/icons";
import { FloatCard } from "@/components/mockups/frames";
import { InfraPulseCheckIn } from "@/components/mockups/infrapulse-checkin";
import { stats } from "@/lib/content";
import { contact } from "@/lib/site";
import { animationDelay, cn } from "@/lib/utils";

const socials = [
  { href: contact.linkedin, label: "LinkedIn profile", icon: "linkedin" },
  { href: contact.github, label: "GitHub profile", icon: "github" },
  { href: `mailto:${contact.email}`, label: "Send an email", icon: "mail" },
] as const;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-radial" />
        <div className="absolute -top-64 -right-48 size-[780px] animate-drift rounded-full bg-[radial-gradient(circle,rgb(79_195_247/0.2),transparent_62%)]" />
        <div className="absolute top-48 -left-72 size-[640px] animate-drift rounded-full bg-[radial-gradient(circle,rgb(129_140_248/0.13),transparent_62%)] [animation-delay:-9s]" />
      </div>

      <div className="shell grid items-center gap-14 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:gap-8">
        <div>
          <p className="inline-flex animate-rise items-center gap-2.5 rounded-full border border-line-strong bg-white/[0.03] py-1.5 pr-4 pl-3 text-sm text-muted">
            <span className="size-2 animate-ping-soft rounded-full bg-success" />
            Open to new roles · 1-month notice
          </p>

          <p
            className="mt-7 flex animate-lift items-center gap-3.5 font-display text-xl font-medium text-muted md:text-2xl"
            style={animationDelay(70)}
          >
            <Image
              src={portraitSquare}
              alt=""
              width={52}
              height={52}
              loading="eager"
              placeholder="blur"
              className="size-12 shrink-0 rounded-full object-cover ring-2 ring-accent/50 ring-offset-2 ring-offset-ink-900 md:size-[52px]"
            />
            <span>
              Hi, I’m <span className="font-bold text-fg">Abdul Javaz T</span> — Flutter Developer in Bengaluru.
            </span>
          </p>

          <h1
            id="hero-title"
            className="mt-4 animate-lift font-display text-[2.6rem] leading-[1.03] font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-[4.5rem]"
            style={animationDelay(120)}
          >
            I build Flutter apps that keep working <span className="text-gradient">when the network doesn’t.</span>
          </h1>

          <p
            className="mt-7 max-w-[54ch] animate-lift text-lg leading-relaxed text-muted md:text-xl"
            style={animationDelay(200)}
          >
            2.5+ years shipping production apps for Android, iOS and Flutter Web — from an enterprise construction
            ERP used by <span className="text-fg">2,000+ employees</span> to a villa booking app with{" "}
            <span className="text-fg">10K+ downloads</span>.
          </p>

          <div className="mt-9 flex animate-rise flex-wrap items-center gap-3" style={animationDelay(280)}>
            <a href="#work" className="group btn btn-primary">
              See my work
              <Icon name="arrow-right" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a href={contact.resume} download className="btn btn-ghost">
              <Icon name="download" className="size-4" />
              Download CV
            </a>
          </div>

          <ul className="mt-9 flex animate-rise items-center gap-2.5" style={animationDelay(360)}>
            {socials.map((social) => (
              <li key={social.icon}>
                <a
                  href={social.href}
                  aria-label={social.label}
                  {...(social.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid size-11 place-items-center rounded-xl border border-line text-muted transition-colors duration-200 hover:border-accent/60 hover:text-accent"
                >
                  <Icon name={social.icon} className="size-[18px]" />
                </a>
              </li>
            ))}
            <li className="ml-2 hidden font-mono text-xs text-faint sm:block">{contact.location}</li>
          </ul>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto grid w-full max-w-[460px] animate-rise place-items-center py-4"
          style={animationDelay(180)}
        >
          <span className="absolute size-[400px] animate-orbit rounded-full border border-dashed border-accent/25 max-sm:size-[330px]" />
          <span className="absolute size-[520px] rounded-full border border-line max-sm:hidden" />
          <span className="absolute size-[300px] rounded-full bg-[radial-gradient(circle,rgb(79_195_247/0.22),transparent_65%)]" />
          <InfraPulseCheckIn className="max-sm:w-[256px]" />
          <FloatCard icon="cpu" title="On-device face match" sub="ML Kit · TFLite" className="top-[47%] -left-1 sm:-left-10" />
          <FloatCard
            icon="sync"
            title="Offline-first sync"
            sub="sqflite · 5 modules"
            className="right-0 bottom-[22%] sm:-right-8"
            style={{ animationDelay: "-3s" }}
          />
        </div>
      </div>

      <div className="shell mt-16 md:mt-24">
        <ul
          className="grid animate-rise grid-cols-2 overflow-hidden rounded-[22px] border border-line bg-ink-800/50 backdrop-blur-sm lg:grid-cols-4"
          style={animationDelay(420)}
        >
          {stats.map((stat, i) => (
            <li
              key={stat.label}
              className={cn(
                "border-line p-6 md:p-7",
                i % 2 === 1 && "border-l",
                i >= 2 && "border-t lg:border-t-0",
                i >= 1 && "lg:border-l",
              )}
            >
              <p className="font-display text-[2rem] leading-none font-bold tracking-[-0.03em] md:text-[2.6rem]">
                {stat.value}
              </p>
              <p className="mt-2.5 text-sm leading-snug text-muted">{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
