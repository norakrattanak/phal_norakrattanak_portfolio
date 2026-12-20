import Link from "next/link";
import { ArrowUpRight, BookHeart, Mail, MapPin, Phone, Send } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { CopyEmailButton } from "./CopyEmailButton";

export function Footer() {
  return (
    <footer
      id="contact"
      className="mt-24 border-t border-[var(--border)] bg-[var(--bg-elevated)]/55"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-bright)]">
              Direct Contact
            </p>
            <h2 className="display-lg mt-3 text-4xl uppercase sm:text-6xl">
              Let&apos;s Work{" "}
              <span className="text-[var(--accent)]">Together.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--fg-muted)]">
              {PROFILE.availability}. Reach out directly for marketing leadership,
              regional campaign strategy, event direction, or select aerial &amp; visual
              productions.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="studio-card overflow-hidden rounded-3xl p-5 sm:p-6 space-y-4">
              {/* Email */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="group flex min-w-0 flex-1 items-center gap-3"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-mono uppercase tracking-wider text-[var(--fg-faint)]">
                      Email
                    </span>
                    <span className="block truncate text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--accent-bright)] transition-colors">
                      {PROFILE.contact.email}
                    </span>
                  </span>
                </a>
                <CopyEmailButton email={PROFILE.contact.email} />
              </div>

              {/* Phone & Telegram */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                <a
                  href={PROFILE.contact.phoneHref}
                  className="group flex min-w-0 flex-1 items-center gap-3"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-[var(--fg-muted)]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-mono uppercase tracking-wider text-[var(--fg-faint)]">
                      Phone / Telegram
                    </span>
                    <span className="block text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--accent-bright)] transition-colors">
                      {PROFILE.contact.phoneDisplay}
                    </span>
                  </span>
                </a>
                <a
                  href={PROFILE.contact.telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <Send className="h-3.5 w-3.5" />
                  Telegram
                </a>
              </div>

              {/* Visit Kratie */}
              <a
                href={PROFILE.contact.visitKratieUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-wrap items-center justify-between gap-3 pt-1"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-[var(--fg-muted)]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-mono uppercase tracking-wider text-[var(--fg-faint)]">
                      Founded Platform
                    </span>
                    <span className="block truncate text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--accent-bright)] transition-colors">
                      Visit Kratié — {PROFILE.contact.visitKratieLabel}
                    </span>
                  </span>
                </span>
                <span className="khmer-text text-xs text-[var(--fg-faint)]">
                  ទស្សនាខេត្តក្រចេះ
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--fg-faint)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[var(--fg-muted)]">
              {PROFILE.name}
            </span>
            <span>·</span>
            <span className="khmer-text">{PROFILE.khmerName}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/about/"
              className="hover:text-[var(--fg)] transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact/"
              className="hover:text-[var(--fg)] transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/terms/"
              className="hover:text-[var(--fg)] transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/privacy/"
              className="hover:text-[var(--fg)] transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/diary/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--fg-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-bright)]"
            >
              <BookHeart className="h-3.5 w-3.5" />
              My Diary · Milestones
            </Link>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              <span>{PROFILE.location}</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
