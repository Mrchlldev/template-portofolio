"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

import { contact, profile } from "@/lib/settings";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(
        () => setCopied(false),
        contact.email.copiedTimeoutMs,
      );
    } catch {
      // Clipboard can be unavailable in insecure contexts; the mailto link still works.
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={`mailto:${profile.email}`}
        className="link-underline font-display text-xl tracking-tight sm:text-2xl"
      >
        {profile.email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={contact.email.copy}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-foreground hover:text-foreground"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </button>
      <span
        aria-live="polite"
        className="w-full text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground/60"
      >
        {copied ? contact.email.copied : contact.email.tap}
      </span>
    </div>
  );
}
