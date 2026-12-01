"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { RESEARCH } from "@/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export const ResearchSection = () => {
  const { language } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const cardVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 72 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.75,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section className="section-pad bg-paper">
      <div className="mx-auto max-w-[1440px] px-4 lg:px-6">
        <SectionHeading
          eyebrow={t(language, "Research and innovation")}
          title={t(language, RESEARCH.heading)}
          description={t(language, RESEARCH.subtext)}
          className="mb-10 lg:mb-14"
        />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                delayChildren: prefersReducedMotion ? 0 : 0.08,
                staggerChildren: prefersReducedMotion ? 0 : 0.16,
              },
            },
          }}
        >
          {RESEARCH.cards.map((card) => (
            <motion.div
              key={card.id}
              variants={cardVariants}
            >
              <Link
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                className="group relative block aspect-[3/4] overflow-hidden rounded-lg border border-white/10 bg-green shadow-soft transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-lift motion-reduce:transition-none"
              >
                <Image
                  src={card.image}
                  alt={t(language, card.title)}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green/95 via-green/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="text-h3 font-semibold leading-snug text-white">
                    {t(language, card.title)}
                  </h3>
                  <span className="mt-2 block h-0.5 w-8 bg-white/70 transition-all duration-300 group-hover:w-14" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
