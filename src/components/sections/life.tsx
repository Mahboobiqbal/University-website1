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
    <section className="section-pad bg-paper">
      <div className="site-container">
        <SectionHeading
          eyebrow={t(language, "Campus life")}
          title={t(language, LIFE.heading)}
          align="center"
          tone="dark"
          className="mb-10 lg:mb-14"
        />

        <motion.div
          className="card-grid mx-auto grid max-w-[1100px] grid-cols-2 lg:grid-cols-4"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={containerVariants}
        >
          {LIFE.videos.map((video) => (
            <motion.article
              key={video.id}
              variants={cardVariants}
              className="relative aspect-[3/4] overflow-hidden rounded-lg border border-line bg-black shadow-soft"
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
          className="mt-8 text-center sm:mt-10"
        >
          <Link
            href={LIFE.button.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-anim inline-flex h-11 items-center justify-center rounded-lg bg-brand px-6 text-[13px] font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            {t(language, LIFE.button.label)}
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
