import { ArrowUpRight } from "lucide-react";
import { BRAND_GROUPS } from "@/data/brands";

export function BrandWall() {
  return (
    <div className="space-y-10">
      {BRAND_GROUPS.map((group) => (
        <div key={group.id}>
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[var(--accent-bright)]">
              {group.label}
            </h3>
            <p className="text-xs text-[var(--fg-faint)]">{group.description}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {group.items.map((brand) => {
              const inner = (
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-4 transition-colors hover:border-[var(--accent-border)]">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-bold tracking-[-0.015em] text-[var(--fg)]">
                      {brand.name}
                    </span>
                    {brand.href && (
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--accent-bright)]" />
                    )}
                  </div>
                  <div className="mt-3 space-y-0.5">
                    {brand.khmer && (
                      <span className="khmer-text block text-[11px] text-[var(--fg-muted)]">
                        {brand.khmer}
                      </span>
                    )}
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--fg-faint)]">
                      {brand.sector}
                    </span>
                  </div>
                </div>
              );

              return brand.href ? (
                <a
                  key={brand.name}
                  href={brand.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {inner}
                </a>
              ) : (
                <div key={brand.name}>{inner}</div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
