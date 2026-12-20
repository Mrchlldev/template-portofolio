import { home } from "@/lib/settings";

export function Marquee() {
  return (
    <div className="relative border-y border-border/60 py-3">
      <div className="mask-fade-x pause-on-hover overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex items-center gap-6 pr-6"
            >
              {home.marquee.map((item) => (
                <div
                  key={`${copy}-${item}`}
                  className="flex items-center gap-6 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground"
                >
                  <span>{item}</span>
                  <span className="text-border">/</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
