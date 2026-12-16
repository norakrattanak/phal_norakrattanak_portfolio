import mediaData from "./media.generated.json";

export type GalleryCategory =
  | "All"
  | "Aerial & Drone"
  | "Concerts & Events"
  | "Heritage & Culture"
  | "Sports & Football"
  | "Commercial & Lifestyle";

export interface MediaAsset {
  id: string;
  title: string;
  location: string;
  year: string;
  category: Exclude<GalleryCategory, "All"> | "Behind the Scenes";
  featured: boolean;
  excludeFromGallery?: boolean;
  caption: string;
  full: string;
  thumb: string;
  width: number;
  height: number;
}

export const ALL_MEDIA: MediaAsset[] = mediaData as MediaAsset[];
export const GALLERY_MEDIA: MediaAsset[] = ALL_MEDIA.filter(
  (item) => !item.excludeFromGallery
);

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Aerial & Drone",
  "Concerts & Events",
  "Heritage & Culture",
  "Sports & Football",
  "Commercial & Lifestyle",
];

const MEDIA_MAP = new Map<string, MediaAsset>(
  ALL_MEDIA.map((item) => [item.id, item])
);

export function getMediaById(id: string): MediaAsset {
  const found = MEDIA_MAP.get(id);
  if (!found) {
    throw new Error(`Unknown media id: ${id}`);
  }
  return found;
}
