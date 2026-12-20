import Link from "next/link";

import { BackToTop } from "@/components/back-to-top";
import { footer, navigation, profile } from "@/lib/settings";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60">
      <div className="container py-10">
        <div className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-start">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center border border-foreground/20 font-display text-xs">
              {profile.initials}
            </span>
            <div>
              <p className="text-sm font-medium">{profile.name}</p>
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                © {year} · {footer.rights}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:items-end">
            <nav aria-label={navigation.aria.footer} className="flex flex-wrap gap-x-6 gap-y-2">
              {navigation.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="link-underline text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <BackToTop />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border/60 pt-4 text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md normal-case tracking-normal">{footer.note}</p>
          <a
            href={footer.licenseHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <span className="h-1.5 w-1.5 bg-foreground" />
            {footer.license}
          </a>
        </div>
      </div>
    </footer>
  );
}
