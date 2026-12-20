import type { Metadata, Viewport } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { ParticleField } from "@/components/three/particle-field";
import { profile } from "@/lib/settings/profile";
import { site } from "@/lib/settings/site";
import { ui } from "@/lib/settings/ui";
import { themeScript } from "@/lib/theme";

import "./globals.css";

const title = `${profile.name} — ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s · ${profile.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author, url: site.url }],
  creator: site.author,
  publisher: site.author,
  category: "technology",
  keywords: [...site.keywords],
  alternates: { canonical: "/" },
  manifest: site.manifest,
  icons: {
    icon: site.icon,
    shortcut: site.icon,
    apple: site.appleIcon,
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title,
    description: site.description,
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: [site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { email: false, address: false, telephone: false },
  referrer: "origin-when-cross-origin",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: site.themeColor.light },
    { media: "(prefers-color-scheme: dark)", color: site.themeColor.dark },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={site.language} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          <ParticleField />
          <div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-[1] hidden md:block"
          >
            <div className="container grid h-full grid-cols-12 border-r border-foreground/[0.045]">
              {Array.from({ length: 12 }).map((_, index) => (
                <div
                  key={index}
                  className="border-l border-foreground/[0.045]"
                />
              ))}
            </div>
          </div>
          <div className="relative z-10">
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:border focus:border-border focus:bg-card focus:px-5 focus:py-3 focus:text-sm"
            >
              {ui.skipToContent}
            </a>
            <SiteNav />
            <main id="main">{children}</main>
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
