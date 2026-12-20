import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/lib/settings";

export function Projects() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="container">
        <div className="grid gap-5 md:grid-cols-2">
          {projects.items.map((project, index) => (
            <Reveal key={project.id} delay={index * 80} className="h-full">
              <Tilt max={5} className="h-full">
                <a
                  href={project.href}
                  className="group flex h-full flex-col overflow-hidden rounded-none border border-border bg-card transition-colors hover:border-foreground/30"
                >
                  <div
                    className="relative aspect-[16/10] overflow-hidden border-b border-border"
                    style={{
                      background:
                        "radial-gradient(120% 130% at 82% 0%, hsl(var(--foreground) / 0.07), transparent 62%)",
                    }}
                  >
                    <div className="absolute inset-0 bg-grid opacity-40" />
                    <span className="absolute left-5 top-5 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      {project.category}
                    </span>
                    <span className="absolute right-5 top-5 text-[10px] tabular-nums text-muted-foreground">
                      {project.year}
                    </span>

                    <span className="absolute bottom-3 left-5 font-display text-6xl font-semibold text-foreground/10 transition-colors duration-300 group-hover:text-foreground/25 sm:text-7xl">
                      0{index + 1}
                    </span>

                    <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-none border border-border bg-background/60 text-foreground backdrop-blur transition-colors group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-display text-xl font-medium tracking-tight">
                      {project.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {project.blurb}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="font-normal"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground/60 transition-colors group-hover:text-foreground">
                      {projects.card.open}
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </a>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
