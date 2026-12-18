import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/lib/content";
import { revealDelay } from "@/lib/utils";

export function Services() {
  return (
    <section aria-labelledby="services-title" className="pb-24 md:pb-32">
      <div className="shell">
        <SectionHeading
          id="services-title"
          index="02"
          eyebrow="What I do"
          title="Where I add the most value"
          intro="The problems I’ve solved in production — and would love to solve for your team."
        />

        <ul className="grid gap-5 sm:grid-cols-2">
          {services.map((service, i) => (
            <li
              key={service.title}
              data-reveal
              style={revealDelay(i * 90)}
              className="card spotlight group flex flex-col p-7 md:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-2xl border border-accent/20 bg-accent/10 text-accent transition-transform duration-300 group-hover:-rotate-6">
                  <Icon name={service.icon} className="size-[22px]" />
                </span>
                <span className="font-mono text-xs text-faint">0{i + 1}</span>
              </div>
              <h3 className="mt-6 font-display text-[1.4rem] font-bold tracking-tight">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{service.body}</p>
              <p className="mt-6 flex items-center gap-2 border-t border-line pt-5 font-mono text-xs text-accent-soft">
                <Icon name="check" className="size-3.5 text-success" />
                {service.proof}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
