"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { ScrollProgress } from "@/components/motion/scroll-progress";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { navigation, profile } from "@/lib/settings";
import { cn } from "@/lib/utils";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <ScrollProgress />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" className="group flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center border border-foreground/20 font-display text-xs transition-colors group-hover:border-foreground">
              {profile.initials}
            </span>
            <span className="font-display text-sm font-semibold uppercase tracking-[0.14em]">
              {navigation.brand.text}
              <span className="text-muted-foreground">
                {navigation.brand.accent}
              </span>
            </span>
          </Link>

          <nav aria-label={navigation.aria.primary} className="hidden md:flex">
            {navigation.links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span className="mr-1.5 text-[9px] text-muted-foreground/60">
                    {link.index}
                  </span>
                  {link.label}
                  {active ? (
                    <span className="absolute inset-x-4 bottom-0.5 h-px bg-foreground" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <Link href={navigation.cta.href}>
                {navigation.cta.label}
                <ArrowUpRight />
              </Link>
            </Button>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? navigation.menu.close : navigation.menu.open}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex h-9 w-9 items-center justify-center border border-border text-foreground transition-colors hover:border-foreground md:hidden"
            >
              <span className="relative block h-4 w-4">
                <Menu
                  className={cn(
                    "absolute inset-0 h-4 w-4 transition-all duration-300",
                    open
                      ? "rotate-90 scale-50 opacity-0"
                      : "rotate-0 scale-100 opacity-100",
                  )}
                />
                <X
                  className={cn(
                    "absolute inset-0 h-4 w-4 transition-all duration-300",
                    open
                      ? "rotate-0 scale-100 opacity-100"
                      : "-rotate-90 scale-50 opacity-0",
                  )}
                />
              </span>
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={cn(
            "fixed inset-0 top-16 md:hidden",
            open ? "pointer-events-auto" : "pointer-events-none",
          )}
        >
          <div
            aria-hidden
            onClick={() => setOpen(false)}
            className={cn(
              "absolute inset-0 bg-background/60 backdrop-blur-sm transition-opacity duration-500",
              open ? "opacity-100" : "opacity-0",
            )}
          />

          <nav
            aria-label={navigation.aria.mobile}
            className={cn(
              "relative origin-top border-b border-border bg-background transition-all duration-500",
              open
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-2 opacity-0",
            )}
            style={{ transitionTimingFunction: EASE }}
          >
            {navigation.links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "group flex items-center justify-between border-b border-border/60 px-5 py-5 transition-all duration-500 hover:bg-accent",
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-2 opacity-0",
                )}
                style={{
                  transitionDelay: open ? `${index * 50 + 100}ms` : "0ms",
                  transitionTimingFunction: EASE,
                }}
              >
                <span className="flex items-baseline gap-4">
                  <span className="text-[10px] tracking-[0.18em] text-muted-foreground">
                    {link.index}
                  </span>
                  <span className="font-display text-3xl tracking-tight">
                    {link.label}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            ))}

            <div
              className={cn(
                "p-5 transition-all duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
              )}
              style={{
                transitionDelay: open
                  ? `${navigation.links.length * 50 + 100}ms`
                  : "0ms",
                transitionTimingFunction: EASE,
              }}
            >
              <Button asChild className="w-full">
                <Link href={navigation.cta.href} onClick={() => setOpen(false)}>
                  {navigation.cta.label}
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
