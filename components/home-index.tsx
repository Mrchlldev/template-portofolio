import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { home } from "@/lib/settings";

export function HomeIndex() {
  return (
    <section className="relative border-t border-border/60">
      <div className="container py-20 sm:py-28">
        <Reveal variant="blur-fade">
          <SectionHeading
            label={home.teasers.label}
            title={home.teasers.title}
            description={home.teasers.description}
          />
        </Reveal>

        <div className="mt-12 border-t border-border/60">
          {home.teasers.items.map((item, index) => (
            <Reveal key={item.href} delay={index * 70}>
              <Link
                href={item.href}
                className="group relative isolate grid gap-4 overflow-hidden border-b border-border/60 py-8 sm:grid-cols-[110px_1fr_auto] sm:items-center sm:gap-8 sm:py-10"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 translate-y-3 bg-accent/40 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  <span className="text-primary">{item.number}</span> /{" "}
                  {item.title}
                </span>

                <div>
                  <h3 className="font-display text-2xl tracking-tight transition-transform duration-500 group-hover:translate-x-1 sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>

                <span className="flex items-center gap-3 justify-self-start sm:justify-self-end">
                  <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:inline">
                    {item.cta}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
