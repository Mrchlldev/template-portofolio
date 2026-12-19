import { ArrowUpRight } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { Reveal } from "@/components/motion/reveal";
import { contact, profile } from "@/lib/settings";

export function Contact() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(ellipse_at_bottom,hsl(var(--primary)/0.10),transparent_70%)]" />

      <div className="container relative">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <div className="rounded-2xl border border-border bg-card/50 p-5">
              <div className="mono-label text-muted-foreground">
                {contact.availability.label}
              </div>
              <div className="mt-2 flex items-center gap-2 text-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                {profile.availability}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {contact.availability.response}
              </p>
            </div>

            <div className="mt-8">
              <CopyEmail />
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:max-w-md">
              {contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-border bg-card/50 px-4 py-3 transition-colors hover:border-primary/30"
                >
                  <span className="min-w-0">
                    <span className="block text-sm">{social.label}</span>
                    <span className="block truncate font-mono text-[10px] text-muted-foreground">
                      {social.handle}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:text-primary" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
