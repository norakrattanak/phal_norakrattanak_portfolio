import type { Metadata } from "next";
import Link from "next/link";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for phalnorakrattanak.com — static portfolio with no tracking cookies or third-party ad networks.",
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-bright)]">
        Legal · Privacy Policy
      </p>
      <h1 className="display-lg mt-3 text-4xl uppercase sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-3 font-mono text-xs text-[var(--fg-faint)]">
        Effective Date: December 20, 2026
      </p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-[var(--fg-muted)]">
        <section>
          <h2 className="text-base font-bold text-[var(--fg)]">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            <strong className="text-[var(--fg)]">phalnorakrattanak.com</strong>{" "}
            is a static portfolio website. We do not use advertising trackers,
            third-party analytics cookies, or user accounts. Your browser stores
            only a local theme preference (<code className="font-mono">rattanak-theme</code>)
            in <code className="font-mono">localStorage</code> so dark/light
            mode persists across visits.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--fg)]">
            2. Direct Inquiries
          </h2>
          <p className="mt-2">
            When you contact {PROFILE.name} via email ({PROFILE.contact.email})
            or Telegram ({PROFILE.contact.phoneDisplay}), your message is used
            solely to respond to your inquiry or project collaboration and is
            never sold or shared with third parties.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--fg)]">
            3. Embedded Video Previews
          </h2>
          <p className="mt-2">
            Video showreel previews are hosted on Google Drive. Playing a video
            or opening an external link interacts directly with Google Drive
            under Google&apos;s privacy policy.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--fg)]">
            4. Questions
          </h2>
          <p className="mt-2">
            If you have any privacy questions, please reach out via the{" "}
            <Link
              href="/contact/"
              className="text-[var(--accent-bright)] hover:underline"
            >
              Contact page
            </Link>{" "}
            or email{" "}
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="text-[var(--accent-bright)] hover:underline"
            >
              {PROFILE.contact.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
