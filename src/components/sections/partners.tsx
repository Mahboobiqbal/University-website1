import { ArrowUpRight, Handshake } from "lucide-react";
import { FEATURED_PARTNERS, PARTNERS } from "@/data/partners";
import { SectionHeading } from "@/components/ui/section-heading";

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
    <section className="section-pad bg-paper">
      <div className="site-container">
        <SectionHeading
          eyebrow="Partnerships & MoUs"
          title="Trusted partners & collaborators"
          description="From banking and industry to research and community development — every partnership below is verified from the University of Swat's official ORIC portfolio and announcements."
          action={{ label: `View all ${PARTNERS.length} partners`, href: "/partners" }}
          actionClassName="glass-button-outline border-brand/35"
          className="mb-10 lg:mb-14"
        />

        <div className="card-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((partner) => (
            <a
              key={partner.name}
              href={partner.source}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card card-hover group flex flex-col p-5"
            >
              <span className="icon-tile icon-tile-green text-sm font-semibold">
                {initials(partner.name)}
              </span>
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand">
                {partner.category}
              </p>
              <h3 className="mt-1.5 text-base font-semibold leading-snug text-charcoal group-hover:text-brand">
                {partner.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{partner.detail}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-brand">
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
