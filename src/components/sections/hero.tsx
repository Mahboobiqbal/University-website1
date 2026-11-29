"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HERO } from "@/data/home";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

/**
 * Full-bleed hero using a real University of Swat lecture photograph.
 * A single static image (instead of a rotating carousel) keeps the message
 * clear, improves load time and guarantees a consistent first impression.
 */
export const Hero = () => {
  const { language } = useLanguage();

  return (
    <section className="relative flex min-h-[720px] h-[85svh] w-full items-center overflow-hidden bg-green">
      <div className="absolute inset-0 z-0">
        <Image
          src="/class-picture.jpg"
          alt={t(language, "University of Swat students in a lecture")}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Strong left scrim keeps white text readable over bright photographs */}
        <div className="absolute inset-0 bg-gradient-to-r from-green/90 via-green/50 to-green/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-green/70 via-transparent to-green/20" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-[720px] py-28 sm:py-32 xl:py-36"
        >
          <div className="mb-6 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-10 bg-gold sm:w-14" />
            <span className="text-eyebrow font-semibold uppercase text-white/90">
              {t(language, "University of Swat · Est. 2010")}
            </span>
          </div>

          <h1 className="font-heading text-display font-semibold tracking-[-0.03em] text-white">
            {t(language, HERO.headline)}
          </h1>

          <p className="mt-5 max-w-[620px] text-base font-normal leading-relaxed text-white/90 sm:text-lg">
            {t(language, HERO.subtext)}
          </p>

          <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Button href="/apply" variant="secondary" size="lg" className="justify-center">
              {t(language, "Apply Now")}
              <ArrowRight aria-hidden="true" size={17} />
            </Button>
            <Link
              href="/programs"
              className="inline-flex items-center justify-center rounded-lg border border-white/80 px-8 py-3 text-base font-medium text-white transition-colors hover:bg-white hover:text-green"
            >
              {t(language, "Explore Programs")}
            </Link>
          </div>
        </motion.div>
      </div>

      <Link
        href="#about"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white sm:flex"
      >
        {t(language, HERO.scroll)}
        <ChevronDown aria-hidden="true" size={16} />
      </Link>
    </section>
  );
};
