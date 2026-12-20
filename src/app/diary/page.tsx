import type { Metadata } from "next";
import { DIARY_ENTRIES } from "@/data/diary";
import { DiaryTimeline } from "@/components/DiaryTimeline";

export const metadata: Metadata = {
  title: "Diary · Milestones & Big Events",
  description:
    "A personal diary of milestones, awards, big events and productions Phal Norakrattanak (ផល នរៈរតនៈ) has joined and achieved — year by year.",
  alternates: { canonical: "/diary/" },
};

export default function DiaryPage() {
  const years = new Set(DIARY_ENTRIES.map((e) => e.date.slice(0, 4)));
  const oldest = [...years].sort()[0];

  return (
    <div className="mx-auto max-w-5xl px-5 pt-14 pb-8 sm:px-8 sm:pt-20">
      <header className="mb-10 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-bright)]">
          Diary · {DIARY_ENTRIES.length} Entries · {oldest} – Today
        </p>
        <h1 className="display-xl mt-3 text-4xl uppercase sm:text-6xl">
          Milestones &amp; <span className="text-[var(--accent)]">Big Days</span>
        </h1>
        <p className="khmer-text mt-2 text-lg font-medium text-[var(--fg-muted)]">
          កំណត់ហេតុប្រចាំដំណើរ
        </p>
        <p className="mt-4 text-base leading-relaxed text-[var(--fg-muted)]">
          The moments behind the portfolio — awards, national events I worked on, productions I
          led, and the journeys that shaped me. Collected from my own posts and photos, one entry
          at a time.
        </p>
      </header>

      <DiaryTimeline entries={DIARY_ENTRIES} />
    </div>
  );
}
