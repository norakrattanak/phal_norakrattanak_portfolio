import type { Metadata } from "next";
import { CASE_STUDIES } from "@/data/projects";
import { ALL_MEDIA, type MediaAsset } from "@/data/gallery";
import { WorkExplorer } from "@/components/WorkExplorer";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Selected marketing campaigns, community festivals, live event coverage, and aerial/visual productions by Phal Norakrattanak.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  const mediaById: Record<string, MediaAsset> = Object.fromEntries(
    ALL_MEDIA.map((m) => [m.id, m])
  );

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-8 sm:px-8 sm:pt-20">
      <div className="mb-12 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-bright)]">
          Case Studies
        </p>
        <h1 className="display-xl mt-3 text-4xl uppercase sm:text-6xl">
          Selected <span className="text-[var(--accent)]">Work</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--fg-muted)]">
          Campaigns, brand activations, and multi-province visual productions—filter by
          track or open any project for the full challenge, execution, metrics, and
          curated photo set.
        </p>
      </div>

      <WorkExplorer projects={CASE_STUDIES} mediaById={mediaById} />
    </div>
  );
}
