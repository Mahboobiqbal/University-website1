"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Info, Search, X } from "lucide-react";

type Level = "Undergraduate" | "MS/MPhil" | "PhD";

export interface FeeRow {
  key: string;
  departmentId: string;
  departmentName: string;
  program: string;
  level: Level;
  admissionFee: string;
  perSemesterFee: string;
  annualFee: string;
  href: string;
}

const LEVELS: (Level | "All")[] = ["All", "Undergraduate", "MS/MPhil", "PhD"];

function badge(level: Level) {
  switch (level) {
    case "Undergraduate":
      return "bg-brand/10 text-brand";
    case "MS/MPhil":
      return "bg-green/10 text-green";
    case "PhD":
      return "bg-gold/20 text-[#7a5c12]";
  }
}

export function FeeStructureDirectory({ rows }: { rows: FeeRow[] }) {
  const [query, setQuery] = React.useState("");
  const [level, setLevel] = React.useState<Level | "All">("All");
  const [department, setDepartment] = React.useState("All");

  const departments = React.useMemo(
    () => ["All", ...Array.from(new Set(rows.map((row) => row.departmentName))).sort()],
    [rows]
  );

  const filtered = React.useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (level !== "All" && row.level !== level) return false;
      if (department !== "All" && row.departmentName !== department) return false;
      if (
        normalized &&
        !`${row.program} ${row.departmentName} ${row.level}`.toLowerCase().includes(normalized)
      ) {
        return false;
      }
      return true;
    });
  }, [rows, query, level, department]);

  const counts = React.useMemo(() => {
    const base = {
      All: rows.length,
      Undergraduate: 0,
      "MS/MPhil": 0,
      PhD: 0,
    } as Record<Level | "All", number>;
    rows.forEach((row) => {
      base[row.level] += 1;
    });
    return base;
  }, [rows]);

  const clear = () => {
    setQuery("");
    setLevel("All");
    setDepartment("All");
  };

  const hasFilters = query.trim() || level !== "All" || department !== "All";

  return (
    <section className="bg-white px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      <div className="mx-auto max-w-[var(--site-max)]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
          Admissions information
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
          Fee structure
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
          Indicative semester and annual fees for each program. Confirm the latest challan and
          notification with the Directorate of Admissions or Treasurer&apos;s Office before payment.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {LEVELS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setLevel(item)}
              aria-pressed={level === item}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                level === item
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-white text-ink-soft hover:border-brand/40 hover:text-brand"
              }`}
            >
              {item}
              <span className={level === item ? "text-white/70" : "text-ink-soft/70"}>
                {counts[item]}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-[minmax(0,1fr)_280px_auto] md:items-end">
          <label className="block">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
              Search
            </span>
            <div className="relative mt-1.5">
              <Search
                aria-hidden="true"
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search program or department…"
                className="h-10 w-full rounded-lg border border-line bg-white pl-9 pr-9 text-sm text-charcoal outline-none transition-colors placeholder:text-ink-soft/70 focus:border-brand"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft hover:text-brand"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          </label>

          <label className="block">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
              Department
            </span>
            <select
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              className="mt-1.5 h-10 w-full rounded-lg border border-line bg-white px-3 text-sm text-charcoal outline-none focus:border-brand"
            >
              {departments.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All departments" : item}
                </option>
              ))}
            </select>
          </label>

          <div className="flex items-center justify-between gap-3 md:justify-end md:pb-2">
            <p className="text-xs text-ink-soft">
              <span className="font-semibold text-charcoal">{filtered.length}</span> programs
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clear}
                className="text-xs font-semibold text-brand hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-line bg-paper/50 px-4 py-3 text-xs leading-relaxed text-ink-soft">
          <Info aria-hidden="true" size={15} className="mt-0.5 shrink-0 text-brand" />
          <p>
            Figures shown are indicative and may change by session or campus. The official
            notification and challan from the University are the final authority.
          </p>
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border border-line">
          <table className="min-w-[760px] w-full text-left text-sm">
            <thead className="bg-paper text-[10px] uppercase tracking-[0.1em] text-ink-soft">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Program</th>
                <th scope="col" className="px-4 py-3 font-semibold">Department</th>
                <th scope="col" className="px-4 py-3 font-semibold">Level</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Admission</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Per semester</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Annual</th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  <span className="sr-only">Details</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((row) => (
                <tr key={row.key} className="transition-colors hover:bg-paper/50">
                  <td className="px-4 py-3 font-medium text-charcoal">{row.program}</td>
                  <td className="px-4 py-3 text-ink-soft">{row.departmentName}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${badge(
                        row.level
                      )}`}
                    >
                      {row.level}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-ink-soft">
                    {row.admissionFee}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-ink-soft">
                    {row.perSemesterFee}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums font-medium text-charcoal">
                    {row.annualFee}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={row.href}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:text-brand-hover"
                    >
                      View
                      <ArrowUpRight aria-hidden="true" size={13} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="mt-6 rounded-xl border border-dashed border-line px-6 py-10 text-center">
            <p className="text-sm font-medium text-charcoal">No programs match your filters.</p>
            <p className="mt-1 text-sm text-ink-soft">Try a different program, level or department.</p>
            <button
              type="button"
              onClick={clear}
              className="mt-4 text-sm font-semibold text-brand hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
