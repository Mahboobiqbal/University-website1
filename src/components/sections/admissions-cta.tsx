"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FileCheck2,
  GraduationCap,
  Microscope,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccentTitle } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

const ADMISSION_ROUTES = [
  {
    label: "Undergraduate",
    description: "BS programs",
    href: "/admissions/undergraduate",
    icon: GraduationCap,
  },
  {
    label: "Masters",
    description: "MS/MPhil programs",
    href: "/admissions/masters",
    icon: BookOpen,
  },
  {
    label: "PhD",
    description: "Doctoral programs",
    href: "/admissions/phd",
    icon: Microscope,
  },
  {
    label: "How to apply",
    description: "Admission process",
    href: "/admission-process",
    icon: FileCheck2,
  },
];

export function AdmissionsCtaSection() {
  const { language } = useLanguage();

  return (
    <section
      id="admissions"
      aria-labelledby="admissions-cta-heading"
      className="section-pad scroll-mt-36 relative isolate overflow-hidden bg-green text-white"
    >
      <Image
        src="/uos/campus-main.jpg"
        alt=""
        fill
        loading="lazy"
        sizes="100vw"
        className="object-cover opacity-20"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-green/90" />

      <div className="site-container relative">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
              <span aria-hidden="true" className="h-[2px] w-9 bg-gold" />
              {t(language, "Admissions")}
            </p>
            <h2
              id="admissions-cta-heading"
              className="mt-4 text-3xl font-bold leading-tight text-balance text-white sm:text-4xl"
            >
              <AccentTitle
                text={t(language, "Begin your journey at the University of Swat")}
                accentClassName="text-gold"
              />
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">
              {t(
                language,
                "Explore undergraduate, MS/MPhil and PhD routes, review the admission process and prepare your application with confidence."
              )}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/apply" variant="accent" size="lg">
                {t(language, "Apply Now")}
                <ArrowRight aria-hidden="true" size={17} />
              </Button>
              <Button href="/programs" variant="outline" size="lg">
                {t(language, "Explore Programs")}
                <ArrowUpRight aria-hidden="true" size={17} />
              </Button>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-white/60">
              {t(
                language,
                "Admission requirements, test requirements and deadlines are published in the current official notice."
              )}
            </p>
          </div>

          <div className="border-t border-white/15 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/65">
              {t(language, "Choose your path")}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {ADMISSION_ROUTES.map((route) => {
                const Icon = route.icon;
                return (
                  <Link
                    key={route.href}
                    href={route.href}
                    className="group flex items-start gap-3 rounded-xl border border-white/15 bg-white/[0.06] p-4 transition-colors hover:border-white/25 hover:bg-white/10"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gold">
                      <Icon aria-hidden="true" size={18} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-white">
                          {t(language, route.label)}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          size={14}
                          className="shrink-0 text-white/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                        />
                      </span>
                      <span className="mt-0.5 block text-xs text-white/60">
                        {t(language, route.description)}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
