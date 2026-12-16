"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy, ProjectTrack } from "@/data/projects";
import type { MediaAsset } from "@/data/gallery";
import { CaseStudyModal } from "./CaseStudyModal";

type FilterValue = "All" | ProjectTrack;

const FILTERS: FilterValue[] = [
  "All",
  "Marketing & Strategy",
  "Events & Activations",
  "Media & Drone",
];

interface WorkExplorerProps {
  projects: CaseStudy[];
  mediaById: Record<string, MediaAsset>;
}

export function WorkExplorer({ projects, mediaById }: WorkExplorerProps) {
  const [filter, setFilter] = useState<FilterValue>("All");
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.tracks.includes(filter));
  }, [filter, projects]);

  const selectedGallery = useMemo(() => {
    if (!selected) return [];
    return selected.galleryIds
      .map((id) => mediaById[id])
      .filter((item): item is MediaAsset => Boolean(item));
  }, [selected, mediaById]);

  return (
    <>
      {/* Filter Bar */}
      <div className="mb-10 flex flex-wrap gap-2">
        {FILTERS.map((item) => {
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                active
                  ? "bg-[var(--accent)] text-white"
                  : "border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {/* Case Studies Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((project) => {
          const cover = mediaById[project.coverId];
          return (
            <article
              key={project.slug}
              onClick={() => setSelected(project)}
              className="studio-card group flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)] cursor-pointer"
            >
              {cover && (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-subtle)]">
                  <img
                    src={cover.thumb}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5">
                    <span className="inline-flex rounded-full bg-black/60 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
                      {project.headlineMetric}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono uppercase tracking-wider text-[var(--fg-faint)]">
                    <span>{project.partner}</span>
                    <span>{project.date}</span>
                  </div>

                  <h2 className="display-md mt-2.5 text-xl text-[var(--fg)] group-hover:text-[var(--accent-bright)] transition-colors sm:text-2xl">
                    {project.title}
                  </h2>

                  {project.khmerTitle && (
                    <p className="khmer-text mt-1 text-xs text-[var(--fg-faint)]">
                      {project.khmerTitle}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tracks.map((track) => (
                      <span
                        key={track}
                        className="studio-pill rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[var(--fg-muted)]"
                      >
                        {track}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--accent-bright)]">
                    Read Case
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <CaseStudyModal
        project={selected}
        gallery={selectedGallery}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
