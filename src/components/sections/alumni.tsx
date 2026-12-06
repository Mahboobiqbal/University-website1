"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ALUMNI } from "@/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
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
    <section className="section-pad overflow-hidden bg-paper">
      <div className="site-container">
        <SectionHeading
          eyebrow={t(language, ALUMNI.label)}
          title={t(language, ALUMNI.heading)}
          action={{ label: t(language, ALUMNI.cta.label), href: ALUMNI.cta.href }}
          actionClassName="glass-button-outline border-brand/35"
          className="mb-10 lg:mb-14"
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label={t(language, "Previous alumni")}
              className="surface-card hidden h-11 w-11 items-center justify-center rounded-full text-charcoal transition-colors hover:border-brand hover:text-brand sm:inline-flex"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label={t(language, "Next alumni")}
              className="surface-card hidden h-11 w-11 items-center justify-center rounded-full text-charcoal transition-colors hover:border-brand hover:text-brand sm:inline-flex"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </SectionHeading>

        <div
          ref={scrollerRef}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {ALUMNI.stories.map((story, index) => (
            <motion.article
              key={story.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.04 }}
              className="group relative h-[340px] w-[240px] shrink-0 snap-start overflow-hidden rounded-[var(--radius-card)] border border-line/70 bg-green shadow-card transition-shadow duration-300 hover:shadow-card-hover sm:w-[270px] lg:h-[380px] lg:w-[calc(100%/5)] lg:min-w-[220px] perspective-[1200px]"
              style={{ perspective: 1200 }}
            >
              <div
                className="absolute inset-0 transition-transform duration-700 ease-out group-hover:[transform:rotateY(180deg)]"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="absolute inset-0 overflow-hidden rounded-[var(--radius-card)] bg-green backface-hidden">
                  {story.image ? (
                    <Image
                      src={story.image}
                      alt={t(language, story.name)}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 240px, (max-width: 1024px) 270px, 18vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-green-2 to-green text-6xl font-semibold text-white/90">
                      {story.initials ?? story.name.charAt(0)}
                    </div>
                  )}
                </div>

                <div className="glass-card-dark absolute inset-0 flex flex-col justify-end rounded-[var(--radius-card)] border border-white/15 bg-green/70 p-4 text-white backdrop-blur-lg sm:p-5 [transform:rotateY(180deg)] backface-hidden">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="mb-3 h-6 w-6 fill-gold">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-[13px] leading-relaxed text-white/90">{t(language, story.quote)}</p>
                  {story.links && story.links.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {story.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-white/40 px-2.5 py-1 text-[11px] font-medium text-white transition-colors hover:bg-white hover:text-green"
                        >
                          {link.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                  <div className="mt-4 border-t border-white/20 pt-3">
                    <h3 className="text-[15px] font-medium text-white">{t(language, story.name)}</h3>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-white/70">{t(language, story.role)}</p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
