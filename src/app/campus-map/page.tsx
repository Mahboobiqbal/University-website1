import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import { CampusMapLoader } from "@/components/maps/campus-map-loader";

export const metadata: Metadata = {
  title: "Interactive Campus Map | University of Swat",
  description:
    "Explore the University of Swat campus on an interactive map with departments, offices and facilities.",
};

export default function CampusMapPage() {
  return (
    <InnerPageLayout>
      <section className="bg-white px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Campus navigation
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-charcoal md:text-5xl">
            Interactive Campus Map
          </h1>
          <p className="mt-4 leading-7 text-ink-soft">
            Find departments, offices and student facilities on the Main Campus. Zoom, pan and
            switch between map, satellite and live Google views, or use the search and filters.
          </p>
        </div>

        <CampusMapLoader />

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href="/whisper-map"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
          >
            Open Whisper Map <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
          <p className="text-xs leading-relaxed text-ink-soft">
            Location coordinates were provided by the University of Swat project team from Google
            Maps. Basemap: &copy; OpenStreetMap contributors / Esri. Pins are indicative.
          </p>
        </div>
      </section>
    </InnerPageLayout>
  );
}
