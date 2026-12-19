import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { TextBlurIn } from "@/components/motion/text-blur-in";
import { Button } from "@/components/ui/button";
import { home, profile } from "@/lib/settings";

export function Hero() {
  const [eyebrow, ...headline] = home.hero.headline;

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-8 pt-32 sm:pt-36"
    >
      <div className="container relative">
        <Reveal variant="fade-up">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            <span>{eyebrow}</span>
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground opacity-50" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-foreground" />
              </span>
              {profile.availability}
            </span>
          </div>
        </Reveal>

        <h1 className="mt-16 max-w-4xl font-display text-[clamp(2.9rem,11vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.045em] sm:mt-20">
          {headline.map((line, index) => (
            <TextBlurIn
              key={index}
              text={line}
              delay={index * 130}
              step={60}
              className="block"
            />
          ))}
        </h1>

        <div className="mt-10 grid gap-8 sm:mt-14 sm:grid-cols-[1fr_auto] sm:items-end">
          <Reveal variant="fade-up" delay={220}>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              {home.hero.description}
            </p>
          </Reveal>

          <Reveal variant="fade-up" delay={320}>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="arrow-slide">
                <Link href={home.hero.primaryCta.href}>
                  {home.hero.primaryCta.label}
                  <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link href={home.hero.secondaryCta.href}>
                  {home.hero.secondaryCta.label}
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="container relative mt-16">
        <Reveal variant="fade-up" delay={420}>
          <div className="flex items-end justify-between gap-4 border-t border-border/70 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              <span>{profile.location}</span>
              <span className="hidden h-1 w-1 rounded-full bg-border sm:block" />
              <span>{profile.timezone}</span>
            </div>
            <span className="flex shrink-0 items-center gap-2">
              <ArrowDown className="h-3 w-3 scroll-hint" />
              {home.hero.scroll}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
