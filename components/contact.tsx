import { ArrowUpRight } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { Reveal } from "@/components/motion/reveal";
import { contact, profile } from "@/lib/settings";

export function Contact() {
  return (
    <div className="container pb-24 pt-2">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <div>
            <div className="flex items-center gap-2 text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-foreground" />
              </span>
              {profile.availability}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {contact.availability.response}
            </p>

            <div className="mt-8">
              <CopyEmail />
            </div>

            <div className="mt-8 grid grid-cols-2 gap-2">
              {contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-card px-4 py-3 transition-colors hover:border-foreground/30"
                >
                  <span className="min-w-0">
                    <span className="block text-sm">{social.label}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {social.handle}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:text-foreground" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-3xl border border-border/70 bg-card p-6 sm:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
