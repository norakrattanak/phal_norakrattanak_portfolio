import type { Metadata } from "next";
import { ALL_MEDIA, GALLERY_MEDIA, type MediaAsset } from "@/data/gallery";
import { EditorialLandingV2 } from "@/components/EditorialLandingV2";

export const metadata: Metadata = {
  title: "Editorial Landing (Option B)",
  description:
    "Single-page deck-inspired portfolio of Phal Norakrattanak (ផល នរៈរតនៈ) — Senior Marketing Officer, Campaign Strategist, and Multimedia Producer.",
  alternates: { canonical: "/" },
};

export default function EditorialV2Page() {
  const mediaById: Record<string, MediaAsset> = Object.fromEntries(
    ALL_MEDIA.map((m) => [m.id, m])
  );

  return (
    <EditorialLandingV2 mediaById={mediaById} galleryItems={GALLERY_MEDIA} />
  );
}
