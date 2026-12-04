"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PROGRAMS } from "@/data/home";
import { AccentTitle } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export const ProgramsSection = () => {
  const { language } = useLanguage();
  return (
    <section className="section-pad bg-white">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
              <Image
                src={PROGRAMS.image}
                alt={t(language, "Students learning at University of Swat")}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:pl-8">
            <p className="eyebrow mb-3 text-brand">{t(language, "Academics")}</p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-h2 mb-4 font-bold text-charcoal"
            >
              <AccentTitle text={t(language, PROGRAMS.heading)} />
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mb-8 max-w-[520px] text-lg leading-relaxed text-ink-soft"
            >
              {t(language, PROGRAMS.subtext)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 max-w-[560px]"
            >
              {PROGRAMS.buttons.map((btn) => (
                <Link
                  key={btn.label}
                  href={btn.href}
                  className="btn-anim group inline-flex items-center justify-between gap-3 px-5 py-3.5 rounded-lg border border-brand text-brand text-sm font-medium hover:bg-brand hover:text-white transition-all duration-300"
                >
                  {t(language, btn.label)}
                  <ChevronRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Link
                href={PROGRAMS.viewAll.href}
                className="btn-anim inline-flex items-center justify-center px-10 py-3 rounded-lg border border-brand text-brand text-sm font-medium hover:bg-brand hover:text-white transition-all duration-300"
              >
                {t(language, PROGRAMS.viewAll.label)}
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
