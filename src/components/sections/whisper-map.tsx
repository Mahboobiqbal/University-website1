"use client";

import { CampusMapLoader } from "@/components/maps/campus-map-loader";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export function UniversityGuideMapSection() {
  const { language } = useLanguage();

  return (
    <section className="section-pad bg-paper">
      <div className="site-container">
        <SectionHeading
          eyebrow={t(language, "Campus navigation")}
          title={t(language, "University Guide Map")}
          description={t(
            language,
            "Find your campus, admissions office, department, faculty expert or student service quickly and easily."
          )}
          action={{ label: t(language, "Open Interactive Campus Map"), href: "/campus-map" }}
          className="mb-10 lg:mb-14"
        />

        <CampusMapLoader />
      </div>
    </section>
  );
}
