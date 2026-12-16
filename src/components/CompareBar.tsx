"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Rows3 } from "lucide-react";

export function CompareBar() {
  const pathname = usePathname() || "/";
  const isV2 = pathname.startsWith("/v2");

  return (
    <div
      className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2"
      aria-label="Compare layout options"
    >
      <div className="flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/92 p-1 shadow-2xl backdrop-blur-md">
        <Link
          href="/"
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
            !isV2
              ? "bg-[var(--accent)] text-white"
              : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
          }`}
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          <span>Option A · Multi-Page</span>
        </Link>
        <Link
          href="/v2/"
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
            isV2
              ? "bg-[var(--accent)] text-white"
              : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
          }`}
        >
          <Rows3 className="h-3.5 w-3.5" />
          <span>Option B · 1-Page Deck</span>
        </Link>
      </div>
    </div>
  );
}
