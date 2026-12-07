import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import { searchSiteContent } from "@/lib/site-search";
import { withHighlightQuery } from "@/lib/search-query";

export const metadata = {
  title: "Search | University of Swat",
  description: "Search University of Swat departments, programs, news, and website sections.",
};

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const results = searchSiteContent(query);

  return (
    <InnerPageLayout>
      <section className="bg-white px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-9 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Find your way
          </p>
          <h1 className="mb-4 text-4xl font-light text-charcoal text-balance md:text-5xl">
            Search the University of Swat
          </h1>
          <p className="leading-relaxed text-gray-600">
            Search across the University website, including programmes, courses, departments, staff, admissions,
            services, events, and notices.
          </p>
        </div>
        <form action="/search" method="get" role="search" className="mb-10 flex max-w-3xl gap-3">
          <label htmlFor="site-search" className="sr-only">
            Search keywords
          </label>
          <div className="flex min-w-0 flex-1 items-center gap-3 border border-gray-300 px-4 focus-within:border-brand">
            <Search aria-hidden="true" size={19} className="shrink-0 text-gray-400" />
            <input
              id="site-search"
              name="q"
              type="search"
              defaultValue={query}
              placeholder="Search departments, programs, news..."
              className="min-w-0 flex-1 bg-transparent py-3.5 text-sm text-charcoal outline-none placeholder:text-gray-400"
            />
          </div>
          <button
            type="submit"
            className="bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
          >
            Search
          </button>
        </form>

        {query ? (
          <div className="max-w-4xl">
            <p className="mb-5 text-sm text-gray-500">
              {results.length} result{results.length === 1 ? "" : "s"} for{" "}
              <span className="font-medium text-charcoal">{query}</span>
            </p>
            {results.length > 0 ? (
              <ul className="divide-y divide-gray-200 border-y border-gray-200">
                {results.map((result) => (
                  <li key={`${result.category}-${result.href}-${result.title}`}>
                    <Link
                      href={withHighlightQuery(result.href, query)}
                      className="group flex items-start justify-between gap-5 py-5"
                    >
                      <span>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                          {result.category}
                        </span>
                        <span className="mt-1 block font-medium text-charcoal transition-colors group-hover:text-brand">
                          {result.title}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-gray-500">
                          {result.description}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        size={18}
                        className="mt-3 shrink-0 text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="border border-gray-200 bg-[#f7f7f5] p-6">
                <h2 className="font-medium text-charcoal">No matching pages found</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Try another keyword, or browse all{" "}
                  <Link href="/departments" className="font-medium text-brand hover:underline">
                    departments
                  </Link>{" "}
                  and{" "}
                  <Link href="/programs" className="font-medium text-brand hover:underline">
                    programs
                  </Link>
                  .
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-3xl border-l-2 border-brand bg-[#f7f7f5] p-5 text-sm leading-relaxed text-gray-600">
            Enter any name, subject, programme, course, fee, staff member, office, service, event, or keyword to search
            University of Swat website content.
          </div>
        )}
      </section>
    </InnerPageLayout>
  );
}
