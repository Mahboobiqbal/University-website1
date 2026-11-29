import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import { PartnerDirectory } from "@/components/partners/partner-directory";
import { PARTNERS } from "@/data/partners";

export const metadata: Metadata = {
  title: "Partners & MoUs | University of Swat",
  description:
    "Verified academic, industry, government and community partners of the University of Swat from the official ORIC MoU portfolio.",
};

export default function PartnersPage() {
  return (
    <InnerPageLayout>
      <section className="bg-white px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Partnerships &amp; collaborations
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-charcoal md:text-5xl">
            Trusted Partners &amp; MoUs
          </h1>
          <p className="mt-4 leading-7 text-ink-soft">
            The University of Swat works with {PARTNERS.length} verified organisations across
            academia, industry, government, health and community development. Every entry is
            sourced from the official ORIC MoU portfolio or a university announcement.
          </p>
        </div>

        <PartnerDirectory />

        <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-line pt-6">
          <a
            href="https://uswat.edu.pk/wp-content/uploads/2025/01/MoU-Signed-Yearwise.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
          >
            Official ORIC MoU list (PDF) <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          <Link
            href="/research"
            className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-medium text-charcoal transition-colors hover:border-brand hover:text-brand"
          >
            Explore Research &amp; ORIC <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
    </InnerPageLayout>
  );
}
