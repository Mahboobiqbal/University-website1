import Link from "next/link";
import { ArrowUpRight, Handshake } from "lucide-react";
import { FEATURED_PARTNERS, PARTNERS } from "@/data/partners";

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

export function PartnersSection() {
  const featured = FEATURED_PARTNERS.map((name) => PARTNERS.find((p) => p.name === name)).filter(
    (partner): partner is (typeof PARTNERS)[number] => Boolean(partner)
  );

  return (
    <section className="bg-white px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Partnerships &amp; MoUs
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-charcoal md:text-4xl">
              Trusted partners &amp; collaborators
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
              From banking and industry to research and community development — every partnership
              below is verified from the University of Swat&apos;s official ORIC portfolio and
              announcements.
            </p>
          </div>
          <Link
            href="/partners"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-brand px-5 py-3 text-sm font-medium text-brand transition-colors hover:bg-brand hover:text-white"
          >
            View all {PARTNERS.length} partners <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((partner) => (
            <a
              key={partner.name}
              href={partner.source}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-lg border border-line bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_12px_30px_rgba(35,54,35,0.08)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-green text-sm font-semibold text-white">
                {initials(partner.name)}
              </span>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand">
                {partner.category}
              </p>
              <h3 className="mt-1.5 text-sm font-semibold leading-snug text-charcoal group-hover:text-brand">
                {partner.name}
              </h3>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-soft">{partner.detail}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-brand">
                <Handshake aria-hidden="true" size={14} /> Since {partner.since}
                <ArrowUpRight aria-hidden="true" size={13} />
              </span>
            </a>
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
