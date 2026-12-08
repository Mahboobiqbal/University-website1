import Link from "next/link";
import { ArrowUpRight, Handshake } from "lucide-react";
import { FEATURED_PARTNERS, PARTNERS } from "@/data/partners";
import { SectionHeading } from "@/components/ui/section-heading";

function initials(name: string) {
  const acronym = name.match(/\(([A-Z&]{2,6})\)\s*$/)?.[1];
  if (acronym) return acronym;
  return name
    .replace(/[^A-Za-z ]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export function PartnersSection() {
  const featured = FEATURED_PARTNERS.map((name) => PARTNERS.find((p) => p.name === name)).filter(
    (partner): partner is (typeof PARTNERS)[number] => Boolean(partner)
  );

  const sectors = new Set(PARTNERS.map((partner) => partner.category)).size;
  const years = PARTNERS.map((partner) => Number(partner.since)).filter(Number.isFinite);
  const firstYear = Math.min(...years);
  const lastYear = Math.max(...years);

  const stats = [
    { value: `${PARTNERS.length}`, label: "Verified MoUs" },
    { value: `${sectors}`, label: "Partner sectors" },
    { value: `${firstYear}–${lastYear}`, label: "Portfolio span" },
  ];

  return (
    <section className="section-pad bg-paper">
      <div className="site-container">
        <SectionHeading
          eyebrow="Partnerships & MoUs"
          title="Trusted partners & collaborators"
          description="From banking and industry to research and community development — every partnership below is verified from the University of Swat's official ORIC portfolio and announcements."
          action={{ label: `View all ${PARTNERS.length} partners`, href: "/partners" }}
          className="mb-8 lg:mb-10"
        />

        <dl className="mb-8 grid grid-cols-3 divide-x divide-line border-y border-line py-5">
          {stats.map((stat) => (
            <div key={stat.label} className="px-2 text-center first:pl-0 last:pr-0">
              <dd className="text-2xl font-semibold tracking-tight text-charcoal lg:text-3xl">
                {stat.value}
              </dd>
              <dt className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {featured.map((partner) => (
            <Link
              key={partner.name}
              href="/partners"
              className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line/70 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-card-hover"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand/[0.07] text-[11px] font-bold tracking-wider text-brand ring-1 ring-brand/10">
                  {initials(partner.name)}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={15}
                  className="mt-1 shrink-0 text-ink-soft transition-colors group-hover:text-brand"
                />
              </div>
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand">
                {partner.category}
              </p>
              <h3 className="mt-1.5 line-clamp-2 text-[15px] font-semibold leading-snug text-charcoal transition-colors group-hover:text-brand">
                {partner.name}
              </h3>
              <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-soft">
                {partner.detail}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-line/60 pt-3 text-[11px] font-medium text-ink-soft">
                <span className="inline-flex items-center gap-1.5">
                  <Handshake aria-hidden="true" size={13} /> Since {partner.since}
                </span>
                <span className="text-brand">MoU</span>
              </div>
            </Link>
          ))}
        </div>

        <p className="mt-6 text-xs text-ink-soft">
          Source: Office of Research, Innovation &amp; Commercialization (ORIC), University of Swat
          — official MoU portfolio 2018–2024 and 2026 announcements.
        </p>
      </div>
    </section>
  );
}
