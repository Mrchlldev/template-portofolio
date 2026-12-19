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
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={cn(
            "relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 transition-all duration-300 sm:px-8",
            scrolled ? "py-2.5" : "py-4",
          )}
        >
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card font-display text-sm transition-colors group-hover:border-foreground/50">
              {profile.initials}
            </span>
            <span className="font-display text-base font-semibold tracking-tight">
              {navigation.brand.text}
              <span className="text-muted-foreground">
                {navigation.brand.accent}
              </span>
            </span>
          </Link>

          <nav
            aria-label={navigation.aria.primary}
            className="hidden items-center gap-1 rounded-full border border-border/70 bg-background/70 px-1.5 py-1 backdrop-blur-md md:flex"
          >
            {navigation.links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm transition-colors",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active ? (
                    <span className="absolute inset-0 rounded-full bg-accent" />
                  ) : null}
                  <span className="relative">{link.label}</span>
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
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-foreground/40 md:hidden"
            >
              <span className="relative block h-4 w-4">
                <Menu
                  className={cn(
                    "absolute inset-0 h-4 w-4 transition-all duration-300",
                    open ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100",
                  )}
                />
                <X
                  className={cn(
                    "absolute inset-0 h-4 w-4 transition-all duration-300",
                    open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0",
                  )}
                />
              </span>
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={cn(
            "fixed inset-0 z-0 md:hidden",
            open ? "pointer-events-auto" : "pointer-events-none",
          )}
        >
          <div
            aria-hidden
            onClick={() => setOpen(false)}
            className={cn(
              "absolute inset-0 bg-background/70 backdrop-blur-xl transition-opacity duration-500",
              open ? "opacity-100" : "opacity-0",
            )}
          />

          <nav
            aria-label={navigation.aria.mobile}
            className={cn(
              "absolute inset-x-4 top-[76px] origin-top rounded-3xl border border-border bg-card p-2 shadow-2xl transition-all duration-500",
              open
                ? "visible translate-y-0 scale-100 opacity-100"
                : "invisible -translate-y-3 scale-[0.97] opacity-0",
            )}
            style={{ transitionTimingFunction: EASE }}
          >
            {navigation.links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "group flex items-center justify-between rounded-2xl px-5 py-4 transition-all duration-500 hover:bg-accent",
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-2 opacity-0",
                )}
                style={{
                  transitionDelay: open ? `${index * 50 + 120}ms` : "0ms",
                  transitionTimingFunction: EASE,
                }}
              >
                <span className="flex items-center gap-4">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
                    {link.index}
                  </span>
                  <span className="font-display text-2xl tracking-tight">
                    {link.label}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            ))}

            <div
              className={cn(
                "p-3 transition-all duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
              )}
              style={{
                transitionDelay: open
                  ? `${navigation.links.length * 50 + 120}ms`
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
