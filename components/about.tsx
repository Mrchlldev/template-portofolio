import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { about, codeSnippet } from "@/lib/content";

const codeLines = codeSnippet.split("\n");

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
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container">
        <Reveal>
          <SectionHeading
            number={about.number}
            label={about.label}
            title={about.heading}
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <Reveal delay={80} className="space-y-5">
            {about.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]"
              >
                {paragraph}
              </p>
            ))}

            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border">
              {about.facts.map((fact) => (
                <div key={fact.label} className="bg-background p-4">
                  <dt className="mono-label text-muted-foreground/70">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-sm text-foreground/90">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={160}>
            <div className="relative">
              <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-primary/[0.05] blur-3xl" />
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
                <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  <span className="ml-2 font-mono text-[11px] text-muted-foreground">
                    profile.ts
                  </span>
                  <span className="ml-auto rounded-md border border-border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                    ts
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
                    ready
                  </span>
                  <span>UTF-8 · LF</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
