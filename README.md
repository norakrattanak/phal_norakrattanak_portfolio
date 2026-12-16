# Phal Norakrattanak (ផល នរៈរតនៈ) — Portfolio

Minimal, dark-first (with Light Mode toggle) editorial portfolio for **Phal Norakrattanak** — Senior Marketing Officer & Campaign Strategist at Borey Mekong Land, Founder of [Visit Kratié](https://visitkratie.info), Event Organizer, and Multimedia & Drone Producer.

Built with **Next.js (App Router, Static Export)**, **TypeScript**, and **Tailwind CSS** in a **Midnight Charcoal & Electric Cobalt** brand palette.

## Highlights
- **1-Page Editorial Flow (`/`):** Stacked two-tone hero with studio portrait, 5 Hats action strip, Direct/Indirect/Side-Project brand wall, verified organic social metrics, alternating project spreads with Case Study modals, 16 embedded Google Drive films & vertical reels, expandable 32-photo retouched gallery + fullscreen Lightbox, 6 global certifications, Ministerial Recognition spotlight, and direct contact footer.
- **Self-Contained Retouched Media:** All portfolio images are pre-processed into optimized `.webp` files in `public/media/` via `scripts/prepare_media.mjs`.
- **SEO Ready:** Bilingual metadata, OpenGraph/Twitter card tags, and JSON-LD `Person` Schema.

## Local Development
```bash
npm install
npm run dev
```

## Static Production Build
```bash
npm run lint
npm run build
```
Static files export to `./out/` — ready for free hosting on **Vercel**, **Cloudflare Pages**, or **GitHub Pages** (build command: `npm run build`, output directory: `out`).

## Updating Content & Photos
- **Copy, Projects, Videos & CV:** Edit files in `src/data/` (`profile.ts`, `brands.ts`, `projects.ts`, `videos.ts`, `experience.ts`).
- **Swap Photos:** Update `scripts/curated_manifest.json` and run `npm run prepare-media`.
