"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/** A soft accent glow that follows the pointer inside its parent. */
export function Spotlight({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    const parent = node?.parentElement;
    if (!node || !parent) return;

    let frame = 0;

    const onPointerMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = parent.getBoundingClientRect();
        node.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
        node.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
      });
    };

    parent.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      parent.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "spotlight pointer-events-none absolute inset-0",
        className,
      )}
    />
  );
}
