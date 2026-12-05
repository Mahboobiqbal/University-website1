"use client";

import * as React from "react";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Search,
  Globe,
  UserRound,
  ChevronDown,
  Contrast,
  Palette,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NAVIGATION } from "@/data/navigation";
import { IMAGES } from "@/data/images";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import {
  DEFAULT_THEME,
  THEMES,
  THEME_PANEL_EVENT,
  readStoredContrast,
  readStoredTheme,
  setContrast,
  subscribeToTheme,
  type ThemeId,
} from "@/lib/theme";

const ICON_SIZE = 17;
const ICON_STROKE = 1.75;


interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

interface MegaContent {
  columns: { heading: string; links: NavLink[] }[];
  resources?: { heading: string; links: NavLink[] };
  promo: { image: string; title: string; text: string; button: string; href: string };
}

type NavItem = { label: string; href: string; mega?: MegaContent };

type SearchSuggestion = {
  title: string;
  href: string;
  category: string;
  description: string;
};

function isSearchSuggestionResponse(
  value: unknown
): value is { results: SearchSuggestion[] } {
  if (!value || typeof value !== "object" || !("results" in value)) return false;
  const { results } = value;
  return (
    Array.isArray(results) &&
    results.every(
      (item) =>
        item &&
        typeof item === "object" &&
        "title" in item &&
        typeof item.title === "string" &&
        "href" in item &&
        typeof item.href === "string" &&
        "category" in item &&
        typeof item.category === "string" &&
        "description" in item &&
        typeof item.description === "string"
    )
  );
}

function UniversityWordmark({
  drawer = false,
  dark = false,
  intro = false,
}: {
  drawer?: boolean;
  dark?: boolean;
  intro?: boolean;
}) {
  return (
    <span
      className={cn(
        "flex shrink-0 flex-col justify-center text-right",
        drawer ? "w-[125px]" : "w-[118px] sm:w-[128px] xl:w-[140px]",
        drawer || dark ? "text-charcoal" : "text-white",
        intro && "brand-wordmark-intro"
      )}
    >
      <span
        lang="ps"
        dir="rtl"
        className="block whitespace-nowrap text-center text-[15px] font-bold leading-[1.2] sm:text-[16px] xl:text-[17px]"
        style={{ fontFamily: '"Noto Nastaliq Urdu", "Nirmala UI", serif' }}
      >
        د سوات پوهنتون
      </span>
      <span
        dir="ltr"
        className={cn(
          "mt-1 block text-center font-bold uppercase leading-[1.05] tracking-[0.11em]",
          drawer ? "text-[10px]" : "text-[10px] sm:text-[11px] xl:text-[13px]"
        )}
      >
        UNIVERSITY
        <br />
        OF SWAT
      </span>
    </span>
  );
}

const NAV_ORDER = [
  { href: "/about", label: "About" },
  { href: "/student-life", label: "Life at University" },
  { href: "/academics", label: "Academics" },
  { href: "/research", label: "Research" },
  { href: "/administration", label: "Administration" },
] as const;

function isNavActive(item: NavItem, pathname?: string | null): boolean {
  if (!pathname) return false;
  const href = item.href;
  if (pathname === href) return true;
  if (href === "/about" && (pathname.startsWith("/vice-chancellor") || pathname === "/about")) return true;
  if (href === "/academics" && (pathname.startsWith("/department") || pathname.startsWith("/faculties") || pathname.startsWith("/programs") || pathname.startsWith("/program"))) return true;
  if (href === "/research" && pathname.startsWith("/research")) return true;
  if (href === "/administration" && pathname.startsWith("/administration")) return true;
  if (href === "/student-life" && pathname.startsWith("/campuses")) return true;
  return false;
}

function useSafeRouter() {
  try {
    return useRouter();
  } catch {
    return null;
  }
}

