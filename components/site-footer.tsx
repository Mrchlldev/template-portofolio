import { ArrowUp } from "lucide-react";

import { footerNote, profile } from "@/lib/content";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60">
      <div className="container flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card font-display text-xs">
            {profile.initials}
          </span>
          <div>
            <p className="text-sm">{profile.name}</p>
            <p className="font-mono text-[10px] text-muted-foreground">
              © {year} · All rights reserved
            </p>
          </div>
        </div>

        <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
          {footerNote}
        </p>

        <a
          href="#top"
          className="group inline-flex items-center gap-2 self-start rounded-full border border-border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition hover:border-primary/40 hover:text-foreground sm:self-auto"
        >
          Back to top
          <ArrowUp className="h-3 w-3 transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
