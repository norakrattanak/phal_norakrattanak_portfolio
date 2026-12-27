"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookHeart,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  LayoutGrid,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { BRAND_GROUPS } from "@/data/brands";
import { CASE_STUDIES, type CaseStudy } from "@/data/projects";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE_ROLES,
  MINISTERIAL_RECOGNITION,
  TOOL_GROUPS,
} from "@/data/experience";
import type { GalleryCategory, MediaAsset } from "@/data/gallery";
import { ThemeToggle } from "./ThemeToggle";
import { CopyEmailButton } from "./CopyEmailButton";
import { CaseStudyModal } from "./CaseStudyModal";
import { VideoShowcase } from "./VideoShowcase";
import { ToolIcon } from "./ToolIcon";
import { BrandLogo } from "./BrandLogo";

interface EditorialLandingV2Props {
  mediaById: Record<string, MediaAsset>;
  galleryItems: MediaAsset[];
}

const V2_NAV = [
  { href: "#about", label: "About" },
  { href: "#companies", label: "Companies" },
  { href: "#projects", label: "Projects" },
  { href: "#videos", label: "Videos" },
  { href: "#gallery", label: "Gallery" },
  { href: "#learning", label: "Credentials" },
  { href: "#contact", label: "Contact" },
];

const V2_GALLERY_TABS: GalleryCategory[] = [
  "All",
  "Aerial & Drone",
  "Concerts & Events",
  "Heritage & Culture",
  "Sports & Football",
  "Commercial & Lifestyle",
];

