"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { CaseStudy } from "@/data/projects";
import type { MediaAsset } from "@/data/gallery";

interface CaseStudyModalProps {
  project: CaseStudy | null;
  gallery: MediaAsset[];
  onClose: () => void;
}

export function CaseStudyModal({
  project,
  gallery,
  onClose,
}: CaseStudyModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && gallery.length > 1) {
        setActiveIndex((i) => (i + 1) % gallery.length);
      }
      if (e.key === "ArrowLeft" && gallery.length > 1) {
        setActiveIndex((i) => (i - 1 + gallery.length) % gallery.length);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, gallery.length, onClose]);

  if (!project) return null;

  const activePhoto = gallery[activeIndex] || gallery[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--bg-elevated)]/95 px-6 py-4 backdrop-blur-md">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-bright)]">
              {project.partner} · {project.date}
            </p>
            <h3 className="truncate text-base font-bold text-[var(--fg)] sm:text-lg">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg)] transition-colors hover:border-[var(--accent-border)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Visual Carousel */}
        {activePhoto && (
          <div className="relative bg-black/40">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={activePhoto.full}
                alt={activePhoto.title}
                className="h-full w-full object-cover"
              />
            </div>
            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((i) => (i - 1 + gallery.length) % gallery.length)
                  }
                  aria-label="Previous project photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition hover:bg-black/85 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((i) => (i + 1) % gallery.length)}
                  aria-label="Next project photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition hover:bg-black/85 cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]/70 px-6 py-3 text-xs text-[var(--fg-muted)]">
              <span className="truncate">
                {activePhoto.title} — {activePhoto.location}
              </span>
              <span className="shrink-0 font-mono">
                {activeIndex + 1} / {gallery.length}
              </span>
            </div>
          </div>
        )}

        {/* Thumbnail Strip */}
        {gallery.length > 1 && (
          <div className="flex gap-2 overflow-x-auto border-b border-[var(--border)] px-6 py-3">
            {gallery.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition cursor-pointer ${
                  idx === activeIndex
                    ? "border-[var(--accent)] opacity-100"
                    : "border-transparent opacity-60 hover:opacity-90"
                }`}
              >
                <img
                  src={img.thumb}
                  alt={img.title}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* Content Body */}
        <div className="space-y-8 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              {project.khmerTitle && (
                <p className="khmer-text text-sm text-[var(--fg-muted)]">
                  {project.khmerTitle}
                </p>
              )}
              <p className="mt-1 text-sm font-medium text-[var(--fg-muted)]">
                Role: <span className="text-[var(--fg)]">{project.role}</span>
              </p>
            </div>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
              >
                {project.liveLabel || "Visit Live Project"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/65 p-4"
              >
                <div className="font-mono text-xl font-bold text-[var(--accent-bright)] sm:text-2xl">
                  {m.value}
                </div>
                <div className="mt-1 text-xs text-[var(--fg-muted)]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Narrative Grid */}
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-bright)]">
                01 · Challenge
              </h4>
              <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-bright)]">
                02 · Execution
              </h4>
              <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                {project.execution}
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-bright)]">
                03 · Impact
              </h4>
              <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                {project.impact}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
