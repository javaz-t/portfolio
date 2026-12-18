import { Icon } from "@/components/icons";
import { RichText } from "@/components/rich-text";
import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-24 md:py-32">
      <div className="shell">
        <SectionHeading id="experience-title" index="03" eyebrow="Experience" title="Where I’ve shipped" />

        <ol className="relative">
          {experience.map((job) => (
            <li
              key={`${job.company}-${job.period}`}
              data-reveal
              className="group relative grid gap-5 border-t border-line py-10 last:border-b md:grid-cols-[13rem_1fr] md:gap-12 md:py-12"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 md:flex-col md:items-start">
                <p className="font-mono text-sm text-accent">{job.period}</p>
                <p className="font-mono text-xs text-faint">{job.location}</p>
                {job.current ? (
                  <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
                    <span className="size-1.5 animate-ping-soft rounded-full bg-success" />
                    Current role
                  </span>
                ) : null}
              </div>

              <div>
                <h3 className="font-display text-[1.6rem] leading-tight font-bold tracking-tight">
                  {job.role}{" "}
                  <span className="font-semibold text-muted">
                    ·{" "}
                    {job.companyUrl ? (
                      <a
                        href={job.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        {job.company}
                        <Icon name="arrow-up-right" className="size-4" />
                      </a>
                    ) : (
                      job.company
                    )}
                  </span>
                </h3>
                {job.project ? <p className="mt-2 text-[15px] font-medium text-fg/80">{job.project}</p> : null}

                <ul className="mt-6 grid gap-3.5">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className={cn(
                        "relative pl-6 leading-relaxed text-muted",
                        "before:absolute before:top-[0.78em] before:left-0 before:h-px before:w-3 before:bg-accent",
                      )}
                    >
                      <RichText text={point} />
                    </li>
                  ))}
                </ul>

                <ul className="mt-7 flex flex-wrap gap-2" aria-label="Tech used">
                  {job.stack.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
