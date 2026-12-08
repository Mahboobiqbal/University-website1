"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { FlaskConical, GraduationCap, HandCoins, UsersRound } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { WHY_CHOOSE } from "@/data/home";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

const ITEM_ICONS = [GraduationCap, FlaskConical, HandCoins, UsersRound];
const ITEM_TILES = [
  "bg-brand text-white",
  "bg-green text-white",
  "bg-gold text-charcoal",
  "bg-brand text-white",
];

export function WhyChooseSection() {
  const { language } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: prefersReducedMotion ? 0 : 0.08,
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="why-swat" className="section-pad relative isolate overflow-hidden bg-[#eef3ee]">
      <div
        aria-hidden="true"
        className="home-glow home-glow-gold -right-24 top-12 h-64 w-64"
      />
      <div
        aria-hidden="true"
        className="home-glow home-glow-brand -left-24 bottom-0 h-72 w-72"
      />
      <div className="site-container relative">
        <SectionHeading
          eyebrow={t(language, "The Swat experience")}
          title={t(language, WHY_CHOOSE.heading)}
          description={t(language, WHY_CHOOSE.subtext)}
          align="center"
          underline
          className="mb-10 lg:mb-14"
        />

        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={containerVariants}
        >
          {WHY_CHOOSE.items.map((item, index) => {
            const Icon = ITEM_ICONS[index] ?? GraduationCap;
            return (
              <motion.article
                key={item.label}
                variants={itemVariants}
                className="surface-card card-hover flex h-full flex-col p-6"
              >
                <span className={`icon-tile shadow-none ${ITEM_TILES[index] ?? "bg-brand text-white"}`}>
                  <Icon aria-hidden="true" size={21} />
                </span>
                <h3 className="mt-5 text-lg font-semibold leading-snug text-charcoal">
                  {t(language, item.label)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {t(language, item.description)}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
