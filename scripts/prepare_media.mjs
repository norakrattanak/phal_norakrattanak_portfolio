import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const manifestPath = path.join(__dirname, 'curated_manifest.json');
const fullDir = path.join(projectRoot, 'public', 'media', 'full');
const thumbDir = path.join(projectRoot, 'public', 'media', 'thumbs');
const generatedDataPath = path.join(projectRoot, 'src', 'data', 'media.generated.json');

const verifyOnly = process.argv.includes('--verify');

/**
 * Unified editorial retouching pipeline so mixed sources (DJI, Sony A1, FB exports)
 * share cohesive tonal contrast, clean blacks, refined saturation, and crisp detail.
 */
function buildRetouchedPipeline(sourcePath, maxSize, preserveAlpha) {
  let pipe = sharp(sourcePath)
    .rotate()
    .resize({ width: maxSize, height: maxSize, fit: 'inside', withoutEnlargement: true });

  if (preserveAlpha) {
    // Keep clean transparent alpha channel for hero studio cutout; refine contrast & crispness
    pipe = pipe
      .linear(1.05, -4)
      .sharpen({ sigma: 0.85, m1: 0.7, m2: 1.4 });
  } else {
    // Cohesive editorial studio grade:
    // 1. Subtle tonal normalization (fixes hazy/flat frames without harsh clipping)
    // 2. Refined contrast curve + slightly disciplined saturation so cobalt UI accents harmonize
    // 3. Crisp micro-detail sharpening
    pipe = pipe
      .normalise({ lower: 1, upper: 99 })
      .linear(1.04, -5)
      .modulate({ brightness: 1.01, saturation: 0.92 })
      .sharpen({ sigma: 0.9, m1: 0.75, m2: 1.5 });
  }

  return pipe;
}

async function run() {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));

  if (verifyOnly) {
    let missing = 0;
    for (const item of manifest) {
      const fullPath = path.join(fullDir, `${item.id}.webp`);
      const thumbPath = path.join(thumbDir, `${item.id}.webp`);
      if (!fs.existsSync(fullPath) || !fs.existsSync(thumbPath)) {
        console.error(`MISSING output for ${item.id}`);
        missing++;
      }
    }
    if (!fs.existsSync(generatedDataPath)) {
      console.error('MISSING src/data/media.generated.json');
      process.exit(1);
    }
    console.log(`Verified ${manifest.length} retouched media items: ${missing} missing.`);
    if (missing > 0) process.exit(1);
    return;
  }

  fs.mkdirSync(fullDir, { recursive: true });
  fs.mkdirSync(thumbDir, { recursive: true });
  fs.mkdirSync(path.dirname(generatedDataPath), { recursive: true });

  const generated = [];
  let totalFullBytes = 0;
  let totalThumbBytes = 0;

  for (const item of manifest) {
    if (!fs.existsSync(item.source)) {
      throw new Error(`Source image not found for ${item.id}: ${item.source}`);
    }

    const fullPath = path.join(fullDir, `${item.id}.webp`);
    const thumbPath = path.join(thumbDir, `${item.id}.webp`);
    const preserveAlpha = Boolean(item.preserveAlpha);

    const webpFullOpts = preserveAlpha
      ? { quality: 90, alphaQuality: 100, effort: 5 }
      : { quality: 83, effort: 5 };
    const webpThumbOpts = preserveAlpha
      ? { quality: 86, alphaQuality: 100, effort: 5 }
      : { quality: 79, effort: 5 };

    const fullInfo = await buildRetouchedPipeline(item.source, 1600, preserveAlpha)
      .webp(webpFullOpts)
      .toFile(fullPath);

    const thumbInfo = await buildRetouchedPipeline(item.source, 760, preserveAlpha)
      .webp(webpThumbOpts)
      .toFile(thumbPath);

    totalFullBytes += fullInfo.size;
    totalThumbBytes += thumbInfo.size;

    generated.push({
      id: item.id,
      title: item.title,
      location: item.location,
      year: item.year,
      category: item.category,
      featured: Boolean(item.featured),
      excludeFromGallery: Boolean(item.excludeFromGallery),
      caption: item.caption,
      full: `/media/full/${item.id}.webp`,
      thumb: `/media/thumbs/${item.id}.webp`,
      width: fullInfo.width,
      height: fullInfo.height,
    });

    console.log(
      `[RETOUCHED] ${item.id.padEnd(32)} ${fullInfo.width}x${fullInfo.height}  full=${Math.round(fullInfo.size / 1024)}KB  thumb=${Math.round(thumbInfo.size / 1024)}KB`
    );
  }

  fs.writeFileSync(generatedDataPath, JSON.stringify(generated, null, 2) + '\n', 'utf-8');
  console.log(
    `\nPrepared ${generated.length} retouched images. Total full: ${(totalFullBytes / (1024 * 1024)).toFixed(2)} MB, thumbs: ${(totalThumbBytes / (1024 * 1024)).toFixed(2)} MB.`
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
