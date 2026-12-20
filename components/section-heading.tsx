import { TextBlurIn } from "@/components/motion/text-blur-in";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <h2 className="font-display text-3xl font-semibold tracking-[-0.04em] text-balance sm:text-4xl md:text-5xl">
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
