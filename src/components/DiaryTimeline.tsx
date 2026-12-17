"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { groupDiaryByYear, type DiaryEntry, type DiaryPhoto } from "@/data/diary";

const CATEGORY_LABEL: Record<DiaryEntry["category"], string> = {
  Award: "Award",
  Career: "Career",
  Event: "Big Event",
  Production: "Production",
  Education: "Learning",
  Volunteer: "Volunteer",
  Travel: "Journey",
  Founder: "Founder",
};

function formatDate(iso: string) {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export function DiaryTimeline({ entries }: { entries: DiaryEntry[] }) {
  const years = useMemo(
    () => [...new Set(entries.map((e) => e.date.slice(0, 4)))],
    [entries]
  );
  const [year, setYear] = useState<string>("All");
  const [lightbox, setLightbox] = useState<{ entry: DiaryEntry; idx: number } | null>(null);

  const visible = year === "All" ? entries : entries.filter((e) => e.date.startsWith(year));
  const grouped = groupDiaryByYear(visible);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") setLightbox(null);
      const n = lightbox.entry.photos.length;
      if (ev.key === "ArrowRight") setLightbox({ ...lightbox, idx: (lightbox.idx + 1) % n });
      if (ev.key === "ArrowLeft") setLightbox({ ...lightbox, idx: (lightbox.idx - 1 + n) % n });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <>
      {/* Year filter */}
      <div className="sticky top-16 z-30 -mx-5 mb-10 border-b border-[var(--border)] bg-[var(--bg)]/85 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8">
        <div className="flex gap-1.5 overflow-x-auto">
          {["All", ...years].map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => setYear(y)}
              className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                year === y
                  ? "bg-[var(--accent)] text-white"
                  : "border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-16">
        {grouped.map(([y, items]) => (
          <section key={y} aria-labelledby={`year-${y}`}>
            <div className="mb-6 flex items-baseline gap-4">
              <h2
                id={`year-${y}`}
                className="display-lg text-5xl tracking-[-0.04em] text-[var(--accent)] sm:text-6xl"
              >
                {y}
              </h2>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-faint)]">
                {items.length} {items.length === 1 ? "entry" : "entries"}
              </span>
            </div>

            <ol className="relative space-y-6 border-l border-[var(--border)] pl-6 sm:pl-10">
              {items.map((e) => (
                <li key={e.id} id={e.id} className="relative scroll-mt-32">
                  <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-[var(--bg)] bg-[var(--accent)] ring-4 ring-[var(--accent-soft)] sm:-left-[47px]" />
                  <article className="studio-card overflow-hidden rounded-3xl">
                    <div className="grid md:grid-cols-12">
                      <div className="p-6 sm:p-7 md:col-span-6">
                        <div className="flex flex-wrap items-center gap-2">
                          <time
                            dateTime={e.date}
                            className="font-mono text-xs font-semibold text-[var(--accent-bright)]"
                          >
                            {formatDate(e.date)}
                          </time>
                          <span className="cobalt-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider">
                            {CATEGORY_LABEL[e.category] ?? e.category}
                          </span>
                        </div>
                        <h3 className="mt-3 text-xl font-extrabold leading-tight text-[var(--fg)]">
                          {e.title}
                        </h3>
                        {e.titleKm && (
                          <p className="khmer-text mt-1 text-sm text-[var(--fg-muted)]">{e.titleKm}</p>
                        )}
                        {e.location && (
                          <p className="mt-2 inline-flex items-center gap-1 text-xs text-[var(--fg-faint)]">
                            <MapPin className="h-3.5 w-3.5" />
                            {e.location}
                          </p>
                        )}
                        <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)]">{e.summary}</p>
                      </div>

                      {e.photos.length > 0 && (
                        <div
                          className={`grid gap-1 border-t border-[var(--border)] md:col-span-6 md:border-l md:border-t-0 ${
                            e.photos.length === 1 ? "grid-cols-1" : "grid-cols-2"
                          }`}
                        >
                          {e.photos.map((p: DiaryPhoto, i: number) => (
                            <button
                              key={p.thumb}
                              type="button"
                              onClick={() => setLightbox({ entry: e, idx: i })}
                              className={`group relative cursor-zoom-in overflow-hidden bg-[var(--bg-subtle)] ${
                                e.photos.length === 3 && i === 0 ? "row-span-2" : ""
                              } ${e.photos.length === 1 ? "aspect-[4/3]" : "min-h-[160px]"}`}
                              aria-label={`Open photo ${i + 1} of ${e.title}`}
                            >
                              <img
                                src={p.thumb}
                                alt={`${e.title} — photo ${i + 1}`}
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.entry.title}
          onClick={() => setLightbox(null)}
        >
          <div className="flex w-full max-w-5xl items-center justify-between pb-4 text-xs text-white/70">
            <span className="font-mono uppercase tracking-[0.18em]">
              {formatDate(lightbox.entry.date)} · {lightbox.idx + 1} / {lightbox.entry.photos.length}
            </span>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div
            className="relative flex max-h-[76vh] w-full max-w-5xl items-center justify-center"
            onClick={(ev) => ev.stopPropagation()}
          >
            {lightbox.entry.photos.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    ...lightbox,
                    idx: (lightbox.idx - 1 + lightbox.entry.photos.length) % lightbox.entry.photos.length,
                  })
                }
                aria-label="Previous photo"
                className="absolute left-2 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}
            <img
              src={lightbox.entry.photos[lightbox.idx].full}
              alt={lightbox.entry.title}
              className="max-h-[76vh] max-w-full rounded-2xl object-contain"
            />
            {lightbox.entry.photos.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightbox({ ...lightbox, idx: (lightbox.idx + 1) % lightbox.entry.photos.length })
                }
                aria-label="Next photo"
                className="absolute right-2 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>
          <h3 className="mt-4 max-w-3xl text-center text-base font-bold text-white">
            {lightbox.entry.title}
          </h3>
        </div>
      )}
    </>
  );
}
