import { profile } from "@/lib/settings/profile";

export type Fact = { label: string; value: string };

export type Experience = {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  tags: string[];
};

/** /about page: intro, facts, the code card and the experience timeline. */
export const about = {
  page: {
    number: "01",
    label: "About",
    title: "Engineer by trade, designer at heart.",
    description:
      "A short introduction, a few facts, and the teams that shaped how I build.",
  },
  intro: {
    number: "01",
    label: "Intro",
    heading: "A quick introduction.",
    paragraphs: [
      `I'm ${profile.firstName}, a full-stack engineer from ${profile.location}. I like the part of the job where a rough idea becomes something people can actually touch — a flow that feels obvious, a page that loads before you blink, a 3D detail that makes you smile.`,
      "Most of my days are spent in TypeScript: React and Next.js on the front, Node and Postgres on the back. When a project calls for it, I reach for Three.js and spend a little too long tuning lighting.",
      "I care about the small stuff: type that breathes, motion that explains itself, and code that the next person can read.",
    ],
    facts: [
      { label: "Based in", value: "Jakarta, Indonesia" },
      { label: "Focus", value: "Product engineering, 3D web" },
      { label: "Working style", value: "Small teams, fast feedback" },
      { label: "Currently", value: "Open to new projects" },
    ] as Fact[],
  },
  code: {
    filename: "profile.ts",
    language: "ts",
    status: "ready",
    encoding: "UTF-8 · LF",
    snippet: `const marcellino = {
  role: "Full-stack Engineer",
  base: "Jakarta, Indonesia",
  focus: ["web apps", "3D interfaces", "design systems"],
  stack: {
    front: ["TypeScript", "React", "Next.js"],
    back: ["Node.js", "PostgreSQL"],
    extra: ["Three.js", "Tailwind CSS"],
  },
  currently: "building something worth shipping",
};`,
  },
  experience: {
    number: "02",
    label: "Path",
    title: "Where I've been.",
    description:
      "A short timeline of the teams and projects that shaped how I build.",
    items: [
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
    ] as Experience[],
  },
};
