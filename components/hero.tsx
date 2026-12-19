import { ArrowDown, ArrowUpRight } from "lucide-react";

import { IdCard3D } from "@/components/id-card-3d";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { hero, profile } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-70" />
      <div className="pointer-events-none absolute -top-52 left-1/2 h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-primary/[0.07] blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-[380px] w-[380px] rounded-full bg-violet-500/[0.08] blur-[110px]" />

      <div className="container relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-4">
          <div className="max-w-xl">
            <Badge
              variant="outline"
              className="gap-2 rounded-full border-border/80 bg-background/50 py-1 pl-2 pr-3 backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {profile.availability}
            </Badge>

            <h1 className="mt-6 font-display text-[2.6rem] font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.2rem]">
              <span className="mb-3 block font-mono text-[11px] font-normal uppercase tracking-[0.22em] text-muted-foreground">
                {hero.headline[0]}
              </span>
              {hero.headline[1]}{" "}
              <span className="text-gradient">{hero.headline[2]}</span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              {hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <a href={hero.primaryCta.href}>
                  {hero.primaryCta.label}
                  <ArrowUpRight />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={hero.secondaryCta.href}>{hero.secondaryCta.label}</a>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
              <span>{profile.location}</span>
              <span className="hidden h-1 w-1 rounded-full bg-border sm:block" />
              <span>{profile.timezone}</span>
              <span className="hidden h-1 w-1 rounded-full bg-border sm:block" />
              <span className="flex items-center gap-1">
                <ArrowDown className="h-3 w-3" /> scroll
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-[300px] w-[300px] rounded-full border border-border/40 sm:h-[400px] sm:w-[400px]" />
              <div className="absolute h-[380px] w-[380px] rounded-full border border-dashed border-border/30 sm:h-[500px] sm:w-[500px]" />
            </div>
            <div className="relative mx-auto h-[340px] w-full max-w-xl sm:h-[440px] lg:h-[560px]">
              <IdCard3D className="h-full w-full" />
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground/60">
                {hero.cardHint}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
