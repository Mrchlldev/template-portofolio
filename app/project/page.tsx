import type { Metadata } from "next";

import { PageHeader } from "@/components/page-header";
import { Projects } from "@/components/projects";
import { projects } from "@/lib/settings";

export const metadata: Metadata = {
  title: projects.page.label,
  description: projects.page.description,
};

export default function ProjectPage() {
  return (
    <>
      <PageHeader
        number={projects.page.number}
        label={projects.page.label}
        title={projects.page.title}
        description={projects.page.description}
      />
      <Projects />
    </>
  );
}
