import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ContactInquiryForm } from "@/components/ContactInquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Phal Norakrattanak in Phnom Penh, Cambodia for marketing strategy, campaign coordination, event activations, commercial video, and aerial drone productions.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-bright)]">
        Contact · Direct Channels
      </p>
      <h1 className="display-lg mt-3 text-4xl uppercase sm:text-6xl">
        Let&apos;s Work <span className="text-[var(--accent)]">Together</span>
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--fg-muted)]">
        {PROFILE.availability}. Reach out directly for marketing leadership,
        regional campaign strategy, live event activations, or select commercial
        video and aerial drone productions.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 space-y-4">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="flex min-w-0 items-center gap-3"
              >
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent-bright)]" />
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase text-[var(--fg-faint)]">
                    Email
                  </span>
                  <span className="block truncate text-sm font-semibold text-[var(--fg)]">
                    {PROFILE.contact.email}
                  </span>
                </span>
              </a>
              <CopyEmailButton email={PROFILE.contact.email} />
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
              <a
                href={PROFILE.contact.phoneHref}
                className="flex items-center gap-3"
              >
                <Phone className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
                <span>
                  <span className="block font-mono text-[11px] uppercase text-[var(--fg-faint)]">
                    Phone / Telegram
                  </span>
                  <span className="block text-sm font-semibold text-[var(--fg)]">
                    {PROFILE.contact.phoneDisplay}
                  </span>
                </span>
              </a>
              <a
                href={PROFILE.contact.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-white"
              >
                <Send className="h-3.5 w-3.5" />
                Telegram
              </a>
            </div>

            <a
              href={PROFILE.contact.visitKratieUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-4"
            >
              <span className="flex items-center gap-3">
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
                <span>
                  <span className="block font-mono text-[11px] uppercase text-[var(--fg-faint)]">
                    Founded Platform
                  </span>
                  <span className="block text-sm font-semibold text-[var(--fg)]">
                    Visit Kratié ({PROFILE.contact.visitKratieLabel})
                  </span>
                </span>
              </span>
            </a>

            <div className="flex items-center gap-3 text-sm text-[var(--fg-muted)]">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--fg-faint)]" />
              <span>{PROFILE.location}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactInquiryForm />
        </div>
      </div>
    </div>
  );
}
