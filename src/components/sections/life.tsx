"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "next/link";
import { LIFE } from "@/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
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
    <section className="section-pad relative isolate overflow-hidden bg-green">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-[30rem] w-[30rem] rounded-full border-[5rem] border-white/[0.04]"
      />
      <div className="relative mx-auto max-w-[1440px] px-4 lg:px-6">
        <SectionHeading
          eyebrow={t(language, "Campus life")}
          title={t(language, LIFE.heading)}
          align="center"
          tone="light"
          className="mb-9 sm:mb-12"
        />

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
              className="relative aspect-[2/3] overflow-hidden rounded-lg border border-white/15 bg-black shadow-lift"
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
            className="inline-flex h-[52px] items-center justify-center rounded-lg border border-white bg-white px-8 text-sm font-semibold text-green transition-colors hover:bg-brand hover:text-white"
          >
            {t(language, LIFE.button.label)}
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
