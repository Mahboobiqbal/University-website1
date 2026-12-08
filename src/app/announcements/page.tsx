import { Metadata } from "next";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import { AnnouncementsDirectory, type AnnouncementItem } from "@/components/announcements/announcements-directory";
import { ANNOUNCEMENTS } from "@/data/home";

export const metadata: Metadata = {
  title: "Announcements | University of Swat",
  description: "Official announcements, job notices, and tender updates from the University of Swat.",
};

export default function AnnouncementsPage() {
  const items: AnnouncementItem[] = [
    ...ANNOUNCEMENTS.announcements.map((item) => ({ ...item, category: "Announcement" as const })),
    ...ANNOUNCEMENTS.jobs.map((item) => ({ ...item, category: "Job" as const })),
    ...ANNOUNCEMENTS.tenders.map((item) => ({ ...item, category: "Tender" as const })),
  ];

  const counts = {
    announcements: ANNOUNCEMENTS.announcements.length,
    jobs: ANNOUNCEMENTS.jobs.length,
    tenders: ANNOUNCEMENTS.tenders.length,
  };

  return (
    <InnerPageLayout contentClassName="overflow-visible border-0 bg-transparent shadow-none sm:rounded-none">
      <section className="bg-[#17231d] text-white">
        <div className="site-container py-10 sm:py-12 lg:py-14">
          <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
            <span aria-hidden="true" className="h-px w-6 bg-gold" />
            Official notices
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Announcements
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Admission updates, career opportunities, and tender notices from the University of Swat.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85">
              {items.length} total notices
            </span>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85">
              {counts.announcements} announcements
            </span>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85">
              {counts.jobs} jobs
            </span>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85">
              {counts.tenders} tenders
            </span>
          </div>
        </div>
      </section>

      <div className="site-container py-8 lg:py-10">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
            Notice board
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold text-charcoal sm:text-2xl">
            Find the latest updates
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
            Search by keyword or filter by category to quickly find the notice you need.
          </p>
        </div>

        <AnnouncementsDirectory items={items} />
      </div>
    </InnerPageLayout>
  );
}
