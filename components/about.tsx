import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { quickFacts } from "@/lib/content";
import { contact } from "@/lib/site";
import { revealDelay } from "@/lib/utils";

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

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-16">
          <div data-reveal className="space-y-6 text-[1.075rem] leading-relaxed text-muted">
            <p className="font-display text-2xl leading-snug font-medium tracking-[-0.015em] text-fg md:text-[1.7rem]">
              I’m a Flutter developer who likes owning the whole thing — architecture, state, offline storage, and
              the release that gets it into people’s hands.
            </p>
            <p>
              Right now I’m the <strong className="font-semibold text-fg">sole frontend owner of InfraPulse</strong> at
              TAKSH CONSULTING — an enterprise construction ERP used by{" "}
              <strong className="font-semibold text-fg">2,000+ employees</strong>. Site teams mark attendance with
              on-device face recognition and GPS, log fuel, materials and spares, and keep working when the network
              drops, while managers approve it all from a Flutter Web portal.
            </p>
            <p>
              Before that, at <strong className="font-semibold text-fg">Spacez</strong>, I took a villa booking app to{" "}
              <strong className="font-semibold text-fg">10K+ Play Store downloads</strong>, wired up Razorpay for{" "}
              <strong className="font-semibold text-fg">₹10L+ in monthly payments</strong>, cut load time by 40%, and
              built the React-based Savingz Drops investment platform.
            </p>
            <p>
              I work in Clean Architecture with Provider, BLoC or GetX, and I care most about the parts users never
              see but always feel: offline sync, fast load times and clean releases.
            </p>
          </div>

          <aside
            data-reveal
            style={revealDelay(120)}
            aria-label="Quick facts"
            className="card spotlight self-start p-7 md:p-8"
          >
            <div className="flex items-center gap-4">
              <span className="grid size-14 place-items-center rounded-2xl bg-linear-135 from-accent to-flutter font-display text-xl font-extrabold text-accent-ink">
                AJ
              </span>
              <div>
                <p className="font-display text-lg font-bold tracking-tight">Abdul Javaz T</p>
                <p className="flex items-center gap-2 text-sm text-muted">
                  <span className="size-1.5 animate-ping-soft rounded-full bg-success" />
                  Available · 1-month notice
                </p>
              </div>
            </div>

            <dl className="mt-7 divide-y divide-line border-t border-line">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3.5 text-[15px]">
                  <dt className="text-muted">{fact.label}</dt>
                  <dd className="font-medium text-fg">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <a
              href={`mailto:${contact.email}`}
              className="group mt-6 flex items-center justify-between rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-sm font-medium transition-colors hover:border-accent/50"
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
          </aside>
        </div>
      </div>
    </section>
  );
}
