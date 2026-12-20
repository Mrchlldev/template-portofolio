"use client";

import { useEffect, useState } from "react";

import { profile } from "@/lib/settings";

const STORAGE_KEY = "portfolio-preloaded";

/**
 * First-visit intro for the landing page only.
 * Shows a counter and wipes upward; remembered for the rest of the session.
 */
export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }

    if (seen) {
      setVisible(false);
      return;
    }

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduced) {
      const timeout = window.setTimeout(() => {
        setVisible(false);
        try {
          window.sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          /* storage can be unavailable */
        }
      }, 250);
      return () => window.clearTimeout(timeout);
    }

    let value = 0;
    const interval = window.setInterval(() => {
      value = Math.min(100, value + Math.random() * 16 + 5);
      setProgress(Math.round(value));

      if (value >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => setExiting(true), 220);
        window.setTimeout(() => {
          setVisible(false);
          try {
            window.sessionStorage.setItem(STORAGE_KEY, "1");
          } catch {
            /* storage can be unavailable */
          }
        }, 1050);
      }
    }, 80);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden
      data-exiting={exiting}
      className="preloader fixed inset-0 z-[100] bg-background"
    >
      <div
        className={`flex h-full flex-col items-center justify-center transition-all duration-700 ${
          exiting ? "scale-[1.02] opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <span className="eyebrow text-muted-foreground">
          {profile.initials} / Portfolio
        </span>

        <span className="mt-4 font-display text-[clamp(4.5rem,22vw,13rem)] font-semibold leading-none tracking-[-0.06em] tabular-nums">
          {String(progress).padStart(3, "0")}
        </span>

        <span className="mt-3 text-sm text-muted-foreground">
          {profile.firstName} · {profile.role}
        </span>

        <span className="mt-10 block h-px w-44 overflow-hidden bg-border">
          <span
            className="block h-full bg-foreground transition-[width] duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </span>
      </div>
    </div>
  );
}
