"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RESEARCH } from "@/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export const ResearchSection = () => {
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
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.55, ease: "easeOut" },
    },
  };

  return (
    <section className="section-pad bg-paper">
      <div className="site-container">
        <SectionHeading
          eyebrow={t(language, "Research and innovation")}
          title={t(language, RESEARCH.heading)}
          description={t(language, RESEARCH.subtext)}
          action={{ label: t(language, "Explore research"), href: "/research" }}
          actionClassName="glass-button-outline border-brand/30"
          className="mb-10 lg:mb-14"
        />

        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {RESEARCH.cards.map((card) => (
            <motion.div key={card.id} variants={cardVariants}>
              <Link
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                className="surface-card card-hover group flex h-full flex-col overflow-hidden"
              >
                <div className="home-media relative aspect-[4/3] rounded-none">
                  <Image
                    src={card.image}
                    alt={t(language, card.title)}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green/35 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                    {t(language, "Research & innovation")}
                  </p>
                  <h3 className="mt-2 line-clamp-3 text-base font-semibold leading-snug text-charcoal transition-colors group-hover:text-brand">
                    {t(language, card.title)}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-brand">
                    {t(language, "Learn more")}
                    <ArrowUpRight
                      aria-hidden="true"
                      size={14}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
