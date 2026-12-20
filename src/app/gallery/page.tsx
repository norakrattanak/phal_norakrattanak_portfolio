import type { Metadata } from "next";
import { GALLERY_MEDIA } from "@/data/gallery";
import { GalleryExplorer } from "@/components/GalleryExplorer";

export const metadata: Metadata = {
  title: "Photography & Aerial Gallery",
  description:
    "Curated aerial drone photography, national cultural festivals, Cambodian heritage, and sports frames by Phal Norakrattanak.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-8 sm:px-8 sm:pt-20">
      <div className="mb-12 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-bright)]">
          Visual Archive · {GALLERY_MEDIA.length} Curated Frames
        </p>
        <h1 className="display-xl mt-3 text-4xl uppercase sm:text-6xl">
          Photo &amp; <span className="text-[var(--accent)]">Aerial</span> Work
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--fg-muted)]">
          Hands-on visual craft is the foundation of my marketing execution. Browse
          selected aerial frames from OneProvince OneFly, national festivals, heritage
          landmarks, and stadium sidelines—click any frame for fullscreen view.
        </p>
      </div>

      <GalleryExplorer items={GALLERY_MEDIA} />
    </div>
  );
}
