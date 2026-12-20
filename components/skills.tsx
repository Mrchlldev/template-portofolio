import { Box, LayoutGrid, Server, Wrench } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { skills, type SkillGroup } from "@/lib/settings";

const iconMap: Record<SkillGroup["icon"], typeof LayoutGrid> = {
  layout: LayoutGrid,
  box: Box,
  server: Server,
  wrench: Wrench,
};

export function Skills() {
  return (
    <div className="container pb-24 pt-2">
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.groups.map((group, index) => {
          const Icon = iconMap[group.icon];
          return (
            <Reveal
              key={group.title}
              delay={index * 70}
              className="h-full"
              variant="fade-up"
            >
              <Tilt max={4} className="h-full">
                <article className="group flex h-full flex-col rounded-3xl border border-border/70 bg-card p-6 transition-colors hover:border-foreground/30 sm:p-8">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-secondary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h2 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
                    {group.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {group.items.join(" · ")}
                  </p>
                </article>
              </Tilt>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={140}>
        <p className="mt-10 text-sm text-muted-foreground">{skills.note}</p>
      </Reveal>
    </div>
  );
}
