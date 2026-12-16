"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import type { GalleryCategory, MediaAsset } from "@/data/gallery";
import { GALLERY_CATEGORIES } from "@/data/gallery";

interface GalleryExplorerProps {
  items: MediaAsset[];
}

export function GalleryExplorer({ items }: GalleryExplorerProps) {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (category === "All") return items;
    return items.filter((item) => item.category === category);
  }, [category, items]);

  const activeItem =
    lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx - 1 + filtered.length) % filtered.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, filtered.length]);

  return (
    <>
      {/* Category Filter Pills */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = category === cat;
            const count =
              cat === "All"
                ? items.length
                : items.filter((i) => i.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                  active
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                }`}
              >
                {cat}{" "}
                <span className={active ? "text-white/75" : "text-[var(--fg-faint)]"}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Natural-Ratio Masonry Grid */}
      <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
        {filtered.map((photo, index) => (
          <figure
            key={photo.id}
            onClick={() => setLightboxIndex(index)}
            className="group relative break-inside-avoid overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] transition-colors hover:border-[var(--accent-border)] cursor-zoom-in"
          >
            <img
              src={photo.thumb}
              alt={photo.title}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <figcaption className="pointer-events-none flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/35 to-transparent p-5 opacity-100 transition-opacity sm:absolute sm:inset-0 sm:opacity-0 sm:group-hover:opacity-100">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#93C5FD]">
                {photo.category} · {photo.year}
              </span>
              <span className="mt-1 text-sm font-bold text-white">
                {photo.title}
              </span>
              <span className="mt-1 inline-flex items-center gap-1 text-xs text-white/75">
                <MapPin className="h-3 w-3" />
                {photo.location}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="flex w-full max-w-5xl items-center justify-between pb-4 text-xs text-white/70">
            <span className="font-mono uppercase tracking-[0.18em]">
              {activeItem.category} · {lightboxIndex + 1} / {filtered.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="relative flex max-h-[76vh] w-full max-w-5xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + filtered.length) % filtered.length
                )
              }
              aria-label="Previous photo"
              className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/85 cursor-pointer sm:left-4"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <img
              src={activeItem.full}
              alt={activeItem.title}
              className="max-h-[76vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % filtered.length)
              }
              aria-label="Next photo"
              className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/85 cursor-pointer sm:right-4"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          <div
            className="mt-4 w-full max-w-3xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-white sm:text-lg">
              {activeItem.title}
            </h3>
            <p className="mt-1 text-xs text-white/75 sm:text-sm">
              {activeItem.caption}
            </p>
            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-[#93C5FD]">
              {activeItem.location} · {activeItem.year}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
