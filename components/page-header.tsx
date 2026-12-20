import Link from "next/link";

import { TextBlurIn } from "@/components/motion/text-blur-in";
import { ui } from "@/lib/settings/ui";

type PageHeaderProps = {
  label: string;
  title: string;
  description: string;
};

export function PageHeader({
  label,
  title,
  description,
}: PageHeaderProps) {
  return (
    <header className="container pb-10 pt-32 sm:pb-14 sm:pt-40">
      <nav
        aria-label={ui.breadcrumb}
        className="flex items-center gap-2 text-xs text-muted-foreground"
      >
        <Link href="/" className="transition-colors hover:text-foreground">
          {ui.home}
        </Link>
        <span className="text-border">/</span>
        <span>{label}</span>
      </nav>

      <h1 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl md:text-7xl">
        <TextBlurIn text={title} />
      </h1>
      <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        {description}
      </p>
    </header>
  );
}
