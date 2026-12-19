import { ArrowUpRight } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { Reveal } from "@/components/reveal";
import { socials } from "@/lib/content";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-border/50 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(ellipse_at_bottom,hsl(var(--primary)/0.10),transparent_70%)]" />

      <div className="container relative">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <div className="mono-label flex items-center gap-3 text-muted-foreground">
              <span className="text-primary">05</span>
              <span className="h-px w-8 bg-border" />
              <span>Contact</span>
            </div>

            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              Have an idea?
              <br />
              <span className="text-gradient">Let&apos;s make it real.</span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              I&apos;m open to freelance projects, product teams and the
              occasional strange experimental build. Tell me what you&apos;re
              working on.
            </p>

            <div className="mt-8">
              <CopyEmail />
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:max-w-md">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-border bg-card/50 px-4 py-3 transition-colors hover:border-primary/30"
                >
                  <span>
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
