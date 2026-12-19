import type { Metadata } from "next";

import { Contact } from "@/components/contact";
import { PageHeader } from "@/components/page-header";
import { contact } from "@/lib/settings";

export const metadata: Metadata = {
  title: contact.page.label,
  description: contact.page.description,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        number={contact.page.number}
        label={contact.page.label}
        title={contact.page.title}
        description={contact.page.description}
      />
      <Contact />
    </>
  );
}
