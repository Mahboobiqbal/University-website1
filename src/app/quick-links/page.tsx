import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import { QUICK_LINKS, type QuickLink } from "@/data/quick-links";

export const metadata = {
  title: "Quick Links (A–Z) | University of Swat",
  description:
    "Find any page, office or service on the University of Swat website from one A–Z directory.",
};

interface QuickLinksPageProps {
  searchParams: Promise<{ letter?: string }>;
}

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function firstLetter(label: string) {
  return label.replace(/^[^A-Za-z]/, "").charAt(0).toUpperCase();
}

function LinkCard({ link }: { link: QuickLink }) {
  const external = Boolean(link.external);
  return (
    <a
      href={link.href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex min-h-[136px] flex-col justify-between rounded-lg border border-line bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_12px_30px_rgba(35,54,35,0.08)]"
    >
      <div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
          {link.category}
        </span>
        <h3 className="mt-2 text-base font-semibold leading-snug text-charcoal group-hover:text-brand">
          {link.label}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{link.description}</p>
      </div>
      <ArrowUpRight
        aria-hidden="true"
        size={16}
        className="mt-4 text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}

export default async function QuickLinksPage({ searchParams }: QuickLinksPageProps) {
  const { letter } = await searchParams;
  const selected = letter && /^[A-Z]$/i.test(letter) ? letter.toUpperCase() : undefined;

  const links = [...QUICK_LINKS]
    .filter((link) => !selected || firstLetter(link.label) === selected)
    .sort((a, b) => a.label.localeCompare(b.label));

  const grouped = LETTERS.map((char) => ({
    char,
    items: links.filter((link) => firstLetter(link.label) === char),
  })).filter((group) => group.items.length > 0);

  return (
    <InnerPageLayout>
      <section className="bg-white px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Find anything
          </p>
          <h1 className="mb-5 text-4xl font-semibold tracking-[-0.02em] text-charcoal">
            Quick Links (A–Z)
          </h1>
          <p className="max-w-2xl leading-relaxed text-ink-soft">
            New visitor? Search or jump by letter to open any page, office or service on the
            University of Swat portal. External links open the official university website.
          </p>
        </div>

        <nav aria-label="Filter links by letter" className="mb-10">
          <div className="flex flex-wrap gap-1.5">
            <Link
              href="/quick-links"
              aria-current={!selected ? "page" : undefined}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                !selected
                  ? "border-brand bg-brand text-white"
                  : "border-line text-ink-soft hover:border-brand hover:text-brand"
              }`}
            >
              All
            </Link>
            {LETTERS.map((char) => {
              const hasLinks = QUICK_LINKS.some((link) => firstLetter(link.label) === char);
              return (
                <Link
                  key={char}
                  href={`/quick-links?letter=${char}`}
                  aria-current={selected === char ? "page" : undefined}
                  aria-disabled={!hasLinks || undefined}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border text-sm font-medium transition-colors ${
                    selected === char
                      ? "border-brand bg-brand text-white"
                      : hasLinks
                        ? "border-line text-ink-soft hover:border-brand hover:text-brand"
                        : "cursor-not-allowed border-line text-gray-300"
                  }`}
                >
                  {char}
                </Link>
              );
            })}
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Showing <strong className="font-semibold text-charcoal">{links.length}</strong> links
            {selected ? ` starting with ${selected}` : " across the university"}.
          </p>
        </nav>

        <div className="space-y-12">
          {grouped.map((group) => (
            <section key={group.char} aria-labelledby={`letter-${group.char}`}>
              <h2
                id={`letter-${group.char}`}
                className="mb-5 border-b border-line pb-3 text-xl font-semibold text-charcoal"
              >
                Letter {group.char}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((link) => (
                  <LinkCard key={link.label} link={link} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </InnerPageLayout>
  );
}