export function EditorialLandingV2({
  mediaById,
  galleryItems,
}: EditorialLandingV2Props) {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [galleryTab, setGalleryTab] = useState<GalleryCategory>("All");
  const [showAllGallery, setShowAllGallery] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const heroCutout = mediaById["hero-cutout-nak"];
  const directBrands = BRAND_GROUPS.find((g) => g.id === "direct")!;
  const indirectBrands = BRAND_GROUPS.find((g) => g.id === "indirect")!;
  const sideBrands = BRAND_GROUPS.find((g) => g.id === "side-projects")!;

  const riverCase = CASE_STUDIES.find((c) => c.slug === "visit-kratie-river-festival")!;
  const bunPhumCase = CASE_STUDIES.find((c) => c.slug === "bun-phum-mekong-land")!;
  const seaGamesCase = CASE_STUDIES.find((c) => c.slug === "sea-games-2023-aba-bank")!;
  const concertCase = CASE_STUDIES.find(
    (c) => c.slug === "cambodia-bonding-concert-festivals"
  )!;
  const svayRiengCupCase = CASE_STUDIES.find(
    (c) => c.slug === "svay-rieng-cup-final"
  )!;
  const kiloCase = CASE_STUDIES.find((c) => c.slug === "kilotravel-tourism-campaigns")!;
  const droneCase = CASE_STUDIES.find(
    (c) => c.slug === "oneprovince-onefly-sports-media"
  )!;

  const selectedCaseGallery = useMemo(() => {
    if (!selectedCase) return [];
    return selectedCase.galleryIds
      .map((id) => mediaById[id])
      .filter((x): x is MediaAsset => Boolean(x));
  }, [selectedCase, mediaById]);

  const allInTab = useMemo(() => {
    if (galleryTab === "All") return galleryItems;
    return galleryItems.filter((g) => g.category === galleryTab);
  }, [galleryItems, galleryTab]);

  const filteredGallery = useMemo(() => {
    if (galleryTab !== "All" || showAllGallery) return allInTab;
    return allInTab.slice(0, 12);
  }, [allInTab, galleryTab, showAllGallery]);

  const activeLightbox =
    lightboxIdx !== null ? filteredGallery[lightboxIdx] ?? null : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % filteredGallery.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + filteredGallery.length) % filteredGallery.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, filteredGallery.length]);

  return (
    <div className="min-h-screen">
      {/* Minimal 1-Page Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/88 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="inline-flex items-baseline gap-2">
            <span className="text-sm font-extrabold tracking-[-0.02em] text-[var(--fg)]">
              Phal Norakrattanak
            </span>
            <span className="hidden text-xs font-medium text-[var(--fg-faint)] sm:inline">
              Marketer
            </span>
          </a>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Landing sections">
            {V2_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--fg-muted)] transition-colors hover:text-[var(--accent-bright)]"
              >
                {item.label}
              </a>
            ))}
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              aria-label="Toggle section menu"
              aria-expanded={mobileMenu}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)]"
            >
              {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="border-t border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-4 md:hidden">
            <div className="flex flex-col gap-1">
              {V2_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenu(false)}
                  className="rounded-xl px-4 py-2 text-sm font-semibold text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <div id="top" className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* ============================================================
            SLIDE 1 + 2 — EDITORIAL POSTER HERO WITH PHAL FRONT & CENTER
           ============================================================ */}
        <section className="relative pt-10 pb-20 sm:pt-16 sm:pb-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left: Deck-Signature Stacked Typography + Tilted PORTFOLIO Sticker */}
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wide text-[var(--fg-muted)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span>Marketing Professional</span>
                <span className="hidden text-[var(--fg-faint)] sm:inline">·</span>
                <span className="khmer-text hidden text-[var(--fg-faint)] sm:inline">
                  {PROFILE.khmerName}
                </span>
              </div>

              {/* Deck Slide 1 Signature Stacked Display Lockup */}
              <div className="relative mt-6 select-none">
                <h1 className="display-xl text-[clamp(3.1rem,8.4vw,6.2rem)] uppercase leading-[0.86] tracking-[-0.055em]">
                  <span className="block text-[var(--fg)]">RATTANAK&apos;S</span>
                  <span className="block text-[var(--accent)]">MARKETING</span>
                </h1>

                {/* Tilted Sticker Pill echoing Slide 1 */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[24%] top-[44%] -translate-y-1/2 -rotate-3 inline-flex items-center rounded-xl border-[3px] border-[var(--bg)] bg-[var(--fg)] px-3.5 py-1 text-base font-black uppercase tracking-[-0.03em] text-[var(--bg)] shadow-xl sm:left-[28%] sm:px-5 sm:py-1.5 sm:text-2xl"
                >
                  PORT<span className="text-[var(--accent)]">FOLIO</span>
                </span>
              </div>

              {/* Deck Slide 2 About Copy */}
              <div className="mt-8 max-w-xl space-y-3 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                <p className="text-[var(--fg)] font-medium">
                  At 24, my journey from multimedia producer to strategic marketer has
                  been forged in fast-paced, high-challenge environments that demand
                  leadership, adaptability, and data-driven decisions.
                </p>
                <p>
                  Backed by digital marketing, management, and Generative AI credentials
                  from Google, Meta, IBM, UIUC, and Johns Hopkins, I work as a{" "}
                  <strong className="font-semibold text-[var(--fg)]">
                    Marketing Professional
                  </strong>{" "}
                  and founded{" "}
                  <a
                    href={PROFILE.contact.visitKratieUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--accent-bright)] underline decoration-[var(--accent-border)] underline-offset-4 hover:decoration-[var(--accent)]"
                  >
                    Visit Kratié
                  </a>
                  .
                </p>
              </div>

              {/* Clean Actions + Deck Signature Arrow */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Explore Projects
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--fg)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-bright)]"
                >
                  Let&apos;s Work Together
                  <ArrowRight className="h-4 w-4 text-[var(--accent)]" />
                </a>
              </div>
            </div>

            {/* Right: YOU in the Hero — Deck Slide 2 Geometric Cutout Framing */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[390px] pt-4">
                {/* Back Tall Rounded Arch (crisp cool studio backdrop so Nak.png linework stays razor-sharp in both Dark & Light mode) */}
                <div className="relative overflow-hidden rounded-t-[130px] rounded-b-[36px] border border-[var(--border-strong)] bg-[#E8ECF2] shadow-2xl">
                  {/* Electric Cobalt Lower Pill Block echoing Deck Slide 2 */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-4 bottom-4 h-[38%] rounded-[28px] bg-[var(--accent)]/90"
                  />

                  {/* Subtle top studio sheen */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-black/10"
                  />

                  {heroCutout && (
                    <img
                      src={heroCutout.full}
                      alt="Phal Norakrattanak — Marketing Professional & Multimedia Producer"
                      className="relative z-10 mx-auto block h-auto w-full object-contain pt-3"
                    />
                  )}
                </div>

                {/* Minimal Floating Identity Tag */}
                <div className="mt-4 flex items-center justify-between px-1 text-xs">
                  <div>
                    <span className="block font-bold uppercase tracking-wider text-[var(--fg)]">
                      Phal Norakrattanak
                    </span>
                    <span className="font-mono text-[11px] text-[var(--fg-faint)]">
                      Phnom Penh · 4.5M+ Campaign Views
                    </span>
                  </div>
                  <a
                    href="#about"
                    aria-label="Scroll to More About"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--accent-bright)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SLIDE 3 — MORE ABOUT PHAL NORAKRATTANAK! (THE 5 HATS)
           ============================================================ */}
        <section
          id="about"
          className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--fg-faint)]">
              01 · Multidisciplinary Range
            </p>
            <div className="sm:text-right">
              <p className="display-md text-xl uppercase text-[var(--accent)] sm:text-2xl">
                More About
              </p>
              <h2 className="display-lg text-3xl uppercase text-[var(--fg)] sm:text-5xl">
                Phal Norakrattanak!
              </h2>
            </div>
          </div>

          {/* 5 Pure Pill-Rounded Portrait Cards (Deck Slide 3) */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {PROFILE.fiveHats.map((hat) => {
              const photo = mediaById[hat.imageId];
              return (
                <div key={hat.role} className="group">
                  <div className="aspect-[3/4.2] w-full overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--bg-elevated)]">
                    {photo && (
                      <img
                        src={photo.thumb}
                        alt={hat.role}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    )}
                  </div>
                  <h3 className="mt-3 text-center text-sm font-bold text-[var(--fg)] sm:text-base">
                    {hat.role}
                  </h3>
                </div>
              );
            })}
          </div>

          <p className="mt-10 max-w-4xl text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
            I am a strong believer in continuous learning. Throughout my career, I have
            consistently acquired new skills to adapt to an ever-evolving market—progressing
            from camera operation to piloting drones during my multimedia days, and scaling
            from traditional marketing to digital strategy and AI integration.{" "}
            <span className="font-semibold text-[var(--fg)]">
              A jack of all trades is a master of none, but oftentimes better than a
              master of one.
            </span>
          </p>
        </section>

        {/* ============================================================
            SLIDE 4 — COMPANIES I'VE WORKED WITH (DASHED DIVIDER + COLLAGE)
           ============================================================ */}
        <section
          id="companies"
          className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-8">
              <h2 className="display-xl text-4xl uppercase sm:text-6xl">
                <span className="text-[var(--fg)]">Companies </span>
                <span className="text-[var(--accent)]">I&apos;ve</span>
                <br />
                <span className="text-[var(--accent)]">Worked With</span>
              </h2>

              {/* Deck Slide 4 Two-Column Split with Vertical Dashed Divider */}
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                {/* DIRECT */}
                <div>
                  <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-[var(--fg)]">
                    Direct
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                    Organizations and brands worked with directly throughout my
                    multimedia and marketing career.
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    {directBrands.items.map((b) => (
                      <div
                        key={b.name}
                        title={`${b.name} — ${b.sector}`}
                        className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-2.5 transition-colors hover:border-[var(--accent-border)]"
                      >
                        <BrandLogo name={b.name} />
                        <div className="min-w-0">
                          <span className="block truncate text-xs font-bold leading-snug text-[var(--fg)]">
                            {b.name}
                          </span>
                          <span className="mt-0.5 block truncate font-mono text-[10px] text-[var(--fg-faint)]">
                            {b.sector}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* INDIRECT + SIDE PROJECTS with Vertical Dashed Divider */}
                <div className="space-y-8 sm:border-l sm:border-dashed sm:border-[var(--accent-border)] sm:pl-8">
                  <div>
                    <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-[var(--fg)]">
                      Indirect / Agency
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                      Brands and public campaigns delivered through agency and partner
                      collaborations.
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      {indirectBrands.items.map((b) => (
                        <div
                          key={b.name}
                          title={`${b.name} — ${b.sector}`}
                          className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-2.5 transition-colors hover:border-[var(--accent-border)]"
                        >
                          <BrandLogo name={b.name} />
                          <div className="min-w-0">
                            <span className="block truncate text-xs font-bold leading-snug text-[var(--fg)]">
                              {b.name}
                            </span>
                            <span className="mt-0.5 block truncate font-mono text-[10px] text-[var(--fg-faint)]">
                              {b.sector}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-[var(--accent-bright)]">
                      Side Projects
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                      Youth-led platforms and collectives built alongside my career.
                    </p>
                    <div className="mt-4 space-y-2">
                      {sideBrands.items.map((b) =>
                        b.href ? (
                          <a
                            key={b.name}
                            href={b.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3 transition-colors hover:border-[var(--accent)]"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <BrandLogo name={b.name} />
                              <div className="min-w-0">
                                <span className="block truncate text-xs font-bold text-[var(--fg)]">
                                  {b.name}{" "}
                                  {b.khmer && (
                                    <span className="khmer-text font-normal text-[var(--fg-muted)]">
                                      · {b.khmer}
                                    </span>
                                  )}
                                </span>
                                <span className="font-mono text-[10px] text-[var(--accent-bright)]">
                                  {b.sector}
                                </span>
                              </div>
                            </div>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--accent-bright)]" />
                          </a>
                        ) : (
                          <div
                            key={b.name}
                            className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 transition-colors hover:border-[var(--accent-border)]"
                          >
                            <BrandLogo name={b.name} />
                            <div className="min-w-0">
                              <span className="block truncate text-xs font-bold text-[var(--fg)]">
                                {b.name}
                              </span>
                              <span className="font-mono text-[10px] text-[var(--fg-faint)]">
                                {b.sector}
                              </span>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Organic 4-Photo Rounded Collage matched to Partner Companies */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-4">
              <div className="space-y-3">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[26px] border border-[var(--border)]">
                  <img
                    src={mediaById["drive-pkr-jersey"].thumb}
                    alt="Preah Khan Reach Svay Rieng FC official kit launch shoot"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-3.5 pb-3 pt-8">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      PKR Svay Rieng FC
                    </span>
                  </div>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[26px] border border-[var(--border)]">
                  <img
                    src={mediaById["mekong-land-twilight"].thumb}
                    alt="Borey Mekong Land illuminated gateway at blue hour"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-3.5 pb-3 pt-8">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      Borey Mekong Land
                    </span>
                  </div>
                </div>
              </div>
              <div className="space-y-3 pt-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[26px] border border-[var(--border)]">
                  <img
                    src={mediaById["drive-bun-phumm"].thumb}
                    alt="Bon Phum cultural festival production"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-3.5 pb-3 pt-8">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      Bon Phum
                    </span>
                  </div>
                </div>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[26px] border border-[var(--border)]">
                  <img
                    src={mediaById["bts-camera-rig"].thumb}
                    alt="KiloTRAVEL on-set camera production"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-3.5 pb-3 pt-8">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      KiloTRAVEL
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SLIDE 5 — RESPONSIBILITIES I'VE HANDLED (3 VISUALS + 3 BLOCKS)
           ============================================================ */}
        <section className="border-t border-[var(--border)] py-16 sm:py-24">
          <h2 className="display-xl text-4xl uppercase sm:text-6xl">
            <span className="block text-[var(--fg)]">Responsibilities</span>
            <span className="block text-[var(--accent)]">I&apos;ve Handled</span>
          </h2>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left 3 Visual Columns (Photo · Real Analytics Card · Photo — Slide 5) */}
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              <div>
                <div className="aspect-[4/4.6] overflow-hidden rounded-[24px] border border-[var(--border)]">
                  <img
                    src={mediaById["media-production-collage"].thumb}
                    alt="End-to-End Media Production & Creative Direction"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2.5 text-xs font-semibold text-[var(--fg-muted)]">
                  End-to-End Media Production &amp; Creative Direction
                </p>
              </div>

              {/* Clean Studio Analytics Proof Card (Slide 5 middle visual) */}
              <div>
                <div className="studio-card flex aspect-[4/4.6] flex-col justify-between rounded-[24px] p-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-faint)]">
                      Views
                    </span>
                    <div className="mt-0.5 flex items-baseline gap-1.5">
                      <span className="font-mono text-2xl font-extrabold text-[var(--fg)]">
                        4.5M
                      </span>
                      <span className="font-mono text-[11px] font-bold text-[var(--accent-bright)]">
                        ↑ 6.7K%
                      </span>
                    </div>
                    <div className="mt-2 space-y-1 text-[11px] text-[var(--fg-muted)]">
                      <div className="flex justify-between">
                        <span>Non-followers</span>
                        <span className="font-mono font-semibold text-[var(--accent-bright)]">
                          98.6%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Viewers</span>
                        <span className="font-mono font-semibold text-[var(--fg)]">
                          1,226,520
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-[var(--border)] pt-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-faint)]">
                      Page Visits
                    </span>
                    <div className="mt-0.5 flex items-baseline gap-1.5">
                      <span className="font-mono text-xl font-extrabold text-[var(--fg)]">
                        46.9K
                      </span>
                      <span className="font-mono text-[11px] font-bold text-[var(--accent-bright)]">
                        ↑ 5.6K%
                      </span>
                    </div>
                  </div>
                </div>
                <p className="mt-2.5 text-xs font-semibold text-[var(--fg-muted)]">
                  Strategic Social Media &amp; Team Management
                </p>
              </div>

              <div>
                <div className="aspect-[4/4.6] overflow-hidden rounded-[24px] border border-[var(--border)]">
                  <img
                    src={mediaById["campaign-coordination-laptop"].thumb}
                    alt="Campaign Coordination & Digital Marketing Execution"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <p className="mt-2.5 text-xs font-semibold text-[var(--fg-muted)]">
                  Campaign Coordination &amp; Digital Marketing Execution
                </p>
              </div>
            </div>

            {/* Right 3 Borderless Editorial Blocks (Slide 5) */}
            <div className="space-y-7 lg:col-span-5">
              {PROFILE.capabilities.map((cap) => (
                <div key={cap.index}>
                  <h3 className="text-base font-extrabold text-[var(--fg)]">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {cap.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Software & AI Toolkit Strip */}
          <div className="mt-16 border-t border-[var(--border)] pt-12">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-bright)]">
                  Daily Stack · Software &amp; AI
                </p>
                <h3 className="display-lg mt-2 text-2xl uppercase sm:text-4xl">
                  Tools &amp; <span className="text-[var(--accent)]">AI Workflow</span>
                </h3>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[var(--fg-muted)] sm:text-right sm:text-sm">
                The creative software, AI models, and marketing platforms I use daily
                to ship campaigns fast.
              </p>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {TOOL_GROUPS.map((group) => {
                const Icon =
                  group.id === "ai"
                    ? Sparkles
                    : group.id === "creative"
                    ? Clapperboard
                    : LayoutGrid;
                return (
                  <div
                    key={group.id}
                    className="studio-card rounded-3xl p-5 sm:p-6"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h4 className="text-sm font-extrabold uppercase tracking-[0.08em] text-[var(--fg)]">
                        {group.title}
                      </h4>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--fg-faint)]">
                      {group.subtitle}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      {group.items.map((tool) => (
                        <div
                          key={tool.name}
                          title={`${tool.name} — ${tool.role}`}
                          className="flex items-center gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-2.5 transition-colors hover:border-[var(--accent-border)]"
                        >
                          <ToolIcon name={tool.name} size="md" />
                          <div className="min-w-0">
                            <span className="block truncate text-xs font-bold leading-tight text-[var(--fg)]">
                              {tool.name}
                            </span>
                            <span className="mt-0.5 block truncate font-mono text-[10px] text-[var(--fg-faint)]">
                              {tool.role}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            SLIDES 6, 7 & 8 — ALTERNATING EDITORIAL PROJECT SPREADS
           ============================================================ */}
        <section
          id="projects"
          className="scroll-mt-20 space-y-20 border-t border-[var(--border)] py-16 sm:space-y-28 sm:py-24"
        >
          {/* SPREAD 1 — SEA GAMES 2023 FT. ABA BANK (Main Portfolio Project: Text Left · Photos Right) */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-faint)]">
                May 2023 · Official Agency Partner
              </p>
              <h2 className="display-xl mt-3 text-4xl uppercase sm:text-6xl">
                <span className="block text-[var(--fg)]">Portfolio</span>
                <span className="block text-[var(--accent)]">Project</span>
              </h2>
              <p className="mt-4 text-base font-extrabold uppercase tracking-tight text-[var(--fg)] sm:text-lg">
                <span className="text-[var(--fg)]">SEA Games 2023 </span>
                <span className="text-[var(--accent)]">ft. ABA Bank</span>
              </p>
              <p className="mt-1 text-xs font-semibold text-[var(--fg-muted)]">
                On-Site Digital Media Lead &amp; Photographer · Morodok Techo National Stadium
              </p>

              {/* Oversized Stat Line */}
              <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-xl font-extrabold sm:text-2xl">
                <span className="text-[var(--accent)]">~3,000 PHOTOS/DAY</span>
                <span className="text-[var(--fg-faint)]">|</span>
                <span className="text-[var(--fg)]">REAL-TIME COVERAGE</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                {seaGamesCase.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
                <div className="font-mono text-lg font-extrabold sm:text-xl">
                  <span className="text-[var(--fg)]">TIER-1 </span>
                  <span className="text-[var(--accent)]">PREMIER SPONSOR</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCase(seaGamesCase)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-bright)] hover:underline cursor-pointer"
                >
                  Full Case &amp; Photos
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="space-y-3">
                <div
                  onClick={() => setSelectedCase(seaGamesCase)}
                  className="group relative aspect-[16/10.5] overflow-hidden rounded-[32px] border border-[var(--border)] bg-[var(--bg-elevated)] cursor-pointer"
                >
                  <img
                    src={mediaById["drive-seagame-9"].full}
                    alt="32nd SEA Games Morodok Techo Stadium fireworks ceremony"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-6">
                    <span className="khmer-text block text-lg font-bold text-white">
                      ស៊ីហ្គេមលើកទី៣២ · 32nd SEA Games
                    </span>
                    <span className="font-mono text-xs text-[#93C5FD]">
                      ~3,000 PHOTOS/DAY · OFFICIAL AGENCY PARTNER FOR ABA BANK
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div
                    onClick={() => setSelectedCase(seaGamesCase)}
                    className="group aspect-[4/3] overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--bg-elevated)] cursor-pointer"
                  >
                    <img
                      src={mediaById["seagames-bokator-leap-aba"].thumb}
                      alt="32nd SEA Games Kun Bokator mid-air leap with ABA Bank branding"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div
                    onClick={() => setSelectedCase(seaGamesCase)}
                    className="group aspect-[4/3] overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--bg-elevated)] cursor-pointer"
                  >
                    <img
                      src={mediaById["seagames-volleyball-aba"].thumb}
                      alt="32nd SEA Games Cambodia volleyball victory in front of ABA Bank banner"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SPREAD 2 — COMPACT DUAL-SPLIT SHOWCASE: BUN PHUM + RIVER FESTIVAL + CAMBODIA BEER + SVAY RIENG CUP */}
          <div className="space-y-12 border-t border-[var(--border)] pt-16">
            {/* Row 1: Bun Phum Mekong Land */}
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-faint)]">
                  April 2026 · Borey Mekong Land · 1st Edition KNY Event
                </p>
                <h3 className="display-lg mt-2 text-3xl uppercase sm:text-4xl">
                  <span className="text-[var(--accent)]">Bun Phum </span>
                  <span className="text-[var(--fg)]">Mekong Land</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                  Proposed and spearheaded the first-ever Khmer New Year celebration for
                  Mekong Land at Golden Avenue—featuring a &ldquo;Made in Cambodia&rdquo;
                  pop-up market, traditional games, and a signature Trot Dance across
                  all three projects.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCase(bunPhumCase)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-bright)] hover:underline cursor-pointer"
                >
                  Full Case &amp; Photos
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="order-1 grid grid-cols-2 gap-3 lg:order-2 lg:col-span-6">
                <div
                  onClick={() => setSelectedCase(bunPhumCase)}
                  className="aspect-[4/3] overflow-hidden rounded-[24px] border border-[var(--border)] cursor-pointer"
                >
                  <img
                    src={mediaById["bun-phum-trot-dance"].thumb}
                    alt={bunPhumCase.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>
                <div
                  onClick={() => setSelectedCase(bunPhumCase)}
                  className="aspect-[4/3] overflow-hidden rounded-[24px] border border-[var(--border)] cursor-pointer"
                >
                  <img
                    src={mediaById["bun-phum-entrance-arch"].thumb}
                    alt="Bun Phum Mekong Land bamboo entrance archway"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>
              </div>
            </div>

            {/* Row 2: Regional Campaign River Festival */}
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="grid grid-cols-2 gap-3 lg:col-span-6">
                <div
                  onClick={() => setSelectedCase(riverCase)}
                  className="aspect-[4/3] overflow-hidden rounded-[24px] border border-[var(--border)] cursor-pointer"
                >
                  <img
                    src={mediaById["kratie-river-festival-fireworks-2026"].thumb}
                    alt="10th River Festival fireworks exploding over Kratié Mekong riverfront"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>
                <div
                  onClick={() => setSelectedCase(riverCase)}
                  className="aspect-[4/3] overflow-hidden rounded-[24px] border border-[var(--border)] cursor-pointer"
                >
                  <img
                    src={mediaById["kratie-riverfront-twilight-aerial"].thumb}
                    alt="Kratié Mekong riverfront illuminated at blue hour"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>
              </div>

              <div className="min-w-0 lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-faint)]">
                  March 2026 · Visit Kratié × Ministry of Tourism
                </p>
                <h3 className="display-lg mt-2 text-3xl uppercase sm:text-4xl">
                  <span className="text-[var(--accent)]">Regional Campaign </span>
                  <span className="text-[var(--fg)]">River Festival</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {riverCase.summary}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCase(riverCase)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-bright)] hover:underline cursor-pointer"
                  >
                    View Case (42 Contents · 2.85M Views · 300K+ Attendees)
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <a
                    href={PROFILE.contact.visitKratieUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-[var(--fg-muted)] underline underline-offset-4 hover:text-[var(--accent-bright)]"
                  >
                    visitkratie.info
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Row: Cambodia Beer Bonding Concert & National Festivals */}
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-faint)]">
                  2024 – 2026 · Media Team Lead
                </p>
                <h3 className="display-lg mt-2 text-3xl uppercase sm:text-4xl">
                  <span className="text-[var(--accent)]">Cambodia Beer </span>
                  <span className="text-[var(--fg)]">Bonding Concert &amp; Festivals</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {concertCase.summary}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCase(concertCase)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-bright)] hover:underline cursor-pointer"
                >
                  View Live Coverage Pipeline
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="order-1 grid grid-cols-2 gap-3 lg:order-2 lg:col-span-6">
                <div
                  onClick={() => setSelectedCase(concertCase)}
                  className="aspect-[4/3] overflow-hidden rounded-[24px] border border-[var(--border)] cursor-pointer"
                >
                  <img
                    src={mediaById["drive-truefest-5"].thumb}
                    alt="Live concert fisheye stage & crowd"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>
                <div
                  onClick={() => setSelectedCase(concertCase)}
                  className="aspect-[4/3] overflow-hidden rounded-[24px] border border-[var(--border)] cursor-pointer"
                >
                  <img
                    src={mediaById["drive-celebrating-17"].thumb}
                    alt="Celebrating Cambodia Phnom Penh riverfront night"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>
              </div>
            </div>

            {/* Third Row: Final Svay Rieng Cup */}
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="grid grid-cols-2 gap-3 lg:col-span-6">
                <div
                  onClick={() => setSelectedCase(svayRiengCupCase)}
                  className="aspect-[4/3] overflow-hidden rounded-[24px] border border-[var(--border)] cursor-pointer"
                >
                  <img
                    src={mediaById["svay-rieng-cup-7th-final"].thumb}
                    alt="7th Svay Rieng Cup 2025 Grand Final archway & media crew"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>
                <div
                  onClick={() => setSelectedCase(svayRiengCupCase)}
                  className="aspect-[4/3] overflow-hidden rounded-[24px] border border-[var(--border)] cursor-pointer"
                >
                  <img
                    src={mediaById["svay-rieng-stadium-night-aerial"].thumb}
                    alt="Svay Rieng Stadium night aerial under floodlights"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>
              </div>

              <div className="min-w-0 lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-faint)]">
                  Oct 2025 – 2026 · Media Team Lead &amp; Event Organizer
                </p>
                <h3 className="display-lg mt-2 text-3xl uppercase sm:text-4xl">
                  <span className="text-[var(--fg)]">Final </span>
                  <span className="text-[var(--accent)]">Svay Rieng Cup</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {svayRiengCupCase.summary}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCase(svayRiengCupCase)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-bright)] hover:underline cursor-pointer"
                >
                  View Final Coverage &amp; Aerials
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Compact 2-Up Strip for KiloTRAVEL & OneProvince OneFly */}
            <div className="grid gap-5 pt-4 md:grid-cols-2">
              {[kiloCase, droneCase].map((item) => {
                const img = mediaById[item.coverId];
                return (
                  <div
                    key={item.slug}
                    onClick={() => setSelectedCase(item)}
                    className="group relative aspect-[16/9.5] overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--bg-elevated)] cursor-pointer"
                  >
                    {img && (
                      <img
                        src={img.thumb}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    )}
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/88 via-black/30 to-transparent p-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#93C5FD]">
                        {item.partner}
                      </span>
                      <div className="mt-1 flex items-end justify-between gap-3">
                        <h4 className="display-md text-xl text-white">
                          {item.title}
                        </h4>
                        <ArrowUpRight className="h-5 w-5 shrink-0 text-[#93C5FD]" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            GOOGLE DRIVE FILMS & SOCIAL REELS SHOWCASE
           ============================================================ */}
        <section
          id="videos"
          className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <VideoShowcase mediaById={mediaById} />
        </section>

        {/* ============================================================
            CURATED RETOUCHED PHOTOGRAPHY & AERIAL STRIP
           ============================================================ */}
        <section
          id="gallery"
          className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--fg-faint)]">
                Visual Superpower · {galleryItems.length} Retouched Master Frames
              </p>
              <h2 className="display-lg mt-2 text-3xl uppercase sm:text-5xl">
                Photo &amp; <span className="text-[var(--accent)]">Aerial</span> Gallery
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {V2_GALLERY_TABS.map((tab) => {
                const active = galleryTab === tab;
                const count =
                  tab === "All"
                    ? galleryItems.length
                    : galleryItems.filter((g) => g.category === tab).length;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setGalleryTab(tab);
                      setLightboxIdx(null);
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--accent)] text-white"
                        : "border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {tab}{" "}
                    <span className={active ? "text-white/75" : "text-[var(--fg-faint)]"}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
            {filteredGallery.map((photo, index) => (
              <figure
                key={photo.id}
                onClick={() => setLightboxIdx(index)}
                className="group relative break-inside-avoid overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--bg-elevated)] cursor-zoom-in"
              >
                <img
                  src={photo.thumb}
                  alt={photo.title}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <figcaption className="pointer-events-none flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/30 to-transparent p-4 opacity-100 transition-opacity sm:absolute sm:inset-0 sm:opacity-0 sm:group-hover:opacity-100">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#93C5FD]">
                    {photo.location} · {photo.year}
                  </span>
                  <span className="mt-0.5 text-sm font-bold text-white">
                    {photo.title}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          {galleryTab === "All" && allInTab.length > 12 && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllGallery((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-bright)] cursor-pointer"
              >
                {showAllGallery
                  ? "Show Fewer Photos"
                  : `Show All ${allInTab.length} Photos`}
              </button>
            </div>
          )}
        </section>

        {/* ============================================================
            SLIDE 9 — KEEP DOING & KEEP LEARNING (CREDENTIALS + TIMELINE)
           ============================================================ */}
        <section
          id="learning"
          className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <h2 className="display-xl text-4xl uppercase sm:text-6xl">
                <span className="block text-[var(--accent)]">Keep Doing &amp;</span>
                <span className="block text-[var(--fg)]">Keep Learning</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                Committed to continuous professional growth by mastering digital
                marketing strategy, management fundamentals, and Generative AI workflows.
              </p>

              {/* Underlined Credential List (Deck Slide 9 Signature Style) */}
              <div className="mt-8 space-y-5">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="border-b border-[var(--border)] pb-3.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-extrabold text-[var(--fg)] underline decoration-[var(--accent)] decoration-2 underline-offset-4">
                        {cert.title}
                      </h3>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-bright)]">
                        {cert.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[var(--fg-muted)]">
                      {cert.issuer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Ministerial Recognition + Compact Career Milestones */}
            <div className="min-w-0 space-y-6 lg:col-span-5">
              <div className="overflow-hidden rounded-[28px] border border-[var(--accent-border)] bg-[var(--bg-elevated)]">
                <img
                  src={mediaById["ministerial-award-portrait"].full}
                  alt={MINISTERIAL_RECOGNITION.title}
                  className="aspect-[4/3.6] w-full object-cover object-top"
                />
                <div className="p-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent-bright)]">
                    {MINISTERIAL_RECOGNITION.date}
                  </p>
                  <h3 className="mt-1 text-base font-extrabold text-[var(--fg)]">
                    {MINISTERIAL_RECOGNITION.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                    Commended by {MINISTERIAL_RECOGNITION.honorer} for founding Visit
                    Kratié (ទស្សនាខេត្តក្រចេះ).
                  </p>
                </div>
              </div>

              {/* Compact Career & Education Summary */}
              <div className="rounded-[28px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-bright)]">
                  Career &amp; Education
                </h3>
                <div className="mt-4 space-y-3">
                  {EXPERIENCE_ROLES.map((r) => (
                    <div
                      key={`${r.organization}-${r.period}`}
                      className="flex items-baseline justify-between gap-3 border-b border-[var(--border)] pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <span className="block truncate text-xs font-bold text-[var(--fg)]">
                          {r.role}
                        </span>
                        <span className="block truncate text-[11px] text-[var(--fg-muted)]">
                          {r.organization}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-[var(--fg-faint)]">
                        {r.period}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 border-t border-[var(--border)] pt-3 text-xs text-[var(--fg-muted)]">
                  <strong className="text-[var(--fg)]">{EDUCATION[0].degree}</strong> ·{" "}
                  {EDUCATION[0].school} ({EDUCATION[0].period})
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SLIDE 10 — THANK YOU · LET'S WORK TOGETHER! POSTER CLOSING
           ============================================================ */}
        <section
          id="contact"
          className="scroll-mt-20 border-t border-[var(--border)] py-20 text-center sm:py-28"
        >
          <p className="text-lg font-extrabold tracking-tight text-[var(--accent)] sm:text-2xl">
            Thank You
          </p>
          <h2 className="display-xl mt-2 text-[clamp(3rem,9vw,6.8rem)] leading-[0.88] tracking-[-0.05em]">
            <span className="block text-[var(--accent)]">Let&apos;s Work</span>
            <span className="block text-[var(--fg)]">Together!</span>
          </h2>
          <p className="mt-3 text-sm font-extrabold tracking-tight text-[var(--fg)] sm:text-lg">
            Phal Norakrattanak{" "}
            <span className="khmer-text font-medium text-[var(--fg-faint)]">
              · {PROFILE.khmerName}
            </span>
          </p>

          {/* Ultra-Minimal Direct Contact Pill Strip */}
          <div className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-3">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-2 pl-4 pr-2">
              <Mail className="h-4 w-4 shrink-0 text-[var(--accent-bright)]" />
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="truncate text-xs font-semibold text-[var(--fg)] hover:text-[var(--accent-bright)] sm:text-sm"
              >
                {PROFILE.contact.email}
              </a>
              <CopyEmailButton email={PROFILE.contact.email} />
            </div>

            <a
              href={PROFILE.contact.telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 sm:text-sm"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Telegram · {PROFILE.contact.phoneDisplay}</span>
            </a>

            <a
              href={PROFILE.contact.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--fg-muted)] hover:text-[var(--fg)] sm:text-sm"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call</span>
            </a>

            <a
              href={PROFILE.contact.visitKratieUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--fg-muted)] hover:border-[var(--accent-border)] hover:text-[var(--accent-bright)] sm:text-sm"
            >
              <span>visitkratie.info</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              href="/diary/"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-bright)] transition-colors hover:bg-[var(--accent)] hover:text-white sm:text-sm"
            >
              <BookHeart className="h-4 w-4" />
              <span>Read My Diary · Milestones &amp; Big Events</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <p className="mt-10 inline-flex items-center gap-1.5 text-xs text-[var(--fg-faint)]">
            <MapPin className="h-3.5 w-3.5" />
            <span>{PROFILE.location}</span>
          </p>

          <nav
            aria-label="Site and legal links"
            className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[var(--fg-faint)]"
          >
            <Link href="/about/" className="hover:text-[var(--fg)] transition-colors">
              About
            </Link>
            <Link href="/work/" className="hover:text-[var(--fg)] transition-colors">
              Work
            </Link>
            <Link href="/experience/" className="hover:text-[var(--fg)] transition-colors">
              Experience
            </Link>
            <Link href="/contact/" className="hover:text-[var(--fg)] transition-colors">
              Contact
            </Link>
            <Link href="/terms/" className="hover:text-[var(--fg)] transition-colors">
              Terms
            </Link>
            <Link href="/privacy/" className="hover:text-[var(--fg)] transition-colors">
              Privacy
            </Link>
          </nav>
        </section>
      </div>

      {/* Case Study Detail Modal */}
      <CaseStudyModal
        project={selectedCase}
        gallery={selectedCaseGallery}
        onClose={() => setSelectedCase(null)}
      />

      {/* Fullscreen Lightbox */}
      {activeLightbox && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          onClick={() => setLightboxIdx(null)}
        >
          <div className="flex w-full max-w-5xl items-center justify-between pb-4 text-xs text-white/70">
            <span className="font-mono uppercase tracking-[0.18em]">
              {activeLightbox.category} · {lightboxIdx + 1} / {filteredGallery.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div
            className="relative flex max-h-[76vh] w-full max-w-5xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIdx(
                  (lightboxIdx - 1 + filteredGallery.length) % filteredGallery.length
                )
              }
              aria-label="Previous photo"
              className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85 cursor-pointer sm:left-4"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <img
              src={activeLightbox.full}
              alt={activeLightbox.title}
              className="max-h-[76vh] max-w-full rounded-2xl object-contain"
            />
            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx + 1) % filteredGallery.length)}
              aria-label="Next photo"
              className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85 cursor-pointer sm:right-4"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
          <div
            className="mt-4 max-w-3xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-white">{activeLightbox.title}</h3>
            <p className="mt-1 text-xs text-white/75 sm:text-sm">
              {activeLightbox.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
