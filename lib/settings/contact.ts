import { profile } from "@/lib/settings/profile";

export type Social = {
  label: string;
  handle: string;
  href: string;
};

/** /contact page: email, socials and the message form. */
export const contact = {
  page: {
    number: "04",
    label: "Contact",
    title: "Have an idea? Let's make it real.",
    description:
      "I'm open to freelance projects, product teams and the occasional strange experimental build. Tell me what you're working on.",
  },
  availability: {
    label: "Availability",
    value: profile.availability,
    response: "Usually replies within a day or two.",
  },
  email: {
    label: "Email",
    copy: "Copy email address",
    copied: "Copied to clipboard",
    tap: "Tap to copy",
    copiedTimeoutMs: 1800,
  },
  socials: [
    { label: "GitHub", handle: "@marcellino", href: "https://github.com" },
    { label: "LinkedIn", handle: "in/marcellino", href: "https://linkedin.com" },
    { label: "X", handle: "@marcellino", href: "https://x.com" },
    { label: "Email", handle: profile.email, href: `mailto:${profile.email}` },
  ] as Social[],
  form: {
    name: { label: "Name", placeholder: "Your name" },
    email: { label: "Email", placeholder: "you@company.com" },
    message: { label: "Message", placeholder: "What are you building?" },
    submit: "Send message",
    note: "Opens your mail app with the message ready to send.",
    /** Use {name}, {email} and {message} as placeholders. */
    subjectTemplate: "Hello from {name}",
    bodyTemplate: "{message}\n\n— {name} ({email})",
  },
};
