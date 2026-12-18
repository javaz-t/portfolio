import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { ConceptLabel, FloatCard } from "@/components/mockups/frames";
import { InfraPulsePortal } from "@/components/mockups/infrapulse-portal";
import { SavingzRoi } from "@/components/mockups/savingz-roi";
import { SpacezCalendar } from "@/components/mockups/spacez-calendar";
import { SectionHeading } from "@/components/section-heading";
import { alsoShipped, projects, type ProjectId } from "@/lib/content";
import { cn, revealDelay } from "@/lib/utils";

const visuals: Record<ProjectId, { glow: string; content: ReactNode }> = {
  infrapulse: {
    glow: "bg-[radial-gradient(120%_90%_at_20%_0%,rgb(79_195_247/0.18),transparent_55%),radial-gradient(90%_80%_at_100%_100%,rgb(21_101_192/0.22),transparent_60%)]",
    content: (
      <>
        <InfraPulsePortal />
        <FloatCard
          icon="sync"
          title="3 offline records synced"
          sub="attendance · fuel · spares"
          className="bottom-[11%] left-[6%] max-sm:hidden"
        />
      </>
    ),
  },
  spacez: {
    glow: "bg-[radial-gradient(110%_90%_at_80%_0%,rgb(251_191_36/0.13),transparent_55%),radial-gradient(90%_80%_at_0%_100%,rgb(79_195_247/0.16),transparent_60%)]",
    content: (
      <>
        <SpacezCalendar />
        <FloatCard icon="download" title="10K+ downloads" sub="4.5★ on Play Store" className="top-[14%] left-[5%] max-sm:hidden" />
        <FloatCard
          icon="shield"
          title="₹10L+ every month"
          sub="Razorpay checkout"
          className="right-[5%] bottom-[16%] max-sm:hidden"
          style={{ animationDelay: "-3s" }}
        />
      </>
    ),
  },
  savingz: {
    glow: "bg-[radial-gradient(120%_90%_at_20%_0%,rgb(52_211_153/0.14),transparent_55%),radial-gradient(90%_80%_at_100%_100%,rgb(129_140_248/0.18),transparent_60%)]",
    content: (
      <>
        <SavingzRoi />
        <FloatCard
          icon="chat"
          title="New investor lead"
          sub="CRM follow-up scheduled"
          className="top-[9%] right-[5%] max-sm:hidden"
        />
      </>
    ),
  },
};

export function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          id="work-title"
          index="04"
          eyebrow="Selected work"
          title="Products in production, used every day"
          intro="Three products I’ve built and shipped — an enterprise ERP, a consumer booking app and an investment platform."
        />

        <div className="grid gap-24 md:gap-32">
          {projects.map((project, i) => {
            const visual = visuals[project.id];
            const flipped = i % 2 === 1;
            return (
              <article
                key={project.id}
                aria-labelledby={`project-${project.id}`}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <div data-reveal className={cn(flipped && "lg:order-2")}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-sm text-accent">0{i + 1}</span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.03] px-3 py-1 text-xs font-semibold">
                      <span className={cn("size-1.5 rounded-full", project.live ? "bg-success" : "bg-accent")} />
                      {project.badge}
                    </span>
                  </div>

                  <h3
                    id={`project-${project.id}`}
                    className="mt-5 font-display text-4xl leading-[1.05] font-bold tracking-[-0.03em] md:text-[2.75rem]"
                  >
                    {project.name}
                  </h3>
                  <p className="mt-3 font-mono text-[13px] text-muted">{project.category}</p>
                  <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">{project.description}</p>

                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-3 text-[15px] leading-snug">
                        <span className="mt-px grid size-5 shrink-0 place-items-center rounded-md bg-accent/15 text-accent">
                          <Icon name="check" className="size-3" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-7 flex flex-wrap gap-2" aria-label="Tech stack">
                    {project.stack.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group btn btn-ghost btn-sm"
                      >
                        Visit {link.label}
                        <Icon
                          name="arrow-up-right"
                          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    ))}
                    {project.note ? (
                      <span className="inline-flex items-center gap-2 text-sm text-faint">
                        <Icon name="lock" className="size-4" />
                        {project.note}
                      </span>
                    ) : null}
                  </div>
                </div>

                <figure
                  data-reveal
                  style={revealDelay(120)}
                  aria-hidden="true"
                  className={cn(
                    "relative isolate m-0 grid min-h-[420px] place-items-center overflow-hidden rounded-[28px] border border-line bg-ink-850 px-4 py-14 sm:min-h-[520px] sm:px-10",
                    flipped && "lg:order-1",
                  )}
                >
                  <div className={cn("absolute inset-0 -z-10", visual.glow)} />
                  <div className="absolute inset-0 -z-10 bg-grid opacity-60 mask-radial" />
                  {visual.content}
                  <ConceptLabel />
                </figure>
              </article>
            );
          })}
        </div>

        <div className="mt-28 md:mt-36">
          <div data-reveal className="flex items-center gap-4">
            <h3 className="eyebrow">Also shipped</h3>
            <span aria-hidden="true" className="h-px flex-1 bg-linear-to-r from-line-strong to-transparent" />
          </div>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {alsoShipped.map((item, i) => (
              <li
                key={item.title}
                data-reveal
                style={revealDelay(i * 90)}
                className="card spotlight group flex flex-col p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <span className="font-mono text-[11px] text-faint">{item.tag}</span>
                </div>
                <h4 className="mt-6 font-display text-xl font-bold tracking-tight">{item.title}</h4>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.body}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
                  >
                    Visit site
                    <Icon name="arrow-up-right" className="size-4" />
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
