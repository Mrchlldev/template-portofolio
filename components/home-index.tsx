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
                className="group relative isolate grid gap-3 overflow-hidden border-b border-border/60 py-8 sm:grid-cols-[64px_1fr_auto] sm:items-baseline sm:gap-8 sm:py-10"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-foreground transition-transform duration-500 ease-out group-hover:scale-y-100"
                />

                <span className="eyebrow text-muted-foreground transition-colors duration-300 group-hover:text-background">
                  {item.number}
                </span>

                <div>
                  <h3 className="font-display text-3xl tracking-[-0.03em] transition-colors duration-300 group-hover:text-background sm:text-4xl md:text-5xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-background/70">
                    {item.text}
                  </p>
                </div>

                <span className="flex items-center gap-3 justify-self-start sm:justify-self-end">
                  <span className="eyebrow hidden text-muted-foreground transition-colors duration-300 group-hover:text-background sm:inline">
                    {item.cta}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-background" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
