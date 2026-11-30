"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ALUMNI } from "@/data/home";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export const AlumniSection = () => {
  const { language } = useLanguage();
  const scrollerRef = React.useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.75, 280), behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-[#f7f7f5] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 lg:px-6">
        <div className="mb-10 flex flex-col gap-5 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              {t(language, ALUMNI.label)}
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              className="text-3xl font-light text-charcoal sm:text-4xl lg:text-5xl"
            >
              {t(language, ALUMNI.heading)}
            </motion.h2>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href={ALUMNI.cta.href}
              className="inline-flex items-center gap-2 border border-brand px-5 py-3 text-sm font-medium text-brand transition-colors hover:bg-brand hover:text-white"
            >
              {t(language, ALUMNI.cta.label)} <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label={t(language, "Previous alumni")}
              className="hidden h-11 w-11 items-center justify-center border border-gray-300 text-charcoal transition-colors hover:border-brand hover:text-brand sm:inline-flex"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label={t(language, "Next alumni")}
              className="hidden h-11 w-11 items-center justify-center border border-gray-300 text-charcoal transition-colors hover:border-brand hover:text-brand sm:inline-flex"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex gap-0 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {ALUMNI.stories.map((story, index) => (
            <motion.article
              key={story.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.04 }}
              className="group relative h-[420px] w-[280px] shrink-0 snap-start overflow-hidden border-r border-white/20 bg-[#233623] sm:w-[320px] lg:h-[460px] lg:w-[calc(100%/5)] lg:min-w-[260px]"
            >
              {story.image ? (
                <Image
                  src={story.image}
                  alt={t(language, story.name)}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 20vw"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-green-2 to-green text-6xl font-semibold text-white/90">
                  {story.initials ?? story.name.charAt(0)}
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#17231d]/90 via-[#17231d]/15 to-transparent transition-opacity duration-300 group-hover:opacity-0" />

              <div className="absolute inset-x-0 bottom-0 p-5 transition-all duration-300 group-hover:opacity-0 group-hover:translate-y-3">
                <h3 className="text-xl font-medium text-white">{t(language, story.name)}</h3>
                <p className="mt-1 text-sm text-white/75">{t(language, story.role)}</p>
              </div>

              <div className="absolute inset-0 flex flex-col justify-end bg-[#233623]/92 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:p-6">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="mb-4 h-8 w-8 fill-[#d79a97]">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-sm leading-relaxed text-white/90">{t(language, story.quote)}</p>
                {story.links && story.links.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {story.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-white/40 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-green"
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                )}
                <div className="mt-5 border-t border-white/20 pt-4">
                  <h3 className="text-lg font-medium text-white">{t(language, story.name)}</h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#d79a97]">{t(language, story.role)}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
