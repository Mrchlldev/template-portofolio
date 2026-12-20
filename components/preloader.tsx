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
        className={`container grid h-full grid-rows-[auto_1fr_auto] py-6 transition-all duration-500 ${
          exiting ? "-translate-y-3 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <div className="eyebrow flex items-center justify-between border-b border-border/60 pb-3 text-muted-foreground">
          <span>{profile.initials} / Portfolio</span>
          <span className="tabular-nums">
            {String(progress).padStart(3, "0")}
          </span>
        </div>

        <div className="flex items-end pb-8">
          <div className="overflow-hidden">
            <div className="font-display text-[clamp(3rem,14vw,10rem)] font-semibold leading-[0.82] tracking-[-0.06em]">
              {profile.firstName}
            </div>
          </div>
        </div>

        <div>
          <div className="eyebrow mb-3 flex items-center justify-between text-muted-foreground">
            <span>{profile.role}</span>
            <span>{profile.location}</span>
          </div>
          <div className="h-px w-full bg-border">
            <div
              className="h-full bg-foreground transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
