"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type TextBlurInProps = {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  /** Milliseconds between words. */
  step?: number;
};

/** Word-by-word blur reveal, triggered when the text scrolls into view. */
export function TextBlurIn({
  text,
  className,
  wordClassName,
  delay = 0,
  step = 45,
}: TextBlurInProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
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
      { threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <span ref={ref} className={cn("blur-text", visible && "is-visible", className)}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className={cn("blur-word", wordClassName)}
          style={
            {
              ["--word-delay" as string]: `${delay + index * step}ms`,
            } as React.CSSProperties
          }
        >
          {word}
          {index < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}
