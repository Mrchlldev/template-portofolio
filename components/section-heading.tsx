import { TextBlurIn } from "@/components/motion/text-blur-in";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  number?: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  number,
  label,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <div className="eyebrow flex items-center gap-3 text-muted-foreground">
        {number ? <span className="text-foreground">{number}</span> : null}
        <span className="h-px w-8 bg-border" />
        <span>{label}</span>
      </div>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl md:text-5xl">
        <TextBlurIn text={title} />
      </h2>
      {description ? (
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
