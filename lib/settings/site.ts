/**
 * Site-wide identity: canonical URL, language, license and social preview.
 */
export const site = {
  name: "Marcellino",
  title: "Marcellino Ferdian Abimanyu",
  /** Used for canonical links and absolute Open Graph URLs. No trailing slash. */
  url: "https://marcellino.dev",
  locale: "en_US",
  language: "en",
  description:
    "Portfolio of Marcellino Ferdian Abimanyu, a full-stack engineer in Jakarta building fast, expressive web products with Next.js, TypeScript and Three.js.",
  keywords: [
    "Marcellino Ferdian Abimanyu",
    "Marcellino",
    "portfolio",
    "full-stack engineer",
    "frontend engineer",
    "Next.js",
    "React",
    "TypeScript",
    "Three.js",
    "Tailwind CSS",
    "Jakarta",
    "Indonesia",
  ],
  author: "Marcellino Ferdian Abimanyu",
  license: "MIT",
  repo: "https://github.com/marcellino/portfolio",
  /** Assets live in `public/`. */
  ogImage: "/og.svg",
  icon: "/icon.svg",
  appleIcon: "/apple-icon.svg",
  manifest: "/manifest.webmanifest",
  themeColor: {
    light: "#f5f3ec",
    dark: "#0a0a0b",
  },
} as const;
