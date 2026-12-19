import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { about } from "@/lib/settings";

const codeLines = about.code.snippet.split("\n");

function CodeLine({ line, index }: { line: string; index: number }) {
  const parts = line.split(/("(?:[^"\\]|\\.)*")/g);

  return (
    <div className="flex gap-4">
      <span className="w-5 shrink-0 select-none text-right text-muted-foreground/25">
        {index + 1}
      </span>
      <span className="whitespace-pre">
        {parts.map((part, partIndex) =>
          part.startsWith('"') ? (
            <span key={partIndex} className="text-primary/90">
              {part}
            </span>
          ) : (
            <span key={partIndex}>{part}</span>
          ),
        )}
      </span>
    </div>
  );
}

export function About() {
  return (
    <>
      <section className="relative py-20 sm:py-28">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <div className="min-w-0">
              <Reveal variant="blur-fade">
                <SectionHeading
                  number={about.intro.number}
                  label={about.intro.label}
                  title={about.intro.heading}
                />
              </Reveal>
              <div className="mt-8 space-y-5">
                {about.intro.paragraphs.map((paragraph, index) => (
                  <Reveal key={index} delay={index * 60}>
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal variant="slide-right" delay={100} className="min-w-0">
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border">
                {about.intro.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="group bg-card p-5 transition-colors hover:bg-accent/60"
                  >
                    <dt className="mono-label text-muted-foreground">
                      {fact.label}
                    </dt>
                    <dd className="mt-2 text-sm">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal variant="scale" delay={80} className="mt-14 min-w-0">
            <div className="relative min-w-0">
              <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-primary/[0.05] blur-3xl" />
              <div className="relative min-w-0 overflow-hidden rounded-2xl border border-border bg-card">
                <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-foreground/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-foreground/10" />
                  <span className="ml-2 font-mono text-[11px] text-muted-foreground">
                    {about.code.filename}
                  </span>
                  <span className="ml-auto rounded-md border border-border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                    {about.code.language}
                  </span>
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-[10.5px] leading-relaxed text-muted-foreground sm:text-[11.5px]">
                  <code>
                    {codeLines.map((line, index) => (
                      <CodeLine key={index} line={line} index={index} />
                    ))}
                  </code>
                </pre>
                <div className="flex items-center justify-between border-t border-border px-4 py-2 font-mono text-[10px] text-muted-foreground/60">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {about.code.status}
                  </span>
                  <span>{about.code.encoding}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative border-t border-border/50 py-20 sm:py-28">
        <div className="container">
          <Reveal>
            <SectionHeading
              number={about.experience.number}
              label={about.experience.label}
              title={about.experience.title}
              description={about.experience.description}
            />
          </Reveal>

          <div className="mt-12 border-y border-border">
            {about.experience.items.map((experience, index) => (
              <Reveal key={experience.company} delay={index * 70}>
                <div className="group grid gap-3 border-b border-border py-7 transition-colors last:border-b-0 hover:bg-accent/30 sm:grid-cols-[150px_1fr_auto] sm:items-baseline sm:gap-6">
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
    </>
  );
}
