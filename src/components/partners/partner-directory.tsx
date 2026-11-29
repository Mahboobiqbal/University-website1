"use client";

import * as React from "react";
import { ArrowUpRight, Handshake, Search } from "lucide-react";
import { PARTNERS, PARTNER_CATEGORIES, type PartnerCategory } from "@/data/partners";
import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .replace(/[^A-Za-z ]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export function PartnerDirectory() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<PartnerCategory | "all">("all");

  const visible = PARTNERS.filter((partner) => {
    const matchesText = `${partner.name} ${partner.detail} ${partner.category}`
      .toLowerCase()
      .includes(query.toLowerCase());
    const matchesCategory = category === "all" || partner.category === category;
    return matchesText && matchesCategory;
  });

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center gap-3 rounded-lg border border-line bg-paper p-3">
        <label className="flex min-w-[220px] flex-1 items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 focus-within:border-brand">
          <Search aria-hidden="true" size={16} className="text-ink-soft" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search partners"
            placeholder="Search partners and organisations…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink-soft"
          />
        </label>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCategory("all")}
            aria-pressed={category === "all"}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
              category === "all"
                ? "border-brand bg-brand text-white"
                : "border-line bg-white text-ink-soft hover:border-brand hover:text-brand"
            )}
          >
            All ({PARTNERS.length})
          </button>
          {PARTNER_CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                category === item
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-white text-ink-soft hover:border-brand hover:text-brand"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-5 text-xs text-ink-soft">
        Showing {visible.length} of {PARTNERS.length} verified partners
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((partner) => (
          <a
            key={partner.name}
            href={partner.source}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-lg border border-line bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_12px_30px_rgba(35,54,35,0.08)]"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-green text-xs font-semibold text-white">
                {initials(partner.name)}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                size={16}
                className="text-gray-300 transition-colors group-hover:text-brand"
              />
            </div>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand">
              {partner.category}
            </p>
            <h3 className="mt-1.5 text-sm font-semibold leading-snug text-charcoal group-hover:text-brand">
              {partner.name}
            </h3>
            <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-soft">{partner.detail}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-brand">
              <Handshake aria-hidden="true" size={14} /> MoU since {partner.since}
            </span>
          </a>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="rounded-lg border border-line bg-paper p-6 text-sm text-ink-soft">
          No partners match your search. Try a different name or category.
        </p>
      )}
    </>
  );
}
