import { TextBlurIn } from "@/components/motion/text-blur-in";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  number?: string;
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  number,
  label,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground",
          align === "center" && "justify-center",
        )}
      >
        {number ? <span className="text-primary">{number}</span> : null}
        <span className="h-px w-8 bg-border" />
        <span>{label}</span>
      </div>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl">
        <TextBlurIn text={title} />
      </h2>
      {description ? (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
