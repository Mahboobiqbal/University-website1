"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  GraduationCap,
  ListFilter,
  Search,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface DepartmentTile {
  id: string;
  name: string;
  href: string;
  image: string;
  faculty: string;
  programs: number;
  facultyMembers: number;
  levels: string[];
}

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const EASE = [0.22, 1, 0.36, 1] as const;
const LEVEL_ORDER = ["Undergraduate", "MS/MPhil", "PhD"];

const shortName = (name: string) => name.replace(/^Department of\s+/i, "").trim();
const initialOf = (name: string) => shortName(name).charAt(0).toUpperCase();

const tileVariants: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, delay: Math.min(index * 0.035, 0.4), ease: EASE },
  }),
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.18, ease: "easeOut" } },
};

export function DepartmentsDirectory({ departments }: { departments: DepartmentTile[] }) {
  const [letter, setLetter] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [faculty, setFaculty] = useState<string | null>(null);
  const [level, setLevel] = useState<string | null>(null);
  const [sort, setSort] = useState<"name" | "programs" | "faculty">("name");
  const directoryRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const sorted = useMemo(
    () => [...departments].sort((a, b) => shortName(a.name).localeCompare(shortName(b.name))),
    [departments]
  );

  const letterCounts = useMemo(() => {
    const counts = new Map<string, number>();
    sorted.forEach((department) => {
      const letterKey = initialOf(department.name);
      counts.set(letterKey, (counts.get(letterKey) ?? 0) + 1);
    });
    return counts;
  }, [sorted]);

  const facultyOptions = useMemo(() => {
    const counts = new Map<string, number>();
    sorted.forEach((department) => {
      counts.set(department.faculty, (counts.get(department.faculty) ?? 0) + 1);
    });
    return Array.from(counts.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [sorted]);

  const levelOptions = useMemo(() => {
    const counts = new Map<string, number>();
    sorted.forEach((department) => {
      department.levels.forEach((item) => counts.set(item, (counts.get(item) ?? 0) + 1));
    });
    return Array.from(counts.entries()).sort((a, b) => {
      const aIndex = LEVEL_ORDER.indexOf(a[0]);
      const bIndex = LEVEL_ORDER.indexOf(b[0]);
      return (aIndex === -1 ? 99 : aIndex) - (bIndex === -1 ? 99 : bIndex);
    });
  }, [sorted]);

  const faculties = useMemo(
    () => new Set(sorted.map((department) => department.faculty)).size,
    [sorted]
  );
  const totalPrograms = useMemo(
    () => sorted.reduce((sum, department) => sum + department.programs, 0),
    [sorted]
  );

  const normalizedQuery = query.trim().toLowerCase();
  const visible = sorted
    .filter((department) => {
      const matchesLetter = !letter || initialOf(department.name) === letter;
      const matchesQuery =
        !normalizedQuery ||
        department.name.toLowerCase().includes(normalizedQuery) ||
        department.faculty.toLowerCase().includes(normalizedQuery);
      const matchesFaculty = !faculty || department.faculty === faculty;
      const matchesLevel = !level || department.levels.includes(level);
      return matchesLetter && matchesQuery && matchesFaculty && matchesLevel;
    })
    .sort((a, b) => {
      if (sort === "programs") return b.programs - a.programs;
      if (sort === "faculty") return b.facultyMembers - a.facultyMembers;
      return 0;
    });

  const isFiltered = Boolean(letter || normalizedQuery || faculty || level);

  const scrollToDirectory = () => {
    directoryRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const chooseLetter = (next: string | null) => {
    setLetter(next);
    scrollToDirectory();
  };

  const clearFilters = () => {
    setLetter(null);
    setQuery("");
    setFaculty(null);
    setLevel(null);
  };

  const filterButtonClass = (active: boolean) =>
    cn(
      "flex w-full items-center justify-between gap-2 rounded-md px-2 py-1 text-left text-[11px] font-medium transition-colors",
      active ? "bg-brand text-white" : "text-charcoal hover:bg-paper"
    );

  const filterCountClass = (active: boolean) =>
    cn("shrink-0 text-[9px] font-semibold", active ? "text-white/70" : "text-ink-soft");

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-pine text-white">
        <Image
          src="/uos/campus-main.jpg"
          alt="University of Swat campus"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,26,20,0.55)_0%,rgba(6,26,20,0.72)_48%,rgba(6,26,20,0.95)_100%)]"
        />

        <div className="relative flex min-h-[560px] flex-col px-5 pb-7 pt-[132px] sm:px-8 md:min-h-[620px] lg:px-12 lg:pb-9 xl:pt-[196px]">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/70 sm:text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-gold-soft">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <span className="text-white/90">Academics</span>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <span aria-current="page" className="text-gold-soft">
                  Departments
                </span>
              </li>
            </ol>
          </nav>

          <div className="mt-auto max-w-3xl pt-10">
            <p className="eyebrow flex items-center gap-3 text-gold-soft">
              <span aria-hidden="true" className="h-[2px] w-10 bg-gold" />
              Academics
            </p>
            <h1 className="mt-4 max-w-[18ch] font-display text-4xl font-semibold leading-[1.03] text-white md:text-5xl xl:text-6xl">
              Departments
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
              Discover every teaching department at the University of Swat. Browse by name,
              explore degree programs, or jump straight into admissions.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                `${sorted.length} departments`,
                `${totalPrograms} programs`,
                `${faculties} faculties`,
              ].map((fact) => (
                <span
                  key={fact}
                  className="inline-flex items-center rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-xs text-white/90 backdrop-blur-sm"
                >
                  {fact}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={scrollToDirectory}
                className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Browse departments
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                href="/apply"
                className="inline-flex items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-pine"
              >
                Apply now
              </Link>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-5">
            {/* A-Z index */}
            <div className="w-full overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="mx-auto flex w-max items-center justify-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={() => chooseLetter(null)}
                aria-pressed={!letter}
                className={cn(
                  "h-8 rounded-full border px-3 text-[11px] font-semibold transition-all duration-200 hover:-translate-y-0.5 sm:h-9 sm:text-xs",
                  !letter
                    ? "border-gold-soft bg-gold-soft text-pine"
                    : "border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-pine"
                )}
              >
                All
              </button>
              {ALPHABET.map((letterKey) => {
                const count = letterCounts.get(letterKey) ?? 0;
                const isActive = letter === letterKey;
                return (
                  <button
                    key={letterKey}
                    type="button"
                    disabled={count === 0}
                    onClick={() => chooseLetter(isActive ? null : letterKey)}
                    aria-pressed={isActive}
                    aria-label={
                      count === 0
                        ? `No departments starting with ${letterKey}`
                        : `${count} department${count === 1 ? "" : "s"} starting with ${letterKey}`
                    }
                    className={cn(
                      "relative flex h-8 w-8 items-center justify-center rounded-[7px] border text-[11px] font-semibold transition-all duration-200 sm:h-9 sm:w-9 sm:text-xs",
                      count === 0 && "cursor-not-allowed border-white/10 text-white/25",
                      count > 0 &&
                        !isActive &&
                        "border-white/25 bg-white/10 text-white backdrop-blur-sm hover:-translate-y-0.5 hover:scale-105 hover:bg-white hover:text-pine",
                      isActive && "border-gold-soft bg-gold-soft text-pine"
                    )}
                  >
                    {letterKey}
                  </button>
                );
              })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Directory */}
      <section
        id="directory"
        ref={directoryRef}
        className="scroll-mt-[190px] py-12 lg:py-16"
      >
        <div className="site-container">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="mb-8"
          >
            <p className="eyebrow text-brand">
              <span aria-hidden="true" className="mr-3 inline-block h-[2px] w-10 bg-gold align-middle" />
              Directory
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-charcoal md:text-4xl">
              {letter ? `Departments starting with ${letter}` : "All departments"}
            </h2>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-7">
            {/* Sidebar filters */}
            <aside className="h-fit min-w-0">
              <div className="rounded-xl border border-line bg-white p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold text-charcoal">
                    <ListFilter aria-hidden="true" className="h-3.5 w-3.5 text-brand" />
                    Filters
                  </h3>
                  {isFiltered && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="text-[10px] font-semibold text-brand hover:underline"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {levelOptions.length > 0 && (
                  <fieldset className="mt-4 min-w-0">
                    <legend className="text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                      Study level
                    </legend>
                    <div className="mt-1.5 space-y-0.5">
                      {levelOptions.map(([value, count]) => {
                        const active = level === value;
                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setLevel(active ? null : value)}
                            aria-pressed={active}
                            className={filterButtonClass(active)}
                          >
                            <span className="min-w-0 flex-1 truncate">{value}</span>
                            <span className={filterCountClass(active)}>{count}</span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                <fieldset className="mt-4 min-w-0">
                  <legend className="text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                    Faculty
                  </legend>
                  <div className="nav-scroll mt-1.5 max-h-52 space-y-0.5 overflow-y-auto pr-1">
                    {facultyOptions.map(([value, count]) => {
                      const active = faculty === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setFaculty(active ? null : value)}
                          aria-pressed={active}
                          className={cn(filterButtonClass(active), "items-start")}
                        >
                          <span className="min-w-0 flex-1 line-clamp-2 leading-snug" title={value}>
                            {value}
                          </span>
                          <span className={cn(filterCountClass(active), "mt-0.5")}>{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="mt-4 border-t border-line pt-3">
                  <label
                    htmlFor="department-sort"
                    className="text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-soft"
                  >
                    Sort by
                  </label>
                  <select
                    id="department-sort"
                    value={sort}
                    onChange={(event) =>
                      setSort(event.target.value as "name" | "programs" | "faculty")
                    }
                    className="mt-1.5 h-8 w-full rounded-md border border-line bg-white px-2 text-[11px] text-charcoal outline-none focus:border-brand"
                  >
                    <option value="name">Name (A–Z)</option>
                    <option value="programs">Most programs</option>
                    <option value="faculty">Most faculty</option>
                  </select>
                </div>
              </div>
            </aside>

            {/* Main results */}
            <div className="min-w-0">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <label className="relative block w-full sm:max-w-sm">
                  <span className="sr-only">Search departments</span>
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search departments or faculty…"
                    className="h-10 w-full rounded-full border border-line bg-white pl-9 pr-9 text-sm text-charcoal outline-none transition-colors placeholder:text-ink-soft/70 focus:border-brand"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft transition-colors hover:text-brand"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </label>
                <p className="text-xs text-ink-soft" aria-live="polite">
                  Showing <span className="font-semibold text-charcoal">{visible.length}</span> of{" "}
                  {sorted.length} departments
                </p>
              </div>

              {visible.length > 0 ? (
                <motion.div
                  layout
                  className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
                >
                  <AnimatePresence mode="popLayout">
                    {visible.map((department, index) => {
                      const displayName = shortName(department.name);
                      return (
                        <motion.article
                          key={department.id}
                          layout
                          custom={index}
                          variants={tileVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-[0_18px_36px_-20px_rgba(10,47,36,0.35)]"
                        >
                          <Link
                            href={department.href}
                            aria-label={`Learn more about ${department.name}`}
                            className="absolute inset-0 z-[1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                          />

                          <div className="relative h-28 overflow-hidden bg-mist sm:h-32">
                            <Image
                              src={department.image}
                              alt={department.name}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-pine-deep/60 via-pine-deep/0 to-transparent"
                            />
                            <span className="absolute left-3 top-3 flex h-6 w-6 items-center justify-center rounded-md border border-white/25 bg-black/25 text-[10px] font-bold text-white backdrop-blur-sm">
                              {initialOf(department.name)}
                            </span>
                            <span
                              aria-hidden="true"
                              className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm transition-colors duration-300 group-hover:border-brand group-hover:bg-brand"
                            >
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
                            </span>
                          </div>

                          <div className="flex flex-1 flex-col p-4">
                            <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-charcoal transition-colors duration-300 group-hover:text-brand">
                              {displayName}
                            </h3>
                            <p className="mt-1 line-clamp-1 text-[11px] text-ink-soft">
                              {department.faculty}
                            </p>

                            <div className="mt-3 flex items-center gap-3 border-t border-line pt-2.5 text-[10px] font-medium text-ink-soft">
                              <span className="inline-flex items-center gap-1">
                                <GraduationCap aria-hidden="true" className="h-3 w-3 text-brand" />
                                {department.programs} programs
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Users aria-hidden="true" className="h-3 w-3 text-brand" />
                                {department.facultyMembers} faculty
                              </span>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-line bg-white px-6 py-14 text-center">
                  <p className="font-display text-xl font-semibold text-charcoal">
                    No departments match your filters
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">
                    Try another letter, faculty or search term.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand px-4 py-2 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                  >
                    Show all departments
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
