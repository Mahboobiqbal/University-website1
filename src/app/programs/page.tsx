import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import { getAllPrograms } from "@/data/departments";

export const metadata = {
  title: "Academic Programs | University of Swat",
  description:
    "Explore undergraduate, MS/MPhil, and doctoral degree programs offered by the University of Swat's academic departments.",
};

interface ProgramsPageProps {
  searchParams: Promise<{ level?: string; q?: string }>;
}

const LEVEL_LABELS: Record<string, string> = {
  undergraduate: "Undergraduate",
  "ms-mphil": "MS/MPhil",
  phd: "PhD",
};

const LEVEL_BADGES: Record<string, string> = {
  Undergraduate: "bg-brand text-white",
  "MS/MPhil": "bg-green text-white",
  PhD: "bg-gold text-charcoal",
};

export default async function ProgramsPage({ searchParams }: ProgramsPageProps) {
  const { level, q } = await searchParams;
  const query = (q ?? "").trim();
  const selectedLevel = level ? LEVEL_LABELS[level.toLowerCase()] : undefined;

  const allPrograms = getAllPrograms();
  const programs = allPrograms.filter((program) => {
    if (selectedLevel && program.level !== selectedLevel) return false;
    if (
      query &&
      !`${program.name} ${program.departmentName}`.toLowerCase().includes(query.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const departmentCount = new Set(allPrograms.map((program) => program.departmentId)).size;
  const withQuery = (href: string) =>
    query ? `${href}${href.includes("?") ? "&" : "?"}q=${encodeURIComponent(query)}` : href;

  const filters = [
    { label: "All programs", href: "/programs", value: undefined },
    { label: "Undergraduate", href: "/programs?level=undergraduate", value: "Undergraduate" },
    { label: "MS/MPhil", href: "/programs?level=ms-mphil", value: "MS/MPhil" },
    { label: "PhD", href: "/programs?level=phd", value: "PhD" },
  ].map((filter) => ({
    ...filter,
    href: withQuery(filter.href),
    count: filter.value
      ? allPrograms.filter((program) => program.level === filter.value).length
      : allPrograms.length,
  }));

  return (
    <InnerPageLayout>
      <section className="bg-white px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Academics
          </p>
          <h1 className="mb-5 text-4xl font-light text-charcoal text-balance md:text-5xl">
            Academic Programs
          </h1>
          <p className="max-w-2xl leading-relaxed text-gray-600">
            Every degree program at the University of Swat in one place. Search by name, filter by
            study level, or open a program to see its curriculum and admission details.
          </p>
          <p className="mt-4 text-sm text-gray-500">
            <span className="font-semibold text-charcoal">{allPrograms.length}</span> programs across{" "}
            <span className="font-semibold text-charcoal">{departmentCount}</span> departments and{" "}
            <span className="font-semibold text-charcoal">3</span> study levels
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Filter programs by study level" className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const active = selectedLevel === filter.value;
              return (
                <Link
                  key={filter.label}
                  href={filter.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center gap-2 border px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "border-brand bg-brand text-white"
                      : "border-gray-200 text-gray-600 hover:border-brand hover:text-brand"
                  }`}
                >
                  {filter.label}
                  <span
                    className={`text-[11px] font-semibold ${
                      active ? "text-white/70" : "text-gray-400"
                    }`}
                  >
                    {filter.count}
                  </span>
                </Link>
              );
            })}
          </nav>

          <form action="/programs" method="get" role="search" className="flex w-full max-w-md gap-2">
            {level ? <input type="hidden" name="level" value={level} /> : null}
            <label htmlFor="program-search" className="sr-only">
              Search programs
            </label>
            <div className="relative flex-1">
              <Search
                aria-hidden="true"
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                id="program-search"
                name="q"
                type="search"
                defaultValue={query}
                placeholder="Search program or department"
                className="h-10 w-full border border-gray-200 bg-white pl-9 pr-3 text-sm text-charcoal outline-none placeholder:text-gray-400 focus:border-brand"
              />
            </div>
            <button
              type="submit"
              className="h-10 bg-charcoal px-4 text-sm font-medium text-white transition-colors hover:bg-brand"
            >
              Search
            </button>
          </form>
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500">
          <span>
            Showing <span className="font-semibold text-charcoal">{programs.length}</span> of{" "}
            {allPrograms.length} programs
            {selectedLevel ? ` · ${selectedLevel}` : ""}
            {query ? ` · matching “${query}”` : ""}
          </span>
          {(selectedLevel || query) && (
            <Link href="/programs" className="font-medium text-brand underline underline-offset-4">
              Clear filters
            </Link>
          )}
        </div>

        {programs.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <Link
                key={`${program.departmentId}-${program.slug}`}
                href={program.href}
                className="group flex min-h-40 flex-col justify-between border border-gray-200 bg-white p-5 transition-all duration-300 hover:border-brand hover:shadow-[0_12px_30px_rgba(35,54,35,0.08)]"
              >
                <div>
                  <span
                    className={`inline-block px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                      LEVEL_BADGES[program.level] ?? "bg-brand/10 text-brand"
                    }`}
                  >
                    {program.level}
                  </span>
                  <h2 className="mt-3 text-lg font-medium leading-snug text-charcoal transition-colors group-hover:text-brand">
                    {program.name}
                  </h2>
                  <p className="mt-2 text-sm text-gray-500">{program.departmentName}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand">
                  View program
                  <ArrowUpRight
                    aria-hidden="true"
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="border border-gray-200 bg-[#f7f7f5] p-6 text-gray-600">
            <p className="font-medium text-charcoal">No programs match your search.</p>
            <p className="mt-1 text-sm">
              Try a different keyword or{" "}
              <Link href="/programs" className="text-brand underline underline-offset-4">
                browse all programs
              </Link>
              . You can also contact the relevant department for help.
            </p>
          </div>
        )}
      </section>
    </InnerPageLayout>
  );
}
