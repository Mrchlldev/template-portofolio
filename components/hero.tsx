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
      className="relative flex min-h-[100svh] flex-col justify-between pb-6 pt-28 sm:pt-32"
    >
      <div className="container">
        <Reveal variant="fade-up">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="eyebrow text-muted-foreground">{eyebrow}</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground opacity-50" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-foreground" />
              </span>
              {profile.availability}
            </span>
          </div>
        </Reveal>

        <h1 className="mt-10 max-w-5xl font-display text-[clamp(3rem,12vw,8rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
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
      </div>

      <div className="container mt-10">
        <div className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
          <Reveal variant="fade-up" delay={260}>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              {home.hero.description}
            </p>
          </Reveal>

          <Reveal variant="fade-up" delay={340}>
            <div className="flex flex-wrap gap-2">
              <Button asChild size="lg" className="arrow-slide">
                <Link href={home.hero.primaryCta.href}>
                  {home.hero.primaryCta.label}
                  <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={home.hero.secondaryCta.href}>
                  {home.hero.secondaryCta.label}
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="container mt-14">
        <Reveal variant="fade-up" delay={420}>
          <div className="flex items-center justify-between gap-4 text-xs text-muted-foreground">
            <span>
              {profile.location} · {profile.timezone}
            </span>
            <span className="flex shrink-0 items-center gap-2">
              {home.hero.scroll}
              <ArrowDown className="h-3 w-3 scroll-hint" />
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
