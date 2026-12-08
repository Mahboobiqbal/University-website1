"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FOOTER_BADGE } from "@/data/home";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

const BADGE_LOGOS: Record<string, string> = {
  HEC: "/uos/offices/hec-logo.webp",
  QEC: "/uos/offices/qec.jpeg",
};

export const RankingSection = () => {
  const { language } = useLanguage();

  const items = [
    {
      label: "Public sector university",
      value: "UOS",
      caption: "University of Swat",
      logo: FOOTER_BADGE.image,
      alt: "University of Swat logo",
    },
    ...FOOTER_BADGE.items.map((item) => ({
      ...item,
      logo: item.logo ?? BADGE_LOGOS[item.value],
      alt: `${item.value} logo`,
    })),
  ];

  return (
    <section
      aria-label={t(language, "Recognitions and affiliations")}
      className="border-y border-line bg-white"
    >
      <div className="site-container grid gap-8 py-9 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line lg:py-11">
        {items.map((item, index) => (
          <motion.div
            key={item.value}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: index * 0.08, duration: 0.5, ease: "easeOut" }}
            className={
              index === 0
                ? "flex items-center gap-4 sm:pr-8"
                : index === 1
                  ? "flex items-center gap-4 sm:px-8"
                  : "flex items-center gap-4 sm:pl-8"
            }
          >
            <span className="relative flex h-14 w-16 shrink-0 items-center justify-center">
              <Image
                src={item.logo}
                alt={t(language, item.alt)}
                fill
                className="object-contain"
                sizes="64px"
              />
            </span>
            <span className="min-w-0">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                {t(language, item.label)}
              </span>
              <span className="mt-1 block text-sm font-semibold leading-snug text-charcoal">
                {t(language, item.caption)}
              </span>
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
