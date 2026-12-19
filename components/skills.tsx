import { Box, LayoutGrid, Server, Wrench } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { skillGroups, type SkillGroup } from "@/lib/content";

const iconMap: Record<SkillGroup["icon"], typeof LayoutGrid> = {
  layout: LayoutGrid,
  box: Box,
  server: Server,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section id="stack" className="relative border-t border-border/50 py-24 sm:py-32">
      <div className="container">
        <Reveal>
          <SectionHeading
            number="02"
            label="Stack"
            title="Tools I reach for."
            description="A pragmatic toolkit, picked per problem. These are the ones that stuck."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.icon];
            return (
              <Reveal key={group.title} delay={index * 70} className="h-full">
                <Card className="group h-full overflow-hidden p-6 transition-colors hover:border-primary/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary text-primary transition-colors group-hover:border-primary/30">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-lg font-medium">
                        {group.title}
                      </h3>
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
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
