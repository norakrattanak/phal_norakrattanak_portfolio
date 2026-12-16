"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Film, Play, Smartphone, X } from "lucide-react";
import {
  DRIVE_VIDEO_FOLDER_URL,
  DRIVE_VIDEOS,
  getDrivePreviewUrl,
  getDriveThumbnailUrl,
  getDriveViewUrl,
  type DriveVideo,
} from "@/data/videos";
import type { MediaAsset } from "@/data/gallery";

type VideoTab = "all" | "film" | "reel";

interface VideoShowcaseProps {
  mediaById: Record<string, MediaAsset>;
}

function VideoThumb({
  video,
  fallback,
}: {
  video: DriveVideo;
  fallback?: MediaAsset;
}) {
  const initialSrc =
    video.preferFallbackThumb && fallback
      ? fallback.thumb
      : getDriveThumbnailUrl(video.fileId);
  const [src, setSrc] = useState(initialSrc);
  const [usedFallback, setUsedFallback] = useState(false);

  return (
    <img
      src={src}
      alt={video.title}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        if (!usedFallback && fallback) {
          setUsedFallback(true);
          setSrc(fallback.thumb);
        }
      }}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
    />
  );
}

export function VideoShowcase({ mediaById }: VideoShowcaseProps) {
  const [tab, setTab] = useState<VideoTab>("all");
  const [showAllFilms, setShowAllFilms] = useState(false);
  const [activeVideo, setActiveVideo] = useState<DriveVideo | null>(null);

  const films = useMemo(
    () => DRIVE_VIDEOS.filter((v) => v.format === "film"),
    []
  );
  const reels = useMemo(
    () => DRIVE_VIDEOS.filter((v) => v.format === "reel"),
    []
  );

  const visibleFilms = showAllFilms || tab === "film" ? films : films.slice(0, 6);

  useEffect(() => {
    if (!activeVideo) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeVideo]);

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--fg-faint)]">
            Motion &amp; Direction · {DRIVE_VIDEOS.length} Drive Productions
          </p>
          <h2 className="display-lg mt-2 text-3xl uppercase sm:text-5xl">
            Films &amp; <span className="text-[var(--accent)]">Social Reels</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "all", label: "All", count: DRIVE_VIDEOS.length },
              { id: "film", label: "Brand Films", count: films.length },
              { id: "reel", label: "Vertical Reels", count: reels.length },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {item.label}{" "}
                <span className={active ? "text-white/75" : "text-[var(--fg-faint)]"}>
                  {item.count}
                </span>
              </button>
            );
          })}
          <a
            href={DRIVE_VIDEO_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-bright)] transition-colors hover:border-[var(--accent)]"
          >
            Drive Folder
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* 16:9 Brand Films & Campaigns */}
      {(tab === "all" || tab === "film") && (
        <div className="space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent-bright)]">
            <Film className="h-3.5 w-3.5" />
            <span>Commercials, Campaigns &amp; Documentaries (16:9)</span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleFilms.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideo(video)}
                className="group text-left overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--bg-elevated)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-border)] cursor-pointer"
              >
                <div className="relative aspect-[16/9.5] w-full overflow-hidden bg-black/50">
                  <VideoThumb
                    video={video}
                    fallback={mediaById[video.fallbackThumbId]}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--accent)]/92 text-white shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#93C5FD] backdrop-blur-sm">
                    {video.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-[var(--fg)] group-hover:text-[var(--accent-bright)] transition-colors">
                    {video.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--fg-muted)]">
                    {video.client}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {tab === "all" && films.length > 6 && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setShowAllFilms((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-bright)] cursor-pointer"
              >
                {showAllFilms ? "Show Fewer Films" : `Show All ${films.length} Brand Films`}
              </button>
            </div>
          )}
        </div>
      )}

      {/* 9:16 Vertical Social Reels */}
      {(tab === "all" || tab === "reel") && (
        <div className={tab === "all" ? "mt-12 space-y-5" : "space-y-5"}>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent-bright)]">
            <Smartphone className="h-3.5 w-3.5" />
            <span>Vertical Social Reels &amp; TikTok (9:16)</span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {reels.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideo(video)}
                className="group relative aspect-[9/15] overflow-hidden rounded-[24px] border border-[var(--border)] bg-black/60 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--accent-border)] cursor-pointer"
              >
                <VideoThumb
                  video={video}
                  fallback={mediaById[video.fallbackThumbId]}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/20 to-transparent" />
                <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--accent)]/90 text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-3.5">
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-[#93C5FD]">
                    {video.client}
                  </span>
                  <span className="mt-0.5 block text-xs font-bold leading-snug text-white">
                    {video.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Theater Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className={`relative w-full overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl ${
              activeVideo.format === "reel" ? "max-w-md" : "max-w-4xl"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-3.5">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-bright)]">
                  {activeVideo.client} · {activeVideo.category}
                </p>
                <h3 className="truncate text-sm font-bold text-[var(--fg)] sm:text-base">
                  {activeVideo.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={getDriveViewUrl(activeVideo.fileId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--fg)] hover:border-[var(--accent)]"
                >
                  Open
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video player"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              className={`w-full bg-black ${
                activeVideo.format === "reel" ? "aspect-[9/15]" : "aspect-video"
              }`}
            >
              <iframe
                src={getDrivePreviewUrl(activeVideo.fileId)}
                title={activeVideo.title}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
