"use client";

import * as React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Counter } from "@/components/ui/counter";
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
        staggerChildren: prefersReducedMotion ? 0 : 0.16,
      },
    },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 64 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      aria-label={t(language, STATS.subtext)}
      className="bg-[#f5f4e9] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
        <motion.div
          className="grid grid-cols-2 gap-y-8 sm:gap-y-12 lg:grid-cols-4 lg:gap-y-0"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={containerVariants}
        >
          {STATS.counters.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="relative flex min-h-40 flex-col items-center justify-center px-2 py-6 text-center sm:px-5 lg:min-h-56"
            >
              <Counter
                value={stat.value}
                suffix={stat.suffix}
                label={t(language, stat.label)}
              />
              {index < STATS.counters.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`absolute right-0 top-1/2 h-14 w-px -translate-y-1/2 rotate-[35deg] bg-brand/25 ${
                    index % 2 === 0 ? "block" : "hidden"
                  } lg:block`}
                />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
