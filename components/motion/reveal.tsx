"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type RevealVariant =
  | "fade-up"
  | "blur-fade"
  | "scale"
  | "slide-left"
  | "slide-right";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
};

/**
 * AOS-style scroll reveal driven by IntersectionObserver.
 * The animation itself lives in globals.css so it stays cheap and
 * respects prefers-reduced-motion.
 */
export function Reveal({
  children,
  className,
  variant = "fade-up",
  delay = 0,
  duration = 0.8,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={variant}
      className={cn(visible && "is-visible", className)}
      style={
        {
          ["--reveal-delay" as string]: `${delay}ms`,
          ["--reveal-duration" as string]: `${duration}s`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
