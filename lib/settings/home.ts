import { profile } from "@/lib/settings/profile";

export type Teaser = {
  number: string;
  title: string;
  text: string;
  href: string;
  cta: string;
};

/** Landing page copy: hero, marquee and the four section teasers. */
export const home = {
  hero: {
    eyebrow: "Portfolio / 2025",
    headline: ["Hi, I'm Marcellino.", "I make the web", "feel alive."],
    description: `Full-stack engineer based in ${profile.location}. I turn ideas into fast, expressive products — from design systems and APIs to 3D interfaces that move.`,
    primaryCta: { label: "See my work", href: "/project" },
    secondaryCta: { label: "Get in touch", href: "/contact" },
    cardHint: "Drag the card",
    scroll: "Scroll to explore",
  },
  marquee: [
    "TypeScript",
    "Next.js",
    "Three.js",
    "Tailwind CSS",
    "Node.js",
    "Design Systems",
    "React",
    "PostgreSQL",
    "Motion",
  ],
  teasers: {
    label: "Index",
    title: "Four ways in.",
    description:
      "Short on time? Each page is one idea: who I am, what I use, what I built, how to reach me.",
    items: [
      {
        number: "01",
        title: "About",
        text: "View information about Marcel.",
        href: "/about",
        cta: "Open page",
      },
      {
        number: "02",
        title: "Skill",
        text: "See the tools and stacks Marcel works with.",
        href: "/skill",
        cta: "Open page",
      },
      {
        number: "03",
        title: "Project",
        text: "Browse the things Marcel has shipped.",
        href: "/project",
        cta: "Open page",
      },
      {
        number: "04",
        title: "Contact",
        text: "Start a project or just say hello.",
        href: "/contact",
        cta: "Open page",
      },
    ] as Teaser[],
  },
};
