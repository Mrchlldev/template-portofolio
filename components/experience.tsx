import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { experiences } from "@/lib/content";

export function Experience() {
  return (
    <section id="path" className="relative border-t border-border/50 py-24 sm:py-32">
      <div className="container">
        <Reveal>
          <SectionHeading
            number="04"
            label="Path"
            title="Where I've been."
            description="A short timeline of the teams and projects that shaped how I build."
          />
        </Reveal>

        <div className="mt-12 border-y border-border">
          {experiences.map((experience, index) => (
            <Reveal key={experience.company} delay={index * 70}>
              <div className="group grid gap-3 border-b border-border py-7 last:border-b-0 sm:grid-cols-[150px_1fr_auto] sm:items-baseline sm:gap-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  {experience.period}
                </span>

                <div>
                  <h3 className="font-display text-xl font-medium tracking-tight">
                    {experience.role}{" "}
                    <span className="text-muted-foreground">
                      · {experience.company}
                    </span>
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {experience.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {experience.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="rounded-full border border-border/60 bg-secondary/50 font-normal"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground/60">
                  {experience.location}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
