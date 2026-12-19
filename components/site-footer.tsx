import Link from "next/link";

import { BackToTop } from "@/components/back-to-top";
import { footer, navigation, profile } from "@/lib/settings";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60">
      <div className="container flex flex-col gap-8 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card font-display text-xs">
              {profile.initials}
            </span>
            <div>
              <p className="text-sm font-medium">{profile.name}</p>
              <p className="font-mono text-[10px] text-muted-foreground">
                © {year} · {footer.rights}
              </p>
            </div>
          </div>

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

        <div className="flex flex-col gap-3 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
            {footer.note}
          </p>
          <a
            href={footer.licenseHref}
            target="_blank"
            rel="noreferrer"
            className="mono-label inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {footer.license}
          </a>
        </div>
      </div>
    </footer>
  );
}
