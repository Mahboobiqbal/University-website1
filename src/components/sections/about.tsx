"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Building2, GraduationCap } from "lucide-react";
import { ABOUT } from "@/data/home";
import { AccentTitle } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export const AboutSection = () => {
  const { language } = useLanguage();

  return (
    <section id="about" className="section-pad scroll-mt-36 bg-white">
      <div className="site-container grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative mx-auto w-full max-w-[540px]"
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-lg">
              <Image src="/au-demo/about-1.jpg" alt={t(language, "University of Swat campus")} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
            </div>
            <div className="space-y-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image src="/au-demo/about-2.jpg" alt={t(language, "University of Swat students")} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image src="/au-demo/about-3.jpg" alt={t(language, "University of Swat campus life")} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-4 rounded-lg border border-line bg-surface px-5 py-4 shadow-lift">
            <div className="relative h-14 w-14 shrink-0">
              <Image src="/uos_logo.png" alt={t(language, "University of Swat Logo")} fill className="object-contain" sizes="56px" />
            </div>
            <div className="text-center">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">* 2010 EST *</div>
              <div className="text-sm font-medium text-charcoal">{t(language, "Years of Quality Education")}</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="lg:pl-4"
        >
          <p className="eyebrow mb-3 text-brand">
            {t(language, "About Us")}
          </p>
          <h2 className="text-h2 mb-5 font-bold leading-tight text-charcoal">
            <AccentTitle text={t(language, "Welcome to University of Swat")} />
          </h2>
          <p className="mb-8 max-w-2xl text-base leading-relaxed text-ink-soft">
            {t(language, ABOUT.intro)}
          </p>

          <div className="space-y-5">
            <div className="group flex gap-4 border-b border-gray-100 pb-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <GraduationCap size={22} />
              </span>
              <div>
                <h3 className="text-h4 font-semibold text-charcoal">{t(language, "Why University of Swat?")}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t(language, "University of Swat empowers you with quality education, practical skills, and a supportive academic community.")}</p>
              </div>
            </div>
            <div className="group flex gap-4 border-b border-gray-100 pb-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <Building2 size={22} />
              </span>
              <div>
                <h3 className="text-h4 font-semibold text-charcoal">{t(language, "Growth and Recognition")}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t(language, "From its establishment in 2010, the university has grown into a leading public-sector institution serving Swat and beyond.")}</p>
              </div>
            </div>
            <div className="group flex gap-4 pb-1">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <BookOpen size={22} />
              </span>
              <div>
                <h3 className="text-h4 font-semibold text-charcoal">{t(language, "Mission and Vision")}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t(language, "We are committed to quality education, research, and character-building for a better society.")}</p>
              </div>
            </div>
          </div>

          <Link
            href={ABOUT.href}
            className="btn-anim mt-8 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
          >
            {t(language, ABOUT.readMore)} <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};