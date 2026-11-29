"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CampusMapLoader } from "@/components/maps/campus-map-loader";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export function UniversityGuideMapSection() {
  const { language } = useLanguage();

  return (
    <section className="bg-paper px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              {t(language, "Campus navigation")}
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-charcoal md:text-4xl">
              {t(language, "University Guide Map")}
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
              {t(
                language,
                "Find your campus, admissions office, department, faculty expert or student service quickly and easily."
              )}
            </p>
          </div>
          <Link
            href="/campus-map"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-brand px-5 py-3 text-sm font-medium text-brand transition-colors hover:bg-brand hover:text-white"
          >
            {t(language, "Open Interactive Campus Map")}
            <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>

        <CampusMapLoader />
      </div>
    </section>
  );
}
