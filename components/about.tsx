import Image from "next/image";
import portrait from "@/assets/abdul-javaz-t-flutter-developer.jpg";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { quickFacts } from "@/lib/content";
import { contact } from "@/lib/site";
import { revealDelay } from "@/lib/utils";

function Portrait() {
  return (
    <div
      data-reveal
      className="relative isolate mx-auto w-full max-w-[420px] lg:sticky lg:top-28 lg:self-start"
    >
      {/* Soft glow + offset outline frame */}
      <div
        aria-hidden="true"
        className="absolute -inset-10 -z-10 rounded-[48px] bg-[radial-gradient(closest-side,rgb(79_195_247/0.22),transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 translate-x-3.5 translate-y-3.5 rounded-[30px] border border-accent/30"
      />

      <figure className="group relative m-0 overflow-hidden rounded-[30px] border border-line-strong bg-ink-800">
        <Image
          src={portrait}
          alt="Portrait of Abdul Javaz T, Flutter developer in Bengaluru"
          placeholder="blur"
          sizes="(min-width: 480px) 420px, 92vw"
          className="aspect-[4/5] w-full object-cover object-[50%_22%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-ink-950/85 via-ink-950/30 to-transparent"
        />
        <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-ink-900/70 px-4 py-3 backdrop-blur-md">
          <span>
            <span className="block font-display text-[17px] font-bold tracking-tight">Abdul Javaz T</span>
            <span className="block text-[13px] text-muted">Flutter Developer · Bengaluru</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-success/30 bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
            <span className="size-1.5 animate-ping-soft rounded-full bg-success" />
            Available
          </span>
        </figcaption>
      </figure>

      <span className="absolute -top-3 -right-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-ink-800 px-3 py-1.5 font-mono text-[11px] text-accent-soft shadow-float max-sm:right-2">
        <Icon name="device" className="size-3.5 text-accent" />
        Flutter · Dart
      </span>
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="pt-24 md:pt-32">
      <div className="shell">
        <SectionHeading
          id="about-title"
          index="01"
          eyebrow="About"
          title={
            <>
              I own apps end to end — from architecture to the <span className="text-gradient">Play Store</span>.
            </>
          }
        />

        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <Portrait />

          <div>
            <div data-reveal style={revealDelay(80)} className="space-y-6 text-[1.075rem] leading-relaxed text-muted">
              <p className="font-display text-2xl leading-snug font-medium tracking-[-0.015em] text-fg md:text-[1.7rem]">
                I’m a Flutter developer who likes owning the whole thing — architecture, state, offline storage, and
                the release that gets it into people’s hands.
              </p>
              <p>
                Right now I’m the <strong className="font-semibold text-fg">sole frontend owner of InfraPulse</strong>{" "}
                at TAKSH CONSULTING — an enterprise construction ERP used by{" "}
                <strong className="font-semibold text-fg">2,000+ employees</strong>. Site teams mark attendance with
                on-device face recognition and GPS, log fuel, materials and spares, and keep working when the network
                drops, while managers approve it all from a Flutter Web portal.
              </p>
              <p>
                Before that, at <strong className="font-semibold text-fg">Spacez</strong>, I took a villa booking app
                to <strong className="font-semibold text-fg">10K+ Play Store downloads</strong>, wired up Razorpay for{" "}
                <strong className="font-semibold text-fg">₹10L+ in monthly payments</strong>, cut load time by 40%,
                and built the React-based Savingz Drops investment platform.
              </p>
              <p>
                I work in Clean Architecture with Provider, BLoC or GetX, and I care most about the parts users never
                see but always feel: offline sync, fast load times and clean releases.
              </p>
            </div>

            <div data-reveal style={revealDelay(160)} className="card spotlight mt-10 p-6 md:p-7">
              <h3 className="eyebrow">Quick facts</h3>
              <dl className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {quickFacts.map((fact) => (
                  <div key={fact.label} className="border-t border-line py-3.5">
                    <dt className="text-[13px] text-muted">{fact.label}</dt>
                    <dd className="mt-0.5 font-medium text-fg">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={`mailto:${contact.email}`}
                className="group mt-4 flex items-center justify-between rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-sm font-medium transition-colors hover:border-accent/50"
              >
                <span className="flex items-center gap-2.5">
                  <Icon name="mail" className="size-4 text-accent" />
                  {contact.email}
                </span>
                <Icon
                  name="arrow-up-right"
                  className="size-4 text-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
