"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

import { profile } from "@/lib/content";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be unavailable in insecure contexts; the mailto link still works.
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={`mailto:${profile.email}`}
        className="font-display text-xl tracking-tight underline decoration-border underline-offset-8 transition hover:decoration-primary sm:text-2xl"
      >
        {profile.email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-primary/40 hover:text-primary"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </button>
      <span
        aria-live="polite"
        className="w-full font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground/60"
      >
        {copied ? "Copied to clipboard" : "Tap to copy"}
      </span>
    </div>
  );
}
