"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Building2,
  CalendarDays,
  FileText,
  FlaskConical,
  GraduationCap,
  HandCoins,
  Landmark,
  Layers,
  MapPin,
  Search,
  ShieldCheck,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { withHighlightQuery } from "@/lib/search-query";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export const COMMAND_PALETTE_OPEN_EVENT = "uos:open-command-palette";

interface PaletteResult {
  title: string;
  href: string;
  category: string;
  description: string;
  role?: string;
}

interface SearchResponse {
  results: PaletteResult[];
}

type Accent = "brand" | "green" | "gold";

const ACCENT_VAR: Record<Accent, string> = {
  brand: "var(--brand)",
  green: "var(--green)",
  gold: "var(--gold)",
};

interface CategoryMeta {
  Icon: LucideIcon;
  accent: Accent;
}

const CATEGORY_META: Record<string, CategoryMeta> = {
  University: { Icon: Landmark, accent: "brand" },
  Academics: { Icon: GraduationCap, accent: "brand" },
  Program: { Icon: GraduationCap, accent: "brand" },
  Department: { Icon: Building2, accent: "green" },
  Faculty: { Icon: UsersRound, accent: "gold" },
  Fees: { Icon: HandCoins, accent: "gold" },
  Research: { Icon: FlaskConical, accent: "green" },
  Resources: { Icon: BookOpen, accent: "green" },
  "Campus life": { Icon: CalendarDays, accent: "green" },
  Campus: { Icon: MapPin, accent: "green" },
  Event: { Icon: CalendarDays, accent: "brand" },
  News: { Icon: FileText, accent: "brand" },
  Announcement: { Icon: FileText, accent: "gold" },
  Announcements: { Icon: AlertTriangle, accent: "gold" },
  Admissions: { Icon: FileText, accent: "brand" },
  "Admissions Guide": { Icon: FileText, accent: "brand" },
  "Admission Notice": { Icon: FileText, accent: "brand" },
  Administration: { Icon: Landmark, accent: "green" },
  Leadership: { Icon: Landmark, accent: "green" },
  "University History": { Icon: Landmark, accent: "green" },
  Careers: { Icon: UsersRound, accent: "gold" },
  Community: { Icon: UsersRound, accent: "gold" },
  "Student Support": { Icon: ShieldCheck, accent: "green" },
  Support: { Icon: ShieldCheck, accent: "green" },
  "Complaint Category": { Icon: ShieldCheck, accent: "green" },
};

const FALLBACK_META: CategoryMeta = { Icon: Layers, accent: "brand" };

