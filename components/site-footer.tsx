import Link from "next/link";

import { BackToTop } from "@/components/back-to-top";
import { footer, navigation, profile } from "@/lib/settings";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60">
      <div className="container py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-[11px] font-semibold">
              {profile.initials}
            </span>
            <div>
              <p className="text-sm font-medium">{profile.name}</p>
              <p className="text-xs text-muted-foreground">
                © {year} · {footer.rights}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:items-end">
            <nav
              aria-label={navigation.aria.footer}
              className="flex flex-wrap gap-x-6 gap-y-2"
            >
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

        <div className="mt-8 flex flex-col gap-3 border-t border-border/60 pt-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md">{footer.note}</p>
          <a
            href={footer.licenseHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
            {footer.license}
          </a>
        </div>
      </div>
    </footer>
  );
}
