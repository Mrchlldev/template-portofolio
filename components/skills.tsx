import { Box, LayoutGrid, Server, Wrench } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { skills, type SkillGroup } from "@/lib/settings";

const iconMap: Record<SkillGroup["icon"], typeof LayoutGrid> = {
  layout: LayoutGrid,
  box: Box,
  server: Server,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="container">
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
                <Tilt max={5} className="h-full">
                  <Card className="group h-full overflow-hidden p-6 transition-colors hover:border-primary/30">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary text-primary transition-colors group-hover:border-primary/30">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h2 className="font-display text-lg font-medium">
                          {group.title}
                        </h2>
                      </div>
                      <span className="font-mono text-[10px] text-muted-foreground/50">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <Badge
                          key={item}
                          variant="secondary"
                          className="rounded-full border border-border/60 bg-secondary/50 font-normal"
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </Tilt>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={140}>
          <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            {skills.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