const QUICK_SUGGESTIONS = [
  "Admissions",
  "Computer Science",
  "Fee Structure",
  "Scholarships",
  "Physics",
  "Zoology",
  "Library",
  "Vice Chancellor",
];

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightMatches(text: string, query: string): React.ReactNode {
  const terms = query.trim().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return text;

  const regex = new RegExp(terms.map(escapeRegExp).join("|"), "gi");
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    nodes.push(
      <mark key={key++} className="rounded-sm bg-[color-mix(in_srgb,var(--gold)_30%,transparent)] px-0.5 text-inherit">
        {match[0]}
      </mark>
    );
    lastIndex = match.index + match[0].length;
    if (match[0].length === 0) regex.lastIndex++;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

function isValidResponse(value: unknown): value is SearchResponse {
  if (!value || typeof value !== "object" || !("results" in value)) return false;
  const { results } = value as { results: unknown };
  return (
    Array.isArray(results) &&
    results.every(
      (item) =>
        item &&
        typeof item === "object" &&
        "title" in item &&
        typeof (item as PaletteResult).title === "string" &&
        "href" in item &&
        typeof (item as PaletteResult).href === "string" &&
        "category" in item &&
        typeof (item as PaletteResult).category === "string" &&
        "description" in item &&
        typeof (item as PaletteResult).description === "string"
    )
  );
}

function categoryMeta(category: string): CategoryMeta {
  return CATEGORY_META[category] ?? FALLBACK_META;
}

export function CommandPalette() {
  const router = useRouter();
  const { language } = useLanguage();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<PaletteResult[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [searchedQuery, setSearchedQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const listRef = React.useRef<HTMLDivElement | null>(null);

  const trimmed = query.trim();

  // Reset the search results whenever the (trimmed) query changes, so a
  // cleared query never leaves stale results visible. Adjusting state during
  // render is the idiomatic way to sync state without a cascading effect.
  if (trimmed !== searchedQuery) {
    setSearchedQuery(trimmed);
    setResults([]);
    setError("");
    setActiveIndex(0);
    setLoading(trimmed !== "");
  }

  const openPalette = React.useCallback(() => {
    setOpen(true);
    setQuery("");
    setResults([]);
    setError("");
    setActiveIndex(0);
  }, []);

  const closePalette = React.useCallback(() => setOpen(false), []);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) closePalette();
        else openPalette();
      }
    };
    const onOpenEvent = () => openPalette();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(COMMAND_PALETTE_OPEN_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(COMMAND_PALETTE_OPEN_EVENT, onOpenEvent);
    };
  }, [closePalette, openPalette, open]);

  React.useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
  }, [open]);

  React.useEffect(() => {
    if (!searchedQuery) return;

    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(searchedQuery)}&limit=100`, {
        signal: controller.signal,
      })
        .then(async (response) => {
          if (!response.ok) {
            throw new Error(`Search request failed (${response.status}).`);
          }
          const payload: unknown = await response.json();
          if (!isValidResponse(payload)) {
            throw new Error("Search response had an invalid format.");
          }
          if (controller.signal.aborted) return;
          setResults(payload.results);
          setActiveIndex(0);
        })
        .catch((err: unknown) => {
          if (controller.signal.aborted) return;
          console.error("Command palette search failed:", err);
          setResults([]);
          setError("Search is temporarily unavailable.");
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, 140);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchedQuery]);

  const groups = React.useMemo(() => {
    const byCategory = new Map<
      string,
      { category: string; items: { result: PaletteResult; index: number }[] }
    >();
    results.forEach((result, index) => {
      const existing = byCategory.get(result.category);
      if (existing) existing.items.push({ result, index });
      else byCategory.set(result.category, { category: result.category, items: [{ result, index }] });
    });
    return Array.from(byCategory.values());
  }, [results]);

  const navigateTo = React.useCallback(
    (href: string) => {
      setOpen(false);
      router.push(withHighlightQuery(href, query));
    },
    [query, router]
  );

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closePalette();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (results.length === 0 ? 0 : (index + 1) % results.length));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) =>
        results.length === 0 ? 0 : (index - 1 + results.length) % results.length
      );
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const target = results[activeIndex]?.href;
      if (target) {
        navigateTo(target);
      } else if (query.trim()) {
        setOpen(false);
        router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      }
    }
  };

  React.useEffect(() => {
    if (!open) return;
    const el = listRef.current?.querySelector<HTMLElement>(`[data-active="true"]`);
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex, open, results]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-charcoal/40 px-4 pt-[12vh] backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closePalette();
          }}
        >
          <motion.div
            data-no-btn-motion
            role="dialog"
            aria-modal="true"
            aria-label={t(language, "Search the University of Swat")}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="flex max-h-[76vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <Search size={20} strokeWidth={1.75} className="shrink-0 text-gray-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t(language, "Search departments, programs, staff and services")}
                role="combobox"
                aria-expanded={results.length > 0}
                aria-controls="command-palette-list"
                aria-activedescendant={
                  results.length > 0 ? `palette-result-${activeIndex}` : undefined
                }
                aria-autocomplete="list"
                aria-label={t(language, "Search the University of Swat")}
                autoComplete="off"
                spellCheck={false}
                className="min-w-0 flex-1 bg-transparent text-[15px] text-charcoal outline-none placeholder:text-gray-400"
              />
              <kbd className="hidden shrink-0 rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[11px] font-medium text-gray-400 sm:inline-block">
                Esc
              </kbd>
              <button
                type="button"
                onClick={closePalette}
                aria-label={t(language, "Close")}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-gray-100 hover:text-charcoal"
              >
                <X size={17} strokeWidth={1.75} />
              </button>
            </div>

            <div
              ref={listRef}
              id="command-palette-list"
              role="listbox"
              className="nav-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain"
            >
              {query.trim() === "" && (
                <div className="px-4 py-5">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-400">
                    {t(language, "Popular searches")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_SUGGESTIONS.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => setQuery(suggestion)}
                        className="rounded-full border border-gray-200 px-3 py-1.5 text-[13px] text-charcoal transition-colors hover:border-brand hover:text-brand"
                      >
                        {t(language, suggestion)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {query.trim() !== "" && loading && (
                <p className="px-4 py-8 text-center text-sm text-gray-400">
                  {t(language, "Searching…")}
                </p>
              )}

              {query.trim() !== "" && !loading && error && (
                <p role="status" className="px-4 py-8 text-center text-sm text-amber-600">
                  {error}
                </p>
              )}

              {query.trim() !== "" && !loading && !error && results.length === 0 && (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm font-medium text-charcoal">
                    {t(language, "No matching results")}
                  </p>
                  <p className="mt-1 text-sm text-gray-400">
                    {t(language, "Try a different keyword, or press Enter to search all content.")}
                  </p>
                </div>
              )}

              {groups.map((group) => {
                const meta = categoryMeta(group.category);
                const AccentIcon = meta.Icon;
                const accentColor = ACCENT_VAR[meta.accent];
                return (
                  <div key={group.category} className="px-2 py-1">
                    <p className="flex items-center gap-2 px-3 pb-1.5 pt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-400">
                      <AccentIcon size={13} strokeWidth={2} style={{ color: accentColor }} />
                      {t(language, group.category)}
                    </p>
                    {group.items.map(({ result, index }) => {
                      return (
                        <button
                          key={`${result.category}-${result.href}-${result.title}`}
                          id={`palette-result-${index}`}
                          type="button"
                          role="option"
                          aria-selected={index === activeIndex}
                          data-active={index === activeIndex ? "true" : "false"}
                          onMouseMove={() => setActiveIndex(index)}
                          onClick={() => navigateTo(result.href)}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                            index === activeIndex ? "bg-gray-50" : "hover:bg-gray-50"
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                            style={{
                              color: accentColor,
                              backgroundColor: `color-mix(in srgb, ${accentColor} 12%, transparent)`,
                            }}
                          >
                            <AccentIcon size={16} strokeWidth={1.75} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-2">
                              <span className="min-w-0 flex-1 truncate text-[14px] font-medium text-charcoal">
                                {highlightMatches(result.title, query)}
                              </span>
                              {result.role && (
                                <span className="inline-flex max-w-[45%] shrink-0 items-center rounded-full bg-[color-mix(in_srgb,var(--green)_12%,transparent)] px-2 py-0.5 text-[10px] font-semibold text-[var(--green)]">
                                  <span className="truncate">{result.role}</span>
                                </span>
                              )}
                            </span>
                            <span className="mt-0.5 block truncate text-[12px] text-gray-500">
                              {result.description}
                            </span>
                          </span>
                          <ArrowRight
                            size={15}
                            strokeWidth={1.75}
                            className={cn(
                              "shrink-0 text-gray-300 transition-all",
                              index === activeIndex && "translate-x-0.5 text-brand"
                            )}
                          />
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            {results.length > 0 && (
              <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5 text-[12px] text-gray-400">
                <span>
                  {results.length} {t(language, "results")}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    router.push(
                      query.trim()
                        ? `/search?q=${encodeURIComponent(query.trim())}`
                        : "/search"
                    );
                  }}
                  className="inline-flex items-center gap-1 font-medium text-brand transition-colors hover:text-brand-hover"
                >
                  {t(language, "View all results")}
                  <ArrowRight size={13} strokeWidth={1.75} />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
