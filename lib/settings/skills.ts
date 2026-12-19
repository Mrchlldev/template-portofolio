export type SkillGroup = {
  title: string;
  icon: "layout" | "box" | "server" | "wrench";
  items: string[];
};

/** /skill page: grouped tools. */
export const skills = {
  page: {
    number: "02",
    label: "Skill",
    title: "Tools I reach for.",
    description:
      "A pragmatic toolkit, picked per problem. These are the ones that stuck.",
  },
  groups: [
    {
      title: "Frontend",
      icon: "layout",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
      ],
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
  ] as SkillGroup[],
  note: "Always learning. The list grows, the taste stays.",
};
