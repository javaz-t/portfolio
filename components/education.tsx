import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { education } from "@/lib/content";
import { revealDelay } from "@/lib/utils";

export function Education() {
  return (
    <section aria-labelledby="education-title" className="pt-24 md:pt-36">
      <div className="shell">
        <SectionHeading id="education-title" index="06" eyebrow="Education" title="Foundations" />

        <div className="grid gap-5 lg:grid-cols-3">
          {education.map((item, i) => (
            <article key={item.title} data-reveal style={revealDelay(i * 90)} className="card spotlight p-7">
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                  <Icon name="graduation" className="size-5" />
                </span>
                <span className="font-mono text-sm text-accent">{item.period}</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-bold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-muted">
                {item.school}
                <span className="block text-sm text-faint">{item.place}</span>
              </p>
            </article>
          ))}

          <article data-reveal style={revealDelay(180)} className="card spotlight p-7">
            <div className="flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                <Icon name="heart" className="size-5" />
              </span>
              <span className="font-mono text-sm text-accent">Beyond code</span>
            </div>
            <h3 className="mt-6 font-display text-xl font-bold tracking-tight">Community & languages</h3>
            <p className="mt-2 text-muted">
              National Service Scheme (NSS) volunteer during college.
              <span className="mt-1 block text-sm text-faint">English (professional) · Malayalam (native)</span>
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
