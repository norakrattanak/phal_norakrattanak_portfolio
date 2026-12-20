import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MINISTERIAL_RECOGNITION } from "@/data/experience";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Phal Norakrattanak (ផល នរៈរតនៈ) — Senior Marketing Officer at Borey Mekong Land, Founder of Visit Kratié, Event Organizer, and Multimedia & Drone Producer in Phnom Penh, Cambodia.",
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-bright)]">
        About · {PROFILE.khmerName}
      </p>
      <h1 className="display-lg mt-3 text-4xl uppercase sm:text-6xl">
        {PROFILE.name}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--fg-muted)]">
        {PROFILE.headlineRole} · {PROFILE.secondaryRole}
      </p>
      <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-[var(--fg-faint)]">
        <MapPin className="h-4 w-4" />
        <span>
          {PROFILE.location} · Currently at {PROFILE.currentOrg}
        </span>
      </p>

      {/* Bio */}
      <section className="mt-12 space-y-5 text-base leading-relaxed text-[var(--fg-muted)]">
        <p className="text-lg font-medium text-[var(--fg)]">
          {PROFILE.aboutIntro}
        </p>
        {PROFILE.aboutParagraphs.map((para) => (
          <p key={para.slice(0, 32)}>{para}</p>
        ))}
        <blockquote className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-sm italic text-[var(--fg)]">
          {PROFILE.philosophy}
        </blockquote>
      </section>

      {/* Capabilities */}
      <section className="mt-16 border-t border-[var(--border)] pt-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-bright)]">
          Core Capabilities
        </p>
        <h2 className="display-lg mt-2 text-2xl uppercase sm:text-4xl">
          What I Deliver
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PROFILE.capabilities.map((cap) => (
            <article
              key={cap.index}
              className="rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6"
            >
              <p className="font-mono text-xs text-[var(--accent-bright)]">
                {cap.index}
              </p>
              <h3 className="mt-2 text-base font-bold text-[var(--fg)]">
                {cap.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                {cap.summary}
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-[var(--fg-faint)]">
                {cap.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Ministerial Recognition */}
      <section className="mt-16 rounded-3xl border border-[var(--accent-border)] bg-[var(--bg-elevated)] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <Award className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-bright)]" />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-bright)]">
              {MINISTERIAL_RECOGNITION.date}
            </p>
            <h2 className="mt-1 text-xl font-bold text-[var(--fg)]">
              {MINISTERIAL_RECOGNITION.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
              Commended by {MINISTERIAL_RECOGNITION.honorer} for founding{" "}
              <a
                href={PROFILE.contact.visitKratieUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-semibold text-[var(--accent-bright)] hover:underline"
              >
                Visit Kratié ({PROFILE.contact.visitKratieLabel})
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>{" "}
              and driving regional cultural tourism campaigns across Cambodia.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <div className="mt-12 flex flex-wrap gap-3">
        <Link
          href="/work/"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Selected Work
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/experience/"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent-border)]"
        >
          Experience &amp; Credentials
        </Link>
        <Link
          href="/contact/"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent-border)]"
        >
          Contact Me
        </Link>
      </div>
    </div>
  );
}
