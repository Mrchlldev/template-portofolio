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
      className="relative flex min-h-[100svh] flex-col justify-between pb-8 pt-24 sm:pt-28"
    >
      <div className="container">
        <Reveal variant="fade-up">
          <div className="eyebrow flex flex-wrap items-baseline justify-between gap-3 border-b border-border/60 pb-4 text-muted-foreground">
            <span>{eyebrow}</span>
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping bg-foreground opacity-50" />
                <span className="relative inline-flex h-1.5 w-1.5 bg-foreground" />
              </span>
              {profile.availability}
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_280px] lg:gap-16">
          <h1 className="max-w-4xl font-display text-[clamp(2.9rem,11vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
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

          <Reveal
            variant="fade-up"
            delay={260}
            className="flex flex-col justify-end gap-6 lg:border-l lg:border-border/60 lg:pl-6"
          >
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
              {home.hero.description}
            </p>
            <div className="flex flex-col gap-2">
              <Button asChild size="lg" className="arrow-slide justify-between">
                <Link href={home.hero.primaryCta.href}>
                  {home.hero.primaryCta.label}
                  <ArrowUpRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="justify-between"
              >
                <Link href={home.hero.secondaryCta.href}>
                  {home.hero.secondaryCta.label}
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="container mt-16">
        <Reveal variant="fade-up" delay={420}>
          <div className="eyebrow flex items-end justify-between gap-4 border-t border-border/60 pt-4 text-muted-foreground">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              <span>{profile.location}</span>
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
