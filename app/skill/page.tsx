import type { Metadata } from "next";

import { PageHeader } from "@/components/page-header";
import { Skills } from "@/components/skills";
import { skills } from "@/lib/settings";

export const metadata: Metadata = {
  title: skills.page.label,
  description: skills.page.description,
};

export default function SkillPage() {
  return (
    <>
      <PageHeader
        number={skills.page.number}
        label={skills.page.label}
        title={skills.page.title}
        description={skills.page.description}
      />
      <Skills />
    </>
  );
}
