"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Search, X } from "lucide-react";

type Category = "Announcement" | "Job" | "Tender";

export interface AnnouncementItem {
  title: string;
  href: string;
  date: string;
  category: Category;
}

const CATEGORIES: ("All" | Category)[] = ["All", "Announcement", "Job", "Tender"];

function badge(category: Category) {
  switch (category) {
    case "Announcement":
      return "bg-brand/10 text-brand border-brand/15";
    case "Job":
      return "bg-green/10 text-green border-green/15";
    case "Tender":
      return "bg-gold/15 text-[#7a5c12] border-gold/30";
  }
}

export function AnnouncementsDirectory({ items }: { items: AnnouncementItem[] }) {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<"All" | Category>("All");

  const filtered = React.useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (!normalized) return true;
      return `${item.title} ${item.category} ${item.date}`.toLowerCase().includes(normalized);
    });
  }, [items, query, category]);

  const counts = React.useMemo(() => {
    const base = { All: items.length, Announcement: 0, Job: 0, Tender: 0 } as Record<
      "All" | Category,
      number
    >;
    items.forEach((item) => {
      base[item.category] += 1;
    });
    return base;
  }, [items]);

  const hasFilters = query.trim().length > 0 || category !== "All";

  return (
    <div className="mt-8">
      <div className="rounded-2xl border border-line bg-paper/40 p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="w-full lg:max-w-md">
            <label htmlFor="announcement-search" className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
              Search notices
            </label>
            <div className="relative mt-2">
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft/60" />
              <input
                id="announcement-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title or keyword..."
                className="w-full rounded-xl border border-line bg-white py-2.5 pl-9 pr-9 text-sm text-charcoal placeholder:text-ink-soft/50 outline-none transition focus:border-brand/40 focus:ring-2 focus:ring-brand/10"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-ink-soft hover:bg-paper hover:text-charcoal"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">Category</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {CATEGORIES.map((value) => {
                const active = category === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setCategory(value)}
                    className={[
                      "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                      active
                        ? "border-brand bg-brand text-white"
                        : "border-line bg-white text-ink-soft hover:border-brand/30 hover:text-brand",
                    ].join(" ")}
                  >
                    <span>{value === "All" ? "All notices" : value === "Announcement" ? "Announcements" : value === "Job" ? "Jobs" : "Tenders"}</span>
                    <span className={active ? "text-white/75" : "text-ink-soft/60"}>{counts[value]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-4 text-sm">
          <p className="text-ink-soft">
            Showing <span className="font-semibold text-charcoal">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "notice" : "notices"}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="text-sm font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-white">
          <div className="hidden grid-cols-[130px_150px_minmax(0,1fr)_44px] gap-4 border-b border-line bg-paper/60 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft md:grid">
            <span>Category</span>
            <span>Date</span>
            <span>Notice</span>
            <span className="sr-only">Open</span>
          </div>
          <ul className="divide-y divide-line/80">
            {filtered.map((item) => {
              const external = item.href.startsWith("http");
              return (
                <li key={`${item.category}-${item.title}-${item.href}`}>
                  <Link
                    href={item.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group grid gap-3 px-4 py-4 transition-colors hover:bg-paper/50 sm:px-5 md:grid-cols-[130px_150px_minmax(0,1fr)_44px] md:items-center md:gap-4"
                  >
                    <div>
                      <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold ${badge(item.category)}`}>
                        {item.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-ink-soft">
                      <CalendarDays aria-hidden="true" className="h-4 w-4 text-ink-soft/50" />
                      <span>{item.date}</span>
                    </div>
                    <h2 className="text-[15px] font-medium leading-snug text-charcoal transition-colors group-hover:text-brand">
                      {item.title}
                    </h2>
                    <span className="hidden h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition-all group-hover:border-brand/30 group-hover:text-brand md:inline-flex">
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-line bg-paper/30 px-6 py-10 text-center">
          <p className="text-base font-semibold text-charcoal">No notices found</p>
          <p className="mt-2 text-sm text-ink-soft">Try a different search term or clear the category filter.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-4 inline-flex items-center rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
