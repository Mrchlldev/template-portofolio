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
      className="preloader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
    >
      <div
        className={`flex flex-col items-center transition-all duration-500 ${
          exiting ? "-translate-y-3 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
          {profile.initials} / Portfolio
        </div>

        <div className="mt-6 overflow-hidden">
          <div className="font-display text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
            {profile.firstName}
          </div>
        </div>

        <div className="mt-10 flex items-center gap-4">
          <div className="h-px w-40 overflow-hidden bg-border sm:w-56">
            <div
              className="h-full bg-foreground transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="w-9 font-mono text-[10px] tabular-nums text-muted-foreground">
            {String(progress).padStart(3, "0")}
          </span>
        </div>
      </div>
    </div>
  );
}
