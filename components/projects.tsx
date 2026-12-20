import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { projects } from "@/lib/settings";

export function Projects() {
  return (
    <div className="container pb-24 pt-2">
      <div className="grid gap-4 md:grid-cols-2">
        {projects.items.map((project, index) => (
          <Reveal key={project.id} delay={index * 80} className="h-full">
            <Tilt max={4} className="h-full">
              <a
                href={project.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card transition-colors hover:border-foreground/30"
              >
                <div
                  className="relative aspect-[16/10] overflow-hidden border-b border-border/60"
                  style={{
                    background:
                      "radial-gradient(120% 130% at 82% 0%, hsl(var(--foreground) / 0.07), transparent 62%)",
                  }}
                >
                  <div className="absolute inset-0 bg-grid opacity-30" />
                  <span className="absolute left-5 top-5 text-xs text-muted-foreground">
                    {project.category}
                  </span>
                  <span className="absolute right-5 top-5 text-xs tabular-nums text-muted-foreground">
                    {project.year}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-display text-2xl font-medium tracking-[-0.02em]">
                      {project.title}
                    </h2>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.blurb}
                  </p>
                  <p className="mt-5 text-xs text-muted-foreground">
                    {project.tags.join(" · ")}
                  </p>
                </div>
              </a>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
