import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/lib/content";
import { revealDelay } from "@/lib/utils";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="pt-24 md:pt-36">
      <div className="shell">
        <SectionHeading
          id="skills-title"
          index="05"
          eyebrow="Skills"
          title="The toolkit behind the work"
          intro={
            <>
              Highlighted tools are the ones I reach for every day.{" "}
              <span className="text-fg">Flutter and Dart</span> are home; the rest is what it takes to ship.
            </>
          }
        />

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <li
              key={group.title}
              data-reveal
              style={revealDelay((i % 3) * 90)}
              className="card spotlight flex flex-col p-7"
            >
              <h3 className="flex items-center gap-3 font-display text-lg font-bold tracking-tight">
                <span className="grid size-10 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                  <Icon name={group.icon} className="size-5" />
                </span>
                {group.title}
              </h3>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                {group.core.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-accent/35 bg-accent/[0.12] px-3 py-1.5 text-[13.5px] font-medium text-[#d6f1fd]"
                  >
                    {skill}
                  </li>
                ))}
                {group.more.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-line bg-white/[0.035] px-3 py-1.5 text-[13.5px] text-[#cbd5e5]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
