import Link from "next/link";

import { TextBlurIn } from "@/components/motion/text-blur-in";
import { profile } from "@/lib/settings/profile";
import { ui } from "@/lib/settings/ui";

type PageHeaderProps = {
  number: string;
  label: string;
  title: string;
  description: string;
};

export function PageHeader({
  number,
  label,
  title,
  description,
}: PageHeaderProps) {
  return (
    <header className="relative border-b border-border/60 pb-12 pt-28 sm:pb-16 sm:pt-36">
      <div className="container">
        <div className="eyebrow flex items-center justify-between gap-4 border-b border-border/60 pb-4 text-muted-foreground">
          <nav aria-label={ui.breadcrumb} className="flex items-center gap-2">
            <Link href="/" className="transition-colors hover:text-foreground">
              {ui.home}
            </Link>
            <span className="text-border">/</span>
            <span className="text-foreground">{label}</span>
          </nav>
          <span className="hidden sm:block">{profile.location}</span>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-[96px_1fr] sm:gap-10">
          <span
            aria-hidden
            className="font-display text-5xl font-semibold leading-none text-muted-foreground/30 sm:text-7xl"
          >
            {number}
          </span>

          <div>
            <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl md:text-6xl">
              <TextBlurIn text={title} />
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
