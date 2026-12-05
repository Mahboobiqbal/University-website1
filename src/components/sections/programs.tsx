"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, FlaskConical, GraduationCap } from "lucide-react";
import { PROGRAMS } from "@/data/home";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

const LEVEL_ICONS = [GraduationCap, BookOpen, FlaskConical];
const LEVEL_DESCRIPTIONS = [
  "BS and professional degree programs",
  "Advanced coursework and research",
  "Original research and scholarship",
];

export const ProgramsSection = () => {
  const { language } = useLanguage();

  return (
    <section className="section-pad overflow-hidden bg-white">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="relative order-2 lg:order-1"
          >
            <div
              aria-hidden="true"
              className="home-glow home-glow-gold -left-12 bottom-8 h-48 w-48"
            />
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-panel)] border border-line/70 shadow-lift">
              <Image
                src={PROGRAMS.image}
                alt={t(language, "Students learning at University of Swat")}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="surface-card absolute inset-x-4 bottom-4 grid grid-cols-2 gap-4 p-4 sm:inset-x-auto sm:left-5 sm:max-w-[300px]">
              <div>
                <p className="text-2xl font-semibold leading-none text-brand">22</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                  {t(language, "Teaching departments")}
                </p>
              </div>
              <div className="border-l border-line pl-4">
                <p className="text-2xl font-semibold leading-none text-brand">49</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                  {t(language, "Academic programs")}
                </p>
              </div>
            </div>
          </motion.div>

          <div className="order-1 min-w-0 lg:order-2">
            <SectionHeading
              eyebrow={t(language, "Academics")}
              title={t(language, PROGRAMS.heading)}
              description={t(language, PROGRAMS.subtext)}
              underline
              className="mb-7"
            />

            <div className="space-y-3">
              {PROGRAMS.buttons.map((button, index) => {
                const Icon = LEVEL_ICONS[index] ?? GraduationCap;
                return (
                  <Link
                    key={button.label}
                    href={button.href}
                    className="surface-card card-hover group flex items-center gap-4 p-4"
                  >
                    <span
                      className={`icon-tile ${
                        index === 1 ? "icon-tile-green" : index === 2 ? "icon-tile-gold" : "icon-tile-brand"
                      }`}
                    >
                      <Icon aria-hidden="true" size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-charcoal transition-colors group-hover:text-brand">
                        {t(language, button.label)}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-ink-soft">
                        {t(language, LEVEL_DESCRIPTIONS[index])}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      size={17}
                      className="shrink-0 text-ink-soft transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand"
                    />
                  </Link>
                );
              })}
            </div>

            <Button href={PROGRAMS.viewAll.href} variant="secondary" className="mt-6">
              {t(language, PROGRAMS.viewAll.label)}
              <ArrowRight aria-hidden="true" size={16} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
