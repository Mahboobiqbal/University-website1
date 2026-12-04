"use client";

import * as React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Counter } from "@/components/ui/counter";
import { AccentTitle } from "@/components/ui/section-heading";
import { STATS } from "@/data/home";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export const StatsSection = () => {
  const { language } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: prefersReducedMotion ? 0 : 0.08,
        staggerChildren: prefersReducedMotion ? 0 : 0.12,
      },
    },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.6, ease: "easeOut" },
    },
  };

  return (
    <section aria-label={t(language, STATS.subtext)} className="surface-blend section-pad bg-green text-white">
      <div className="site-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-white/60">{t(language, "University profile")}</p>
            <h2 className="text-h2 mt-3 font-bold text-white">
              <AccentTitle text={t(language, STATS.heading)} accentClassName="text-gold" />
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/70">
            {t(language, STATS.subtext)}
          </p>
        </div>

        <motion.dl
          className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/15 pt-10 sm:mt-12 lg:grid-cols-4 lg:gap-x-10"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {STATS.counters.map((stat) => (
            <motion.div key={stat.label} variants={itemVariants} className="flex flex-col-reverse">
              <dt className="mt-3 max-w-[12rem] text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                {t(language, stat.label)}
              </dt>
              <dd>
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};
