import type { Metadata } from "next";
import Link from "next/link";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use, copyright ownership, and content licensing policy for phalnorakrattanak.com.",
  alternates: {
    canonical: "/terms/",
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-bright)]">
        Legal · Terms of Use
      </p>
      <h1 className="display-lg mt-3 text-4xl uppercase sm:text-5xl">
        Terms of Use
      </h1>
      <p className="mt-3 font-mono text-xs text-[var(--fg-faint)]">
        Effective Date: December 20, 2026
      </p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-[var(--fg-muted)]">
        <section>
          <h2 className="text-base font-bold text-[var(--fg)]">
            1. Portfolio Ownership &amp; Intellectual Property
          </h2>
          <p className="mt-2">
            All photography, aerial drone footage, video productions, case
            studies, and editorial writing published on{" "}
            <strong className="text-[var(--fg)]">phalnorakrattanak.com</strong>{" "}
            are the work of {PROFILE.name} ({PROFILE.khmerName}) or featured
            with credit to the respective client organizations (including Borey
            Mekong Land, Visit Kratié, ABA Bank, and partner brands). All rights
            are reserved unless explicitly licensed in writing.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--fg)]">
            2. Permitted Use &amp; Automated Access
          </h2>
          <p className="mt-2">
            Visitors, search engines, and AI assistants may read, index, and
            cite public pages for discovery, search, and informational queries
            with attribution to {PROFILE.name}. Commercial redistribution,
            re-hosting of original photography or video without permission, and
            unauthorized AI model training on original visual works are
            prohibited (see{" "}
            <a
              href="/robots.txt"
              className="text-[var(--accent-bright)] hover:underline"
            >
              /robots.txt
            </a>
            ).
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--fg)]">
            3. Third-Party Links &amp; Embedded Media
          </h2>
          <p className="mt-2">
            This site links to external platforms such as Google Drive, Telegram,
            GitHub, and{" "}
            <a
              href={PROFILE.contact.visitKratieUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent-bright)] hover:underline"
            >
              visitkratie.info
            </a>
            . Those external sites operate under their own terms and privacy
            policies.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[var(--fg)]">
            4. Contact for Licensing &amp; Permissions
          </h2>
          <p className="mt-2">
            For media licensing, press usage, or collaboration inquiries, please
            email{" "}
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="text-[var(--accent-bright)] hover:underline"
            >
              {PROFILE.contact.email}
            </a>{" "}
            or visit the{" "}
            <Link
              href="/contact/"
              className="text-[var(--accent-bright)] hover:underline"
            >
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
