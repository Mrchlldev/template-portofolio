/**
 * All copy for the portfolio lives here.
 *
 * NOTE: this content is a placeholder. The reference site (mrchlaja.cv) could
 * not be reached, so the text below is a reasonable stand-in for
 * Marcellino Ferdian Abimanyu's portfolio. Edit this file to make it real.
 */

export const profile = {
  name: "Marcellino Ferdian Abimanyu",
  firstName: "Marcellino",
  lastName: "Ferdian Abimanyu",
  initials: "MF",
  role: "Full-stack Engineer",
  tagline: "I build web products with a soft spot for 3D interfaces.",
  location: "Jakarta, Indonesia",
  timezone: "GMT+7",
  email: "hello@marcellino.dev",
  availability: "Open for freelance & full-time",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Work", href: "#work" },
  { label: "Path", href: "#path" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Portfolio / 2025",
  headline: ["Hi, I'm Marcellino.", "I make the web", "feel alive."],
  description:
    "Full-stack engineer based in Jakarta. I turn ideas into fast, expressive products — from design systems and APIs to 3D interfaces that move.",
  primaryCta: { label: "See my work", href: "#work" },
  secondaryCta: { label: "Get in touch", href: "#contact" },
  cardHint: "Drag the card",
};

export const marqueeItems = [
  "TypeScript",
  "Next.js",
  "Three.js",
  "Tailwind CSS",
  "Node.js",
  "Design Systems",
  "React",
  "PostgreSQL",
  "Motion",
];

export const about = {
  number: "01",
  label: "About",
  heading: "Engineer by trade, designer at heart.",
  paragraphs: [
    "I'm Marcellino, a full-stack engineer from Jakarta. I like the part of the job where a rough idea becomes something people can actually touch — a flow that feels obvious, a page that loads before you blink, a 3D detail that makes you smile.",
    "Most of my days are spent in TypeScript: React and Next.js on the front, Node and Postgres on the back. When a project calls for it, I reach for Three.js and spend a little too long tuning lighting.",
    "I care about the small stuff: type that breathes, motion that explains itself, and code that the next person can read.",
  ],
  facts: [
    { label: "Based in", value: "Jakarta, Indonesia" },
    { label: "Focus", value: "Product engineering, 3D web" },
    { label: "Working style", value: "Small teams, fast feedback" },
    { label: "Currently", value: "Open to new projects" },
  ],
};

export const codeSnippet = `const marcellino = {
  role: "Full-stack Engineer",
  base: "Jakarta, Indonesia",
  focus: ["web apps", "3D interfaces", "design systems"],
  stack: {
    front: ["TypeScript", "React", "Next.js"],
    back: ["Node.js", "PostgreSQL"],
    extra: ["Three.js", "Tailwind CSS"],
  },
  currently: "building something worth shipping",
};`;

export type SkillGroup = {
  title: string;
  icon: "layout" | "box" | "server" | "wrench";
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    icon: "layout",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "3D & Motion",
    icon: "box",
    items: ["Three.js", "React Three Fiber", "GLSL", "Blender"],
  },
  {
    title: "Backend",
    icon: "server",
    items: ["Node.js", "PostgreSQL", "Prisma", "REST APIs"],
  },
  {
    title: "Tooling",
    icon: "wrench",
    items: ["Git", "Figma", "Vercel", "Docker"],
  },
];

export type Project = {
  id: string;
  title: string;
  year: string;
  category: string;
  blurb: string;
  tags: string[];
  href: string;
  accent: string;
};

export const projects: Project[] = [
  {
    id: "aether",
    title: "Aether Studio",
    year: "2025",
    category: "Interactive 3D",
    blurb:
      "A product configurator where shoppers rotate, recolor and inspect furniture in real time before they buy.",
    tags: ["Next.js", "Three.js", "TypeScript"],
    href: "#",
    accent: "#c6f24e",
  },
  {
    id: "nusa",
    title: "Nusa Atlas",
    year: "2024",
    category: "Data & Maps",
    blurb:
      "An explorable atlas of Indonesian heritage sites, pairing a hand-drawn map with rich editorial stories.",
    tags: ["Next.js", "D3.js", "Mapbox"],
    href: "#",
    accent: "#7dd3fc",
  },
  {
    id: "kopi",
    title: "Kopi Kode",
    year: "2024",
    category: "E-commerce",
    blurb:
      "Ordering experience for a local coffee chain: custom drink builder, live cart and a friendly checkout.",
    tags: ["React", "Tailwind", "Stripe"],
    href: "#",
    accent: "#fbbf24",
  },
  {
    id: "lumen",
    title: "Lumen UI",
    year: "2023",
    category: "Design System",
    blurb:
      "An accessible component library with motion presets, theme tokens and docs that people actually read.",
    tags: ["TypeScript", "Radix UI", "Tailwind"],
    href: "#",
    accent: "#c084fc",
  },
];

export type Experience = {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  tags: string[];
};

export const experiences: Experience[] = [
  {
    period: "2024 — Now",
    role: "Full-stack Engineer",
    company: "Halcyon Studio",
    location: "Jakarta, ID",
    description:
      "Leading web builds for product teams: architecture, design-system work and the occasional shader.",
    tags: ["Next.js", "Node.js", "Three.js"],
  },
  {
    period: "2022 — 2024",
    role: "Frontend Engineer",
    company: "Kiat Tech",
    location: "Bandung, ID · Remote",
    description:
      "Built dashboards and customer-facing flows used by thousands of people every day.",
    tags: ["React", "TypeScript", "Tailwind"],
  },
  {
    period: "2021 — 2022",
    role: "Web Developer",
    company: "Freelance",
    location: "Remote",
    description:
      "Shipped sites and small tools for founders, studios and one very patient coffee shop.",
    tags: ["JavaScript", "Node.js", "Figma"],
  },
];

export const socials = [
  { label: "GitHub", handle: "@marcellino", href: "https://github.com" },
  { label: "LinkedIn", handle: "in/marcellino", href: "https://linkedin.com" },
  { label: "X", handle: "@marcellino", href: "https://x.com" },
  { label: "Email", handle: profile.email, href: `mailto:${profile.email}` },
];

export const footerNote =
  "Designed & built in Jakarta. Next.js, Tailwind CSS and Three.js.";
