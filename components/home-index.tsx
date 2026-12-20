import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { home } from "@/lib/settings";

export function HomeIndex() {
  return (
    <section className="container py-20 sm:py-28">
      <Reveal variant="blur-fade">
        <SectionHeading
          title={home.teasers.title}
          description={home.teasers.description}
        />
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {home.teasers.items.map((item, index) => (
          <Reveal key={item.href} delay={index * 70} className="h-full">
            <Link
              href={item.href}
              className="group flex h-full min-h-[200px] flex-col justify-between rounded-3xl border border-border/70 bg-card p-6 transition-colors hover:bg-accent/60 sm:min-h-[240px] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-3xl tracking-[-0.03em] sm:text-4xl">
                  {item.title}
                </h3>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
              <p className="mt-10 max-w-sm text-sm leading-relaxed text-muted-foreground">
                {item.text}
              </p>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <div className="mt-16 rounded-[2rem] bg-foreground px-6 py-12 text-background sm:px-12 sm:py-16">
          <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            {home.closing.title}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-background/70">
            {home.closing.text}
          </p>
          <Link
            href={home.closing.cta.href}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-medium text-foreground transition-transform hover:-translate-y-0.5"
          >
            {home.closing.cta.label}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
