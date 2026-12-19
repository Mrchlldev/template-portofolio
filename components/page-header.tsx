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
    <header className="relative overflow-hidden border-b border-border/60 pb-14 pt-32 sm:pb-20 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/[0.07] blur-[130px]" />
      <div className="container relative">
        <nav
          aria-label={ui.breadcrumb}
          className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            {ui.home}
          </Link>
          <span className="text-border">/</span>
          <span className="text-primary">{number}</span>
          <span>{label}</span>
        </nav>
        <h1 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
          <TextBlurIn text={title} />
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/60">
          {profile.name} · {profile.location}
        </p>
      </div>
    </header>
  );
}