export const Header = () => {
  const rawPathname = usePathname();
  const pathname = rawPathname ?? "";
  const router = useSafeRouter();
  const { language, setLanguage } = useLanguage();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState<SearchSuggestion[]>([]);
  const [searchSuggestionError, setSearchSuggestionError] = useState("");
  const searchTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const highContrast = React.useSyncExternalStore<boolean>(
    subscribeToTheme,
    readStoredContrast,
    () => false
  );
  const theme = React.useSyncExternalStore<ThemeId>(
    subscribeToTheme,
    readStoredTheme,
    () => DEFAULT_THEME
  );
  const [headerHeight, setHeaderHeight] = useState(143);
  const headerRef = useRef<HTMLElement>(null);
  const megaMenuCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelMegaMenuClose = React.useCallback(() => {
    if (megaMenuCloseTimer.current) {
      clearTimeout(megaMenuCloseTimer.current);
      megaMenuCloseTimer.current = null;
    }
  }, []);

  const scheduleMegaMenuClose = React.useCallback(() => {
    cancelMegaMenuClose();
    megaMenuCloseTimer.current = setTimeout(() => {
      setOpenMenu(null);
      megaMenuCloseTimer.current = null;
    }, 120);
  }, [cancelMegaMenuClose]);

  useEffect(() => () => cancelMegaMenuClose(), [cancelMegaMenuClose]);

  useEffect(() => {
    const query = searchQuery.trim();
    if (!searchOpen || !query) {
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal: controller.signal })
        .then(async (response) => {
          if (!response.ok) {
            throw new Error(`Search suggestions request failed (${response.status}).`);
          }
          const payload: unknown = await response.json();
          if (!isSearchSuggestionResponse(payload)) {
            throw new Error("Search suggestions response had an invalid format.");
          }
          if (controller.signal.aborted) return;
          setSearchSuggestions(payload.results);
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted) return;
          console.error("Search suggestions request failed:", error);
          setSearchSuggestionError(
            "Suggestions are unavailable. Press Enter to search all site content."
          );
        });
    }, 160);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchOpen, searchQuery]);

  const restoreSearchFocus = React.useCallback(() => {
    const stored = searchTriggerRef.current;
    const trigger =
      stored && document.contains(stored)
        ? stored
        : document.querySelector<HTMLButtonElement>('button[aria-label="Open search"]');
    trigger?.focus();
  }, []);

  const closeSearch = React.useCallback(() => {
    setSearchOpen(false);
    setSearchSuggestions([]);
    setSearchSuggestionError("");
    restoreSearchFocus();
  }, [restoreSearchFocus]);

  const openSearch = (trigger?: HTMLButtonElement) => {
    if (trigger) searchTriggerRef.current = trigger;
    setSearchQuery("");
    setSearchSuggestions([]);
    setSearchSuggestionError("");
    setSearchOpen(true);
  };

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchQuery.trim();
    setSearchOpen(false);
    const target = query ? `/search?q=${encodeURIComponent(query)}` : "/search";
    if (router) {
      router.push(target);
    } else if (typeof window !== "undefined") {
      window.location.assign(target);
    }
    restoreSearchFocus();
  };

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 50);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);



  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const update = () => setHeaderHeight(el.getBoundingClientRect().height);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest("[data-nav-root]")) {
        setOpenMenu(null);
        setLangOpen(false);
        setUserOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setLangOpen(false);
        setUserOpen(false);
        if (searchOpen) closeSearch();
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [closeSearch, searchOpen]);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpenMenu(null);
    setLangOpen(false);
    setUserOpen(false);
  }

  const atHeroTop = isHome && !scrolled && !mobileOpen && !highContrast;

  const navItems = NAV_ORDER.flatMap(({ href, label }) => {
    const item = NAVIGATION.main.find((entry) => entry.href === href);
    if (!item) return [];
    return [
      {
        ...item,
        label: t(language, label),
      },
    ];
  });

  return (
    <>
      <header
        ref={headerRef}
        data-nav-root
        className={cn(
          "header-main fixed inset-x-0 top-0 z-50 transition-shadow duration-500 ease-out",
          atHeroTop ? "text-white" : "text-charcoal",
          !atHeroTop && !highContrast && "shadow-lg"
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 bg-gradient-to-b from-green/85 via-green/40 to-transparent transition-opacity duration-500 ease-out",
            atHeroTop ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 bg-white transition-opacity duration-500 ease-out",
            atHeroTop ? "opacity-0" : "opacity-100"
          )}
        />
        <div className="relative z-10 mx-auto flex w-full max-w-[var(--site-max)] items-stretch xl:h-[143px]">
          <div
            className={cn(
              "flex shrink-0 items-center border-r pl-4 pr-4 transition-colors duration-500 sm:pl-6 sm:pr-6 xl:w-[285px] xl:justify-center xl:px-6",
              atHeroTop ? "border-white/20" : "border-gray-200"
            )}
          >
            <Link
              href="/"
              className="brand-intro flex items-center gap-0 py-3"
              aria-label="University of Swat home"
            >
              <span className="relative block h-11 w-11 shrink-0 sm:h-12 sm:w-12 xl:h-[76px] xl:w-[76px]">
                <Image
                  src={IMAGES.logo.white}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 639px) 44px, (max-width: 1279px) 48px, 76px"
                  className={cn(
                    "object-contain transition-opacity duration-500 ease-out",
                    atHeroTop ? "opacity-100" : "opacity-0"
                  )}
                  priority
                />
                <Image
                  src={IMAGES.logo.main}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 639px) 44px, (max-width: 1279px) 48px, 76px"
                  className={cn(
                    "object-contain transition-opacity duration-500 ease-out",
                    atHeroTop ? "opacity-0" : "opacity-100"
                  )}
                  priority
                />
              </span>
              <UniversityWordmark dark={!atHeroTop} />
            </Link>
          </div>

          <div className="flex min-w-0 flex-1 flex-col">
            <div
              className={cn(
                "hidden h-[58px] shrink-0 items-center justify-end gap-3 border-b px-6 transition-colors duration-500 xl:flex 2xl:px-8",
                atHeroTop ? "border-white/20" : "border-gray-200"
              )}
            >
              {NAVIGATION.topBar.links.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "text-[13px] font-normal transition-colors duration-200 hover:text-brand",
                    atHeroTop ? "text-white/90" : "text-charcoal"
                  )}
                >
                  {t(language, item.label)}
                </Link>
              ))}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent(THEME_PANEL_EVENT))}
                  aria-label={t(language, "Change colour theme")}
                  className={cn(
                    "group inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 transition-colors duration-200 hover:text-brand",
                    atHeroTop ? "text-white/90" : "text-charcoal"
                  )}
                >
                  <Palette
                    size={17}
                    strokeWidth={ICON_STROKE}
                    className="transition-transform duration-500 group-hover:rotate-12"
                  />
                  <span className="hidden text-[13px] 2xl:inline">
                    {THEMES.find((option) => option.id === theme)?.name ?? "Theme"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setContrast(!highContrast)}
                  aria-label={t(language, "Toggle high contrast mode")}
                  aria-pressed={highContrast}
                  className={cn(
                    "inline-flex items-center justify-center rounded-md px-1.5 py-1 transition-colors duration-200 hover:text-brand",
                    highContrast ? "text-brand" : atHeroTop ? "text-white/90" : "text-charcoal"
                  )}
                >
                  <Contrast size={17} strokeWidth={ICON_STROKE} />
                </button>
              </div>
            </div>

            <div data-no-btn-motion className="header-bottom flex min-h-[72px] items-center justify-end gap-3 px-4 py-3 sm:px-6 xl:h-[85px] xl:min-h-0 xl:justify-between xl:px-6 2xl:px-6">
              <nav className="hidden items-center gap-0 xl:flex 2xl:gap-0">
                {navItems.map((item) => {
                  const active = isNavActive(item, pathname);
                  const isOpen = openMenu === item.label;
                  return (
                    <div
                      key={item.label}
                      data-nav-root
                      className="nav-item relative"
                      onMouseEnter={() => {
                        if (!item.mega) return;
                        cancelMegaMenuClose();
                        setOpenMenu(item.label);
                        setLangOpen(false);
                        setUserOpen(false);
                      }}
                      onMouseLeave={item.mega ? scheduleMegaMenuClose : undefined}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenMenu(item.mega ? item.label : (isOpen ? null : item.label))}
                        aria-expanded={isOpen}
                        aria-haspopup={item.mega ? "true" : undefined}
                        className={cn(
                          "nav-link nav-motion inline-flex items-center gap-1.5 whitespace-nowrap text-[14px] font-medium transition-colors duration-200 hover:text-brand 2xl:text-[15px]",
                          active || isOpen
                            ? "text-brand"
                            : atHeroTop ? "text-white" : "text-charcoal"
                        )}
                      >
                        {item.label}
                        {item.mega && (
                          <ChevronDown
                            size={15}
                            strokeWidth={ICON_STROKE}
                            className={cn(
                              "transition-colors transition-transform duration-200",
                              isOpen && "rotate-180"
                            )}
                            style={active || isOpen ? { color: "var(--brand)" } : undefined}
                          />
                        )}
                      </button>
                    </div>
                  );
                })}
              </nav>

              <div className="ml-auto flex items-center gap-2 xl:ml-0 xl:gap-2">
                <div
                  data-nav-root
                  className={cn(
                    "relative hidden border-l pl-4 transition-colors duration-500 xl:block",
                    atHeroTop ? "border-white/20" : "border-gray-200"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setLangOpen((v) => !v);
                      setUserOpen(false);
                      setOpenMenu(null);
                    }}
                    aria-expanded={langOpen}
                    aria-label={t(language, "Select language")}
                    className={cn(
                      "nav-motion inline-flex items-center gap-2 text-[15px] font-normal transition-colors duration-200 hover:text-brand",
                      atHeroTop ? "text-white/90" : "text-charcoal"
                    )}
                  >
                    <Globe size={19} strokeWidth={ICON_STROKE} />
                    <span>{language === "en" ? "English" : "\u0627\u0631\u062f\u0648"}</span>
                    <ChevronDown size={13} strokeWidth={ICON_STROKE} className={cn("transition-transform", langOpen && "rotate-180")} />
                  </button>
                  <AnimatePresence>
                    {langOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="absolute right-0 top-full mt-3 w-40 rounded-lg border border-gray-100 bg-white p-2 text-charcoal shadow-xl"
                      >
                        {[
                          { code: "en", label: "English" },
                          { code: "ur", label: "\u0627\u0631\u062f\u0648" },
                        ].map((option) => (
                          <button
                            key={option.code}
                            type="button"
                            onClick={() => {
                              setLanguage(option.code as "en" | "ur");
                              setLangOpen(false);
                            }}
                            className={cn(
                              "w-full rounded-md px-3 py-2 text-left text-[13px] transition-colors",
                              language === option.code
                                ? "font-medium"
                                : "hover:bg-gray-50 hover:text-brand"
                            )}
                            style={language === option.code ? { color: "var(--brand)", backgroundColor: "color-mix(in srgb, var(--brand) 12%, transparent)" } : undefined}
                          >
                            {option.label}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={(event) => openSearch(event.currentTarget)}
                  aria-label={t(language, "Open search")}
                  aria-expanded={searchOpen}
                  className={cn(
                    "hidden h-12 items-center justify-center border-l px-4 transition-colors duration-200 hover:text-brand xl:inline-flex",
                    atHeroTop ? "border-white/20 text-white/90" : "border-gray-200 text-charcoal"
                  )}
                >
                  <Search size={22} strokeWidth={ICON_STROKE} />
                </button>

                <Link
                  href={NAVIGATION.topBar.actions[0].href}
                  className="btn-anim hidden h-[50px] items-center justify-center gap-2 rounded-md border-l border-white/20 bg-white px-4 text-[15px] font-medium text-green transition-colors duration-200 hover:bg-brand hover:text-white md:inline-flex xl:w-[132px] 2xl:w-[150px]"
                >
                  <GraduationCap size={19} strokeWidth={ICON_STROKE} />
                  {t(language, "Apply Now")}
                </Link>

                <div
                  data-nav-root
                  className={cn(
                    "relative hidden border-l pl-3 transition-colors duration-500 xl:block",
                    atHeroTop ? "border-white/20" : "border-gray-200"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setUserOpen((v) => !v);
                      setLangOpen(false);
                      setOpenMenu(null);
                    }}
                    aria-label={t(language, "Account menu")}
                    aria-expanded={userOpen}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-brand text-white transition-colors duration-200 hover:bg-brand-hover"
                  >
                    <UserRound size={21} strokeWidth={ICON_STROKE} />
                  </button>
                  <AnimatePresence>
                    {userOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="absolute right-0 top-full mt-3 w-48 rounded-lg border border-gray-100 bg-white p-2 text-charcoal shadow-xl"
                      >
                        {NAVIGATION.topBar.actions.slice(1).map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block rounded-md px-3 py-2 text-[13px] text-gray-700 transition-colors hover:bg-gray-50"
                            onMouseEnter={(e) => { e.currentTarget.style.color = "var(--brand)"; }}
                            onMouseLeave={(e) => { e.currentTarget.style.color = ""; }}
                          >
                            {t(language, item.label)}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={(event) => openSearch(event.currentTarget)}
                  aria-label={t(language, "Open search")}
                  aria-expanded={searchOpen}
                  className={cn(
                    "inline-flex items-center justify-center rounded-md p-2 transition-colors hover:text-brand xl:hidden",
                    atHeroTop ? "text-white" : "text-charcoal"
                  )}
                >
                  <Search size={21} strokeWidth={ICON_STROKE} />
                </button>
                <button
                  type="button"
                  onClick={() => setMobileOpen(true)}
                  aria-label={t(language, "Open navigation menu")}
                  className={cn(
                    "inline-flex items-center justify-center rounded-md p-2 transition-colors hover:text-brand xl:hidden",
                    atHeroTop ? "text-white" : "text-charcoal"
                  )}
                >
                  <Menu size={21} strokeWidth={ICON_STROKE} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {openMenu && (
          <MegaPanel
            key={openMenu}
            content={navItems.find((item) => item.label === openMenu)?.mega}
            top={headerHeight}
            pathname={pathname}
            language={language}
            onNavigate={() => setOpenMenu(null)}
            onMouseEnter={cancelMegaMenuClose}
            onMouseLeave={scheduleMegaMenuClose}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-green/95 backdrop-blur-sm flex flex-col"
          >
            <div className="flex items-center justify-between px-6 lg:px-10 py-5 border-b border-white/15">
              <span className="text-xs uppercase tracking-widest text-white/60">{t(language, "Search")}</span>
              <button
                type="button"
                onClick={closeSearch}
                aria-label={t(language, "Close search")}
                className="inline-flex items-center justify-center rounded-md text-white transition-colors hover:text-white/80"
              >
                <X size={24} strokeWidth={ICON_STROKE} />
              </button>
            </div>
            <form
              onSubmit={handleSearchSubmit}
              action="/search"
              method="GET"
              role="search"
              className="flex-1 px-6 lg:px-10 pt-10"
            >
              <label htmlFor="header-search-input" className="sr-only">
                {t(language, "Search keywords")}
              </label>
              <div className="flex max-w-3xl items-center gap-4 border-b border-white/30 pb-4 focus-within:border-white">
                <Search aria-hidden="true" size={28} strokeWidth={ICON_STROKE} className="shrink-0 text-white/60" />
                <input
                  id="header-search-input"
                  name="q"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => {
                    setSearchSuggestions([]);
                    setSearchSuggestionError("");
                    setSearchQuery(event.target.value);
                  }}
                  placeholder={t(language, "What are you looking for?")}
                  autoComplete="off"
                  autoFocus
                  aria-autocomplete="list"
                  aria-controls={searchSuggestions.length > 0 ? "header-search-suggestions" : undefined}
                  className="min-w-0 flex-1 bg-transparent text-2xl font-light text-white placeholder-white/40 outline-none lg:text-4xl"
                />
                <button
                  type="submit"
                  aria-label={t(language, "Submit search")}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ArrowRight size={26} strokeWidth={ICON_STROKE} />
                </button>
              </div>
              <p className="mt-4 max-w-3xl text-sm text-white/50">
                {t(language, "Search all University of Swat content, or press Enter to view all results.")}
              </p>
              {searchSuggestionError && (
                <p role="status" className="mt-4 max-w-3xl text-sm text-amber-200">
                  {searchSuggestionError}
                </p>
              )}
              {searchSuggestions.length > 0 && (
                <div
                  id="header-search-suggestions"
                  role="listbox"
                  aria-label={t(language, "Search suggestions")}
                  className="mt-6 max-w-3xl border-t border-white/15"
                >
                  {searchSuggestions.map((suggestion) => (
                    <Link
                      key={`${suggestion.category}-${suggestion.href}-${suggestion.title}`}
                      href={suggestion.href}
                      role="option"
                      onClick={() => setSearchOpen(false)}
                      className="group flex items-center justify-between gap-5 border-b border-white/15 py-3.5 text-white"
                    >
                      <span className="min-w-0">
                        <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50">
                          {t(language, suggestion.category)}
                        </span>
                        <span className="block truncate text-base font-light group-hover:text-white/80 lg:text-lg">
                          {suggestion.title}
                        </span>
                        <span className="mt-1 block truncate text-xs text-white/55">
                          {suggestion.description}
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        size={18}
                        className="shrink-0 text-white/50 transition-transform group-hover:translate-x-1 group-hover:text-white"
                      />
                    </Link>
                  ))}
                </div>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-[70] bg-white"
          >
            <div className="absolute inset-y-0 right-0 w-full sm:w-[85%] bg-white shadow-2xl flex flex-col">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <Image src={IMAGES.logo.main} alt="Logo" width={48} height={48} className="h-11 w-auto" />
                  <UniversityWordmark drawer />
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label={t(language, "Close menu")}
                  className="inline-flex items-center justify-center rounded-md text-gray-500 hover:text-charcoal"
                >
                  <X size={22} strokeWidth={ICON_STROKE} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const expanded = mobileExpanded === item.label;
                    const active = isNavActive(item, pathname);
                    const links = [
                      ...(item.mega?.columns.flatMap((col) => col.links) || []),
                      ...(item.mega?.resources?.links || []),
                    ];
                    return (
                      <div key={item.label} className="border-b border-gray-100 pb-2">
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="py-3 text-lg font-medium transition-colors"
                            style={active ? { color: "var(--brand)" } : undefined}
                          >
                            {item.label}
                          </Link>
                          {links.length > 0 && (
                            <button
                              type="button"
                              onClick={() => setMobileExpanded(expanded ? null : item.label)}
                              aria-label={`Toggle ${item.label} submenu`}
                              aria-expanded={expanded}
                              className="p-2 text-gray-400 transition-colors hover:text-brand"
                            >
                              <ChevronDown
                                size={18}
                                strokeWidth={ICON_STROKE}
                                className={cn("transition-transform", expanded && "rotate-180")}
                              />
                            </button>
                          )}
                        </div>
                        <AnimatePresence initial={false}>
                          {expanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22 }}
                              className="overflow-hidden"
                            >
                              <div className="nav-scroll max-h-[45vh] space-y-1 overflow-y-auto border-l border-gray-200 pb-3 pl-3 pr-2">
                                {links.map((link) => (
                                  <Link
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block py-1.5 text-[13px] text-gray-600 transition-colors hover:text-brand"
                                    style={pathname === link.href ? { color: "var(--brand)" } : undefined}
                                  >
                                    {t(language, link.label)}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </nav>

                <div className="mt-8 pt-4 border-t border-gray-100 space-y-1">
                  {NAVIGATION.topBar.links.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-sm text-gray-600 transition-colors hover:text-brand"
                    >
                      {t(language, item.label)}
                    </Link>
                  ))}
                </div>

                <div className="mt-6 border-t border-gray-100 pt-4">
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-400">{t(language, "Account")}</p>
                  {NAVIGATION.topBar.actions.slice(1).map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block py-2 text-sm text-gray-600 transition-colors hover:text-brand"
                    >
                      {t(language, item.label)}
                    </a>
                  ))}
                </div>

                <div className="mt-6 rounded-xl border border-gray-200 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                        {t(language, "Colour theme")}
                      </p>
                      <p className="mt-1 text-sm font-medium text-charcoal">
                        {THEMES.find((option) => option.id === theme)?.name ?? "Theme"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        window.dispatchEvent(new CustomEvent(THEME_PANEL_EVENT));
                      }}
                      className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm text-charcoal transition-colors hover:border-brand hover:text-brand"
                    >
                      <Palette size={16} strokeWidth={ICON_STROKE} />
                      {t(language, "Change")}
                    </button>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setLanguage(language === "en" ? "ur" : "en")}
                    className="inline-flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-sm text-charcoal"
                  >
                    <Globe size={ICON_SIZE} strokeWidth={ICON_STROKE} />
                    {language === "en" ? "English" : "\u0627\u0631\u062f\u0648"}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setMobileOpen(false); openSearch(); }}
                    className="inline-flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-sm text-charcoal"
                  >
                    <Search size={ICON_SIZE} strokeWidth={ICON_STROKE} />
                    {t(language, "Search")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setContrast(!highContrast)}
                    aria-pressed={highContrast}
                    aria-label={t(language, "Toggle high contrast mode")}
                    className="inline-flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-sm text-charcoal"
                  >
                    <Contrast size={ICON_SIZE} strokeWidth={ICON_STROKE} />
                    {t(language, "High contrast")}
                  </button>
                  <Link
                    href={NAVIGATION.topBar.actions[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
                  >
                    <GraduationCap size={ICON_SIZE} strokeWidth={ICON_STROKE} />
                    {t(language, "Apply Now")}
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const MegaPanel = ({
  content,
  top,
  pathname = "",
  language,
  onNavigate,
  onMouseEnter,
  onMouseLeave,
}: {
  content?: MegaContent;
  top: number;
  pathname?: string | null;
  language: "en" | "ur";
  onNavigate?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) => {
  if (!content) return null;

  const rows = [
    ...content.columns.flatMap((col) =>
      col.links.map((link) => ({
        title: link.label,
        href: link.href,
      }))
    ),
    ...(content.resources
      ? content.resources.links.map((link) => ({
          title: link.label,
          href: link.href,
        }))
      : []),
  ].slice(0, 8);

  return (
    <motion.div
      data-nav-root
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      style={{ top: top + 8 }}
      className="fixed left-1/2 z-40 w-[min(92vw,860px)] -translate-x-1/2"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div
        className="nav-scroll overflow-y-auto rounded-xl border border-gray-100 bg-white px-5 py-5 shadow-2xl sm:px-6 sm:py-6"
        style={{ maxHeight: `calc(100vh - ${top + 20}px)` }}
      >
        <div className="grid gap-5 lg:grid-cols-[200px_1fr] lg:gap-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
              Under the UoS umbrella
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {t(language, content.promo.text)}
            </p>
            <Link
              href={content.promo.href}
              onClick={onNavigate}
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-charcoal underline decoration-brand/60 underline-offset-4 transition-colors hover:text-brand"
            >
              {t(language, content.promo.button)} <ArrowRight size={15} />
            </Link>
          </div>

          <ul className="grid gap-x-4 sm:grid-cols-2">
            {rows.map((row, i) => (
              <li key={`${row.title}-${i}`} className="border-b border-line">
                <Link
                  href={row.href}
                  onClick={onNavigate}
                  className="group flex min-h-10 items-center gap-2 py-2"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 bg-gray-300 transition-colors group-hover:bg-brand"
                  />
                  <span
                    className={`min-w-0 flex-1 text-sm font-semibold text-charcoal transition-colors group-hover:text-brand ${pathname === row.href ? "text-brand" : ""}`}
                  >
                    {t(language, row.title)}
                  </span>
                  <ArrowRight
                    size={14}
                    className="shrink-0 text-gray-300 transition-all group-hover:translate-x-1 group-hover:text-brand"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};
export default Header;
