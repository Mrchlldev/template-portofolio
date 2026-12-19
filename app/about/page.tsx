import type { Metadata } from "next";

import { About } from "@/components/about";
import { PageHeader } from "@/components/page-header";
import { about } from "@/lib/settings";

export const metadata: Metadata = {
  title: about.page.label,
  description: about.page.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        number={about.page.number}
        label={about.page.label}
        title={about.page.title}
        description={about.page.description}
      />
      <About />
    </>
  );
}
