"use client";

import * as React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { VC_MESSAGE } from "@/data/home";
import { AccentTitle } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export const VCMessageSection = () => {
  const { language } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const copyVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.09,
        delayChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  };

  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.55, ease: "easeOut" },
    },
  };

  const portraitVariants: Variants = {
    hidden: { opacity: 0, x: prefersReducedMotion ? 0 : 48 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.8,
        ease: "easeOut",
        delay: prefersReducedMotion ? 0 : 0.15,
      },
    },
  };

  return (
    <section className="overflow-hidden bg-brand-hover text-white">
      <div className="grid lg:min-h-[340px] lg:grid-cols-[58%_42%]">
        <motion.div
          variants={copyVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="vc-panel-blend relative flex items-center px-6 py-6 sm:px-10 sm:py-7 lg:px-[clamp(3rem,7vw,7rem)] lg:py-8"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 30%, #fff 0 1px, transparent 1.5px)",
              backgroundSize: "34px 34px",
            }}
          />
          <div className="relative max-w-[620px]">
            <motion.p
              variants={fadeUpVariants}
              className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-white/70 sm:text-sm"
            >
              {t(language, "Vice Chancellor's Message")}
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="text-h2 mb-3 font-bold leading-tight"
            >
              <AccentTitle
                text={t(language, VC_MESSAGE.heading)}
                accentClassName="text-gold"
              />
            </motion.h2>
            <motion.p
              variants={fadeUpVariants}
              className="line-clamp-3 max-w-[580px] text-sm leading-relaxed text-white/85 sm:text-base"
            >
              {t(language, VC_MESSAGE.excerpt)}
            </motion.p>
            <motion.div
              variants={fadeUpVariants}
              className="mt-4 border-l-2 border-white/60 pl-4"
            >
              <p className="text-base font-semibold uppercase leading-tight">{t(language, VC_MESSAGE.name)}</p>
              <p className="mt-1 text-xs text-white/65 sm:text-sm">{t(language, VC_MESSAGE.title)}</p>
            </motion.div>
            <motion.div variants={fadeUpVariants} className="mt-4">
              <Link
                href={VC_MESSAGE.href}
                className="btn-anim group/link inline-flex items-center gap-2 rounded-md border-b border-white/60 pb-1 text-sm font-medium text-white transition-colors hover:text-white/75"
              >
                {t(language, VC_MESSAGE.readMore)}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover/link:translate-x-1"
                >
                  →
                </span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
        <motion.div
          variants={portraitVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="group relative h-[200px] overflow-hidden bg-brand-hover sm:h-[260px] lg:h-auto lg:min-h-full"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { scale: 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.035 }}
            transition={{ duration: prefersReducedMotion ? 0 : 1.4, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={VC_MESSAGE.portrait}
              alt={t(language, VC_MESSAGE.name)}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-[center_25%]"
              priority
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-28 bg-gradient-to-r from-brand-hover via-brand-hover/45 to-transparent lg:block rtl:hidden"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-28 bg-gradient-to-l from-brand-hover via-brand-hover/45 to-transparent lg:block ltr:hidden"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-brand-hover to-transparent lg:hidden"
          />
        </motion.div>
      </div>
    </section>
  );
};
