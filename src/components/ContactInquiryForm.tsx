"use client";

import { useState, type FormEvent } from "react";
import { Mail, Send } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function ContactInquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("Campaign & Marketing Strategy");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${projectType} — ${name || "New Contact"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${projectType}\n\n${message}`
    );
    setSubmitted(true);
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form
      onSubmit={handleSubmit}
      {...({
        toolname: "prepare_contact_inquiry",
        tooldescription:
          "Prepare a collaboration or booking inquiry for Phal Norakrattanak (marketing strategy, event activation, commercial video, or drone production).",
      } as Record<string, string>)}
      className="space-y-4 rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8"
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-bright)]">
          Project Inquiry
        </p>
        <h2 className="mt-1 text-xl font-bold text-[var(--fg)]">
          Start a Conversation
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--fg-faint)]">
          Your Name
          <input
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Doe"
            className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
          />
        </label>

        <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--fg-faint)]">
          Your Email
          <input
            type="email"
            name="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
          />
        </label>
      </div>

      <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--fg-faint)]">
        Inquiry Type
        <select
          name="projectType"
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
        >
          <option value="Campaign & Marketing Strategy">
            Campaign &amp; Marketing Strategy
          </option>
          <option value="Event Activation & Direction">
            Event Activation &amp; Direction
          </option>
          <option value="Commercial Video & Drone Production">
            Commercial Video &amp; Drone Production
          </option>
          <option value="Visit Kratié / Tourism Collaboration">
            Visit Kratié / Tourism Collaboration
          </option>
          <option value="General Inquiry">General Inquiry</option>
        </select>
      </label>

      <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--fg-faint)]">
        Project Details
        <textarea
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about your campaign, timeline, location, or goals..."
          className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
        />
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <Mail className="h-4 w-4" />
          Open Email Draft
        </button>
        <a
          href={PROFILE.contact.telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-semibold text-[var(--fg-muted)] hover:border-[var(--accent-border)] hover:text-[var(--fg)]"
        >
          <Send className="h-4 w-4" />
          Message on Telegram
        </a>
      </div>

      {submitted && (
        <p className="text-xs text-[var(--accent-bright)]">
          Your email client should open with a pre-filled draft to{" "}
          {PROFILE.contact.email}. You can also message directly on Telegram.
        </p>
      )}
    </form>
  );
}
