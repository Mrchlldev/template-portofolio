"use client";

import { ArrowUp } from "lucide-react";

import { footer } from "@/lib/settings";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group inline-flex items-center gap-2 self-start rounded-full border border-border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition hover:border-primary/40 hover:text-foreground sm:self-auto"
    >
      {footer.backToTop}
      <ArrowUp className="h-3 w-3 transition-transform group-hover:-translate-y-0.5" />
    </button>
  );
}
