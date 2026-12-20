import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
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
            <span key={partIndex} className="text-foreground">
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
    <div className="container pb-24 pt-4">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="min-w-0">
          <Reveal variant="blur-fade">
            <SectionHeading title={about.intro.heading} />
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
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8">
            {about.intro.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs text-muted-foreground">{fact.label}</dt>
                <dd className="mt-1.5 text-sm">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <Reveal variant="scale" delay={80} className="mt-14 min-w-0">
        <div className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/10" />
            <span className="ml-2 font-mono text-[11px] text-muted-foreground">
              {about.code.filename}
            </span>
            <span className="ml-auto rounded-full border border-border px-2 py-0.5 font-mono text-[9px] text-muted-foreground">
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
        </div>
      </Reveal>

      <section className="mt-20">
        <Reveal>
          <SectionHeading
            title={about.experience.title}
            description={about.experience.description}
          />
        </Reveal>

        <div className="mt-10 grid gap-3">
          {about.experience.items.map((experience, index) => (
            <Reveal key={experience.company} delay={index * 70}>
              <article className="rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-foreground/30 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
                  <span>{experience.period}</span>
                  <span>{experience.location}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-medium tracking-[-0.02em] sm:text-2xl">
                  {experience.role}{" "}
                  <span className="text-muted-foreground">
                    · {experience.company}
                  </span>
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {experience.description}
                </p>
                <p className="mt-4 text-xs text-muted-foreground">
                  {experience.tags.join(" · ")}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
