import { ALL_MEDIA, GALLERY_MEDIA, type MediaAsset } from "@/data/gallery";
import { EditorialLandingV2 } from "@/components/EditorialLandingV2";

export default function HomePage() {
  const mediaById: Record<string, MediaAsset> = Object.fromEntries(
    ALL_MEDIA.map((m) => [m.id, m])
  );

  return (
    <EditorialLandingV2 mediaById={mediaById} galleryItems={GALLERY_MEDIA} />
  );
}
