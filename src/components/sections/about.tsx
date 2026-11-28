"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Building2, GraduationCap } from "lucide-react";
import { ABOUT } from "@/data/home";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export const AboutSection = () => {
  const { language } = useLanguage();

  return (
    <section id="about" className="scroll-mt-36 bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-4 lg:grid-cols-2 lg:px-6">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative mx-auto w-full max-w-[620px]"
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="relative mt-10 aspect-[3/4] overflow-hidden">
              <Image src="/au-demo/about-1.jpg" alt={t(language, "University of Swat campus")} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
            </div>
            <div className="space-y-4">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src="/au-demo/about-2.jpg" alt={t(language, "University of Swat students")} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src="/au-demo/about-3.jpg" alt={t(language, "University of Swat campus life")} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-4 rounded-md border border-gray-200 bg-white px-5 py-4 shadow-lg">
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
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {t(language, "About Us")}
          </p>
          <h2 className="mb-5 text-4xl font-light leading-tight text-charcoal md:text-5xl">
            {t(language, "Welcome to University of Swat")}
          </h2>
          <p className="mb-8 max-w-2xl text-base leading-relaxed text-gray-600">
            {t(language, ABOUT.intro)}
          </p>

          <div className="space-y-5">
            <div className="group flex gap-4 border-b border-gray-100 pb-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <GraduationCap size={22} />
              </span>
              <div>
                <h3 className="text-lg font-medium text-charcoal">{t(language, "Why University of Swat?")}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{t(language, "University of Swat empowers you with quality education, practical skills, and a supportive academic community.")}</p>
              </div>
            </div>
            <div className="group flex gap-4 border-b border-gray-100 pb-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <Building2 size={22} />
              </span>
              <div>
                <h3 className="text-lg font-medium text-charcoal">{t(language, "Growth and Recognition")}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{t(language, "From its establishment in 2010, the university has grown into a leading public-sector institution serving Swat and beyond.")}</p>
              </div>
            </div>
            <div className="group flex gap-4 pb-1">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <BookOpen size={22} />
              </span>
              <div>
                <h3 className="text-lg font-medium text-charcoal">{t(language, "Mission and Vision")}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{t(language, "We are committed to quality education, research, and character-building for a better society.")}</p>
              </div>
            </div>
          </div>

          <Link
            href={ABOUT.href}
            className="mt-8 inline-flex items-center gap-2 bg-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
          >
            {t(language, ABOUT.readMore)} <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};