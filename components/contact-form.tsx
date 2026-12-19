"use client";

import { useState } from "react";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contact, profile } from "@/lib/settings";

function fill(template: string, values: Record<string, string>) {
  return template.replace(
    /\{(\w+)\}/g,
    (_match, key: string) => values[key] ?? "",
  );
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const values = {
      name: name.trim() || "your portfolio",
      email: email.trim(),
      message: message.trim(),
    };

    const subject = encodeURIComponent(
      fill(contact.form.subjectTemplate, values),
    );
    const body = encodeURIComponent(fill(contact.form.bodyTemplate, values));

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="mono-label text-muted-foreground">
            {contact.form.name.label}
          </label>
          <Input
            id="name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={contact.form.name.placeholder}
            autoComplete="name"
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="mono-label text-muted-foreground">
            {contact.form.email.label}
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={contact.form.email.placeholder}
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="mono-label text-muted-foreground">
          {contact.form.message.label}
        </label>
        <Textarea
          id="message"
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={contact.form.message.placeholder}
          required
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" className="arrow-slide">
          {contact.form.submit}
          <Send />
        </Button>
        <p className="max-w-[15rem] text-[11px] leading-relaxed text-muted-foreground/70">
          {contact.form.note}
        </p>
      </div>
    </form>
  );
}
