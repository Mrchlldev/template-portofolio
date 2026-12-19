import { marqueeItems } from "@/lib/content";

export function Marquee() {
  return (
    <div className="relative border-y border-border/60 bg-background/60 py-4">
      <div className="mask-fade-x overflow-hidden pause-on-hover">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex items-center gap-8 pr-8"
            >
              {marqueeItems.map((item) => (
                <div
                  key={`${copy}-${item}`}
                  className="flex items-center gap-8 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground"
                >
                  <span>{item}</span>
                  <span className="text-primary">✦</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
