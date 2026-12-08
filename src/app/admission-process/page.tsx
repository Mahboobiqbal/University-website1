import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";

export const metadata: Metadata = { title: "Admissions | University of Swat" };

const steps = [
  ["01", "Explore Programs", "Review departments and academic pathways."],
  ["02", "Check Criteria", "Confirm level-specific eligibility and documents."],
  ["03", "Prepare Documents", "Download the checklist and prepare academic records, CNIC and photographs."],
  ["04", "Apply Online", "Complete the guided application journey through the official portal."],
  ["05", "Track Notices", "Follow merit lists and official fee announcements."],
  ["06", "Enroll", "Complete verification and fee submission through official channels."],
];

export default function AdmissionProcessPage() {
  return (
    <InnerPageLayout>
      <section className="bg-white px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="self-start lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              Admission roadmap
            </p>
            <h1 className="mt-3 text-4xl font-light text-charcoal md:text-5xl">Admissions</h1>
            <p className="mt-4 max-w-xl leading-7 text-gray-600">
              Follow the six-step journey from program discovery to enrollment.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/apply"
                className="inline-flex items-center gap-2 bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
              >
                Start Application
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <Link
                href="/admissions"
                className="border border-brand px-5 py-3 text-sm font-medium text-brand transition-colors hover:bg-brand/5"
              >
                View Admissions
              </Link>
            </div>
          </div>

          <div>
            <ol className="border-y border-[#ece9e1]">
              {steps.map(([number, title, text]) => (
                <li
                  key={number}
                  className="group flex gap-5 border-b border-[#ece9e1] py-5 last:border-b-0"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-[#d8d3c6] text-[11px] font-semibold text-brand transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    {number}
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-base font-semibold text-charcoal">{title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-xs leading-relaxed text-gray-500">
              Requirements, test details and deadlines are set by the current official admission
              notice for each program and study level.
            </p>
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}
