interface BrandLogoProps {
  name: string;
}

const OFFICIAL_LOGOS: Record<string, { src: string; bg?: string; pad?: string }> = {
  "Ministry of Tourism": {
    src: "/media/brands/ministry-of-tourism.png",
    bg: "bg-white",
    pad: "p-1",
  },
  "Borey Mekong Land": {
    src: "/media/brands/borey-mekong-land.png",
    bg: "bg-[#0f1d3a]",
    pad: "p-0.5",
  },
  "Cambodia Beer": {
    src: "/media/brands/cambodia-beer.png",
    bg: "bg-white",
    pad: "p-1.5",
  },
  "Preah Khan Reach Svay Rieng FC": {
    src: "/media/brands/pkr-svay-rieng.png",
    bg: "bg-white",
    pad: "p-1",
  },
  "FUN Entertainment": {
    src: "/media/brands/fun-entertainment.png",
    bg: "bg-white",
    pad: "p-0.5",
  },
  KiloTRAVEL: {
    src: "/media/brands/kilotravel.png",
    bg: "bg-white",
    pad: "p-0.5",
  },
  "Svay Rieng Cup": {
    src: "/media/brands/svay-rieng-cup.png",
    bg: "bg-white",
    pad: "p-0.5",
  },
  "Branch Center": {
    src: "/media/brands/branch-center.png",
    bg: "bg-white",
    pad: "p-1",
  },
  Ganzberg: {
    src: "/media/brands/ganzberg.png",
    bg: "bg-white",
    pad: "p-1",
  },
  "Tube Coffee": {
    src: "/media/brands/tube-coffee.png",
    bg: "bg-white",
    pad: "p-1",
  },
  "Khmer Enterprise": {
    src: "/media/brands/khmer-enterprise.png",
    bg: "bg-white",
    pad: "p-1",
  },
  "Bon Phum": {
    src: "/media/brands/bon-phum.png",
    bg: "bg-[#f8cf4e]",
    pad: "p-0",
  },
  "Ministry of Environment": {
    src: "/media/brands/ministry-of-environment.png",
    bg: "bg-white",
    pad: "p-1",
  },
  "Visit Kratié": {
    src: "/media/brands/visit-kratie.png",
    bg: "bg-[#252947]",
    pad: "p-0.5",
  },
  "The Enknow": {
    src: "/media/brands/the-enknow.png",
    bg: "bg-white",
    pad: "p-1",
  },
  Hiraeth: {
    src: "/media/brands/hiraeth.png",
    bg: "bg-[#800000]",
    pad: "p-0",
  },
};

export function BrandLogo({ name }: BrandLogoProps) {
  const official = OFFICIAL_LOGOS[name];
  if (official) {
    return (
      <span
        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl ring-1 ring-black/10 ${official.bg ?? "bg-white"}`}
      >
        <img
          src={official.src}
          alt={name}
          loading="lazy"
          className={`h-full w-full object-contain ${official.pad ?? "p-1"}`}
        />
      </span>
    );
  }

  switch (name) {
    case "ABA Bank":
      return (
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#005e7c] font-black tracking-tight text-white text-[11px] ring-1 ring-white/15">
          ABA<span className="text-[#ef4444]">&apos;</span>
        </span>
      );

    case "Borey Mekong Land":
      return (
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0f1d3a] ring-1 ring-[#d4af37]/40">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
            <path d="M5 19V11l4-2.5V19H5Z" fill="#d4af37" fillOpacity="0.85" />
            <path d="M10 19V6l4-2v15h-4Z" fill="#f5d36c" />
            <path d="M15 19V9l4 2v8h-4Z" fill="#d4af37" fillOpacity="0.75" />
          </svg>
        </span>
      );

    case "Tube Coffee":
      return (
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#facc15] font-black tracking-tight text-[#111827] text-[10px] ring-1 ring-black/15">
          TUBE
        </span>
      );

    case "KiloTRAVEL":
      return (
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#f59e0b] via-[#ea580c] to-[#0284c7] font-black tracking-tight text-white text-[11px]">
          KT
        </span>
      );

    case "FUN Entertainment":
      return (
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#f97316] to-[#ec4899] font-black tracking-tight text-white text-[11px]">
          FUN
        </span>
      );

    case "Bon Phum":
      return (
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#d97706] to-[#b45309] font-extrabold text-white text-[11px]">
          BP
        </span>
      );

    case "Svay Rieng Cup":
      return (
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1d4ed8] text-amber-300 ring-1 ring-white/15">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" />
            <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
          </svg>
        </span>
      );

    case "Siem Reap Tourism Dept.":
      return (
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1e3a5f] font-extrabold text-amber-200 text-[11px] ring-1 ring-amber-200/30">
          SR
        </span>
      );

    case "Branch Center":
      return (
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#15803d] font-extrabold text-white text-[11px]">
          BC
        </span>
      );

    case "ASEAN Center for Digital Education":
      return (
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1e40af] font-extrabold text-sky-200 text-[10px]">
          ACDE
        </span>
      );

    case "The Enknow":
      return (
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#18181b] font-black text-sky-400 text-xs ring-1 ring-sky-400/30">
          EK
        </span>
      );

    case "Hiraeth":
      return (
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#334155] to-[#0f172a] font-serif font-bold italic text-white text-sm ring-1 ring-white/15">
          H
        </span>
      );

    default:
      return (
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] font-bold text-[var(--accent-bright)] text-xs">
          {name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}
