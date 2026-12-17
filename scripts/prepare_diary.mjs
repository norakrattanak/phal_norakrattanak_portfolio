/**
 * Builds the Diary / Milestones page data.
 * Reads scripts/diary_manifest.json (entries with absolute source photo paths
 * from the Facebook export), converts photos to web-optimised WebP, and writes
 * src/data/diary.generated.json with public URLs.
 *
 *   node scripts/prepare_diary.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const manifestPath = path.join(__dirname, "diary_manifest.json");
const outDir = path.join(projectRoot, "public", "media", "diary");
const generatedPath = path.join(projectRoot, "src", "data", "diary.generated.json");

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
fs.mkdirSync(path.join(outDir, "full"), { recursive: true });
fs.mkdirSync(path.join(outDir, "thumbs"), { recursive: true });

const out = [];
for (const entry of manifest) {
  const photos = [];
  for (const [i, src] of (entry.photos || []).entries()) {
    if (!fs.existsSync(src)) {
      console.warn(`skip missing photo for ${entry.id}: ${src}`);
      continue;
    }
    const name = `${entry.id}-${i + 1}.webp`;
    const fullPath = path.join(outDir, "full", name);
    const thumbPath = path.join(outDir, "thumbs", name);
    try {
      const meta = await sharp(src)
        .rotate()
        .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(fullPath);
      await sharp(src)
        .rotate()
        .resize({ width: 720, height: 720, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 72 })
        .toFile(thumbPath);
      photos.push({
        full: `/media/diary/full/${name}`,
        thumb: `/media/diary/thumbs/${name}`,
        width: meta.width,
        height: meta.height,
      });
    } catch (err) {
      console.warn(`failed ${src}: ${err.message}`);
    }
  }
  const { photos: _ignored, ...rest } = entry;
  out.push({ ...rest, photos });
}

out.sort((a, b) => b.date.localeCompare(a.date));
fs.writeFileSync(generatedPath, JSON.stringify(out, null, 2));
console.log(`Diary: ${out.length} entries, ${out.reduce((n, e) => n + e.photos.length, 0)} photos.`);
