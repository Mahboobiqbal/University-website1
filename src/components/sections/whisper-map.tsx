"use client";

import { CampusMapLoader } from "@/components/maps/campus-map-loader";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export function UniversityGuideMapSection() {
  const { language } = useLanguage();

  return (
    <section className="section-pad bg-paper px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          eyebrow={t(language, "Campus navigation")}
          title={t(language, "University Guide Map")}
          description={t(
            language,
            "Find your campus, admissions office, department, faculty expert or student service quickly and easily."
          )}
          action={{ label: t(language, "Open Interactive Campus Map"), href: "/campus-map" }}
          className="mb-8"
        />

        <CampusMapLoader />
      </div>
    </section>
  );
}
