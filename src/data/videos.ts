export type VideoFormat = "film" | "reel";

export interface DriveVideo {
  id: string;
  fileId: string;
  title: string;
  client: string;
  category: string;
  format: VideoFormat;
  fallbackThumbId: string;
  preferFallbackThumb?: boolean;
}

export const DRIVE_VIDEO_FOLDER_URL =
  "https://drive.google.com/drive/folders/18RgTrBDEVXCVpwtIjRQx6hrVfCZ3UydB";

export const DRIVE_VIDEOS: DriveVideo[] = [
  // 16:9 Commercials, Campaigns & Documentaries
  {
    id: "mekong-land-kny",
    fileId: "1-GeN0AqF8vY_Zg0hfSL0MxJ-A69GvZk2",
    title: "Mekong Land — Khmer New Year Campaign",
    client: "Borey Mekong Land",
    category: "Real Estate · Campaign",
    format: "film",
    fallbackThumbId: "mekong-land-twilight",
  },
  {
    id: "clubhouse-ai-render",
    fileId: "1tLvflwl1ztr56ROG2rL1QuiGV20EiC2h",
    title: "Clubhouse — AI + 3D Render Showcase",
    client: "Borey Mekong Land",
    category: "AI Production · Real Estate",
    format: "film",
    fallbackThumbId: "drive-cdde-vr",
  },
  {
    id: "sangkran-magic",
    fileId: "1dTpBM4LCcUxARuyxKPc7ycZdWYHdL9VS",
    title: "Sangkran Magic Campaign Film",
    client: "KiloTRAVEL",
    category: "Tourism · Cultural Film",
    format: "film",
    fallbackThumbId: "drive-angkor-sangkran-14",
  },
  {
    id: "nokor-sangkran-parade",
    fileId: "1n--G0W73NirfPRE6W1ntsrdpus9EX7Y2",
    title: "Nokor Sangkran Parade Coverage",
    client: "National Cultural Event",
    category: "Events · Aerial & Live",
    format: "film",
    fallbackThumbId: "drive-celebrating-20",
  },
  {
    id: "jak-kompey-cine",
    fileId: "1FS4jFgwtZWGbRsfbHDZtbVSYFYBfN7BA",
    title: "Jak Kompey — Cinematic Short",
    client: "Visit Kratié",
    category: "Tourism · Documentary",
    format: "film",
    fallbackThumbId: "kratie-stupa-topdown",
  },
  {
    id: "koh-phdav",
    fileId: "1B5nwNT1cY6Z8LGpTW8-4zRVNrbAHRMoy",
    title: "Koh Phdav Ecotourism Story",
    client: "Visit Kratié",
    category: "Ecotourism · Aerial",
    format: "film",
    fallbackThumbId: "drive-kratie-aerial",
  },
  {
    id: "the-room-open-house",
    fileId: "180onP6cXXumpG4Sf7x8BXjmceZd2nH6t",
    title: "The Room Architecture & Design — Open House",
    client: "The Room Architecture",
    category: "Architecture · Event Recap",
    format: "film",
    fallbackThumbId: "drive-morodok-stadium",
    preferFallbackThumb: true,
  },
  {
    id: "hiko-teppanyaki",
    fileId: "13zodnmKrwaF1oy3OvBOkjjTvc_PXz4J7",
    title: "Hiko Teppanyaki — Commercial Film",
    client: "Hiko Teppanyaki",
    category: "Hospitality · Commercial",
    format: "film",
    fallbackThumbId: "drive-night-remember",
  },
  {
    id: "concert-eu",
    fileId: "1qEgrSZOnMY6RNZpmdsJX7nOzCFHnmP7p",
    title: "EU Fair — Live Concert Highlight",
    client: "European Union Fair",
    category: "Live Concert · Event",
    format: "film",
    fallbackThumbId: "drive-truefest-5",
  },
  {
    id: "interview-angkor-sangkranta",
    fileId: "1HtPAfGO_OW7DezNm8k1nMZChQaC1V9C_",
    title: "Angkor Sangkranta — Cultural Interview",
    client: "KiloTRAVEL · Siem Reap",
    category: "Editorial · Interview",
    format: "film",
    fallbackThumbId: "drive-smile-7",
  },
  {
    id: "wifi-garden",
    fileId: "1pdO5ndwO3xxPsrNJcMpvSHixyTiqy17L",
    title: "Wifi Garden — Commercial Film",
    client: "Wifi Garden",
    category: "Brand Commercial · Campaign",
    format: "film",
    fallbackThumbId: "drive-phnom-penh",
  },

  // 9:16 Vertical Social Reels
  // Temporarily hidden:
  // - tiktok-ml-newyear (Mekong Land — New Year Vertical Reel)
  // - tiktok-ml-dreamhome (Mekong Land — Dream Home Reel)
  // - tiktok-ml-bacii (Mekong Land — Bac II Campaign Reel)
  // - tiktok-ml-promo (Mekong Land — Brand Promo Reel)
  {
    id: "tube-koh-norea",
    fileId: "1zYYRXAN_2umgqSwu66Q9PCvb6E8bKxSt",
    title: "Tube Coffee — Koh Norea Feature",
    client: "Tube Coffee",
    category: "F&B · Brand Commercial",
    format: "reel",
    fallbackThumbId: "drive-phnom-penh",
  },
  {
    id: "tube-maline",
    fileId: "1XyeadcATWd1_lTrclIOcQTTpeixhfxHq",
    title: "Tube Coffee — Maline",
    client: "Tube Coffee",
    category: "Short-Form · F&B Commercial",
    format: "reel",
    fallbackThumbId: "drive-phnom-penh",
  },
  {
    id: "tube-avocado-launch",
    fileId: "1AIBfFsk9zsdmjKwSLG6ajhXnjzLKL1iC",
    title: "Tube Coffee — Avocado Launch Reel",
    client: "Tube Coffee",
    category: "Short-Form · Product Launch",
    format: "reel",
    fallbackThumbId: "drive-song-saa",
  },
];

export function getDrivePreviewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/preview`;
}

export function getDriveViewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/view?usp=sharing`;
}

export function getDriveThumbnailUrl(fileId: string): string {
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w900`;
}
