"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "next/link";
import { LIFE } from "@/data/home";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export const LifeSection = () => {
  const { language } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: prefersReducedMotion ? 0 : 0.08,
        staggerChildren: prefersReducedMotion ? 0 : 0.14,
      },
    },
  };
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.65,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#faf9f1] py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-[30rem] w-[30rem] rounded-full border-[5rem] border-brand/[0.035]"
      />
      <div className="relative mx-auto max-w-[1280px] px-4 lg:px-6">
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: "easeOut" }}
          className="mb-9 text-center sm:mb-12"
        >
          <span aria-hidden="true" className="mx-auto mb-5 block h-1 w-12 skew-x-[-30deg] bg-brand/50" />
          <h2 className="text-3xl font-semibold uppercase tracking-[0.04em] text-brand sm:text-4xl">
            {t(language, LIFE.heading)}
          </h2>
        </motion.header>

        <motion.div
          className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-7"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={containerVariants}
        >
          {LIFE.videos.map((video) => (
            <motion.article
              key={video.id}
              variants={cardVariants}
              className="relative aspect-[2/3] overflow-hidden border-2 border-[#d6c77e] bg-black shadow-[0_8px_24px_rgba(34,44,28,0.18)]"
            >
              <iframe
                title={t(language, video.title)}
                src={`https://www.tiktok.com/player/v1/${video.id}?autoplay=0&muted=1&description=0&music_info=0`}
                allow="encrypted-media; fullscreen; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 h-full w-full border-0"
              />
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : 0.2 }}
          className="mt-9 text-center sm:mt-12"
        >
          <Link
            href={LIFE.button.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border border-brand/70 bg-[#e8dfb5] px-8 py-3 text-sm font-medium text-charcoal shadow-sm transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {t(language, LIFE.button.label)}
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
