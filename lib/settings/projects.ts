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

/** /project page: selected work. */
export const projects = {
  page: {
    number: "03",
    label: "Project",
    title: "Things I've shipped.",
    description:
      "A few projects that show how I think: product first, details close behind.",
  },
  card: {
    open: "Open project",
  },
  items: [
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
  ] as Project[],
};
