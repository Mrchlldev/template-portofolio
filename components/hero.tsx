import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { IdCard3D } from "@/components/id-card-3d";
import { Reveal } from "@/components/motion/reveal";
import { Spotlight } from "@/components/motion/spotlight";
import { TextBlurIn } from "@/components/motion/text-blur-in";
import { Button } from "@/components/ui/button";
import { home, profile } from "@/lib/settings";

export function Hero() {
  const [eyebrow, ...headline] = home.hero.headline;

  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-36"
    >
      <Spotlight />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-70" />
      <div className="pointer-events-none absolute -top-52 left-1/2 h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-primary/[0.07] blur-[130px]" />

      <div className="container relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <div className="max-w-xl">
            <Reveal variant="blur-fade">
              <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/50 py-1 pl-2 pr-3 text-xs text-muted-foreground backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                {profile.availability}
              </span>
            </Reveal>

            <h1 className="mt-6 font-display text-[2.6rem] font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.2rem]">
              <span className="mb-3 block font-mono text-[11px] font-normal uppercase tracking-[0.22em] text-muted-foreground">
                {eyebrow}
              </span>
              {headline.map((line, index) => (
                <TextBlurIn
                  key={index}
                  text={line}
                  delay={index * 120}
                  step={55}
                  className="block"
                />
              ))}
            </h1>

            <Reveal variant="fade-up" delay={220}>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                {home.hero.description}
              </p>
            </Reveal>

            <Reveal variant="fade-up" delay={320}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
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

            <Reveal variant="fade-up" delay={420}>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
                <span>{profile.location}</span>
                <span className="hidden h-1 w-1 rounded-full bg-border sm:block" />
                <span>{profile.timezone}</span>
                <span className="hidden h-1 w-1 rounded-full bg-border sm:block" />
                <span className="flex items-center gap-1.5">
                  <ArrowDown className="h-3 w-3 scroll-hint" />
                  {home.hero.scroll}
                </span>
              </div>
            </Reveal>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-[300px] w-[300px] rounded-full border border-border/40 sm:h-[400px] sm:w-[400px]" />
              <div className="absolute h-[380px] w-[380px] rounded-full border border-dashed border-border/30 sm:h-[500px] sm:w-[500px]" />
            </div>
            <div className="relative mx-auto h-[520px] w-full max-w-xl sm:h-[600px] lg:h-[640px]">
              <IdCard3D className="h-full w-full" />
              <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground/60">
                {home.hero.cardHint}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
