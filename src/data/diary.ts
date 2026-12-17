import diaryData from "./diary.generated.json";

export type DiaryCategory =
  | "Award"
  | "Career"
  | "Event"
  | "Production"
  | "Education"
  | "Volunteer"
  | "Travel"
  | "Founder";

export interface DiaryPhoto {
  full: string;
  thumb: string;
  width: number;
  height: number;
}

export interface DiaryEntry {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  titleKm?: string;
  category: DiaryCategory;
  location?: string;
  summary: string;
  photos: DiaryPhoto[];
}

/** Newest first. */
export const DIARY_ENTRIES: DiaryEntry[] = diaryData as DiaryEntry[];

export function groupDiaryByYear(entries: DiaryEntry[]) {
  const map = new Map<string, DiaryEntry[]>();
  for (const e of entries) {
    const y = e.date.slice(0, 4);
    if (!map.has(y)) map.set(y, []);
    map.get(y)!.push(e);
  }
  return [...map.entries()];
}
