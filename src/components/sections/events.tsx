"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { EVENTS } from "@/data/home";
import { useLanguage } from "@/components/providers/language-provider";
import { t, tDate } from "@/lib/i18n";

export const EventsSection = () => {
  const { language } = useLanguage();
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const [userPaused, setUserPaused] = React.useState(false);
  const [hoverPaused, setHoverPaused] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  const paused = userPaused || hoverPaused || reducedMotion;

  const scrollBy = React.useCallback((dir: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.max(el.clientWidth * 0.8, 320);
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (dir > 0 && el.scrollLeft >= maxScroll - 10) {
      el.scrollTo({ left: 0, behavior: reducedMotion ? "auto" : "smooth" });
      return;
    }
    if (dir < 0 && el.scrollLeft <= 10) {
      el.scrollTo({ left: maxScroll, behavior: reducedMotion ? "auto" : "smooth" });
      return;
    }
    el.scrollBy({ left: dir * amount, behavior: reducedMotion ? "auto" : "smooth" });
  }, [reducedMotion]);

  React.useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => scrollBy(1), 4500);
    return () => window.clearInterval(id);
  }, [paused, scrollBy]);

  return (
    <section id="events" className="overflow-hidden bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 lg:px-6">
        <div className="mb-10 flex flex-col gap-5 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              {t(language, EVENTS.label)}
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              className="text-3xl font-light text-charcoal sm:text-4xl lg:text-5xl"
            >
              {t(language, EVENTS.heading)}
            </motion.h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setUserPaused((v) => !v)}
              aria-label={userPaused ? t(language, "Play events carousel") : t(language, "Pause events carousel")}
              aria-pressed={userPaused}
              className="inline-flex h-11 w-11 items-center justify-center border border-gray-300 text-charcoal transition-colors hover:border-brand hover:bg-brand hover:text-white"
            >
              {userPaused ? <Play size={18} /> : <Pause size={18} />}
            </button>
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label={t(language, "Previous events")}
              className="hidden h-11 w-11 items-center justify-center border border-gray-300 text-charcoal transition-colors hover:border-brand hover:bg-brand hover:text-white sm:inline-flex"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label={t(language, "Next events")}
              className="hidden h-11 w-11 items-center justify-center border border-gray-300 text-charcoal transition-colors hover:border-brand hover:bg-brand hover:text-white sm:inline-flex"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={t(language, EVENTS.heading)}
          tabIndex={0}
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onFocusCapture={() => setHoverPaused(true)}
          onBlurCapture={() => setHoverPaused(false)}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {EVENTS.items.map((event, i) => (
            <motion.article
              key={`${event.href}-${event.title}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.05 }}
              className="group w-[300px] shrink-0 snap-start sm:w-[360px] lg:w-[390px]"
            >
              <Link href={event.href} target={event.href.startsWith("http") ? "_blank" : undefined} rel={event.href.startsWith("http") ? "noopener noreferrer" : undefined} className="block h-full border border-gray-200 bg-white transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(35,54,35,0.1)]">
                <div className="relative h-[320px] overflow-hidden bg-[#233623] sm:h-[360px]">
                  <Image
                    src={event.image}
                    alt={t(language, event.title)}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 300px, (max-width: 1024px) 360px, 390px"
                  />
                  <div className="absolute left-0 top-0 bg-brand px-4 py-3 text-white shadow-md">
                    <div className="text-2xl font-semibold leading-none">{event.day}</div>
                    <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/90">
                      {tDate(language, event.month)}, {event.year}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.12em] text-gray-500">
                    {t(language, event.location)}
                  </p>
                  <h3 className="line-clamp-2 min-h-[3.5rem] text-xl font-medium leading-snug text-charcoal transition-colors group-hover:text-brand">
                    {t(language, event.title)}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-gray-600">
                    {t(language, event.excerpt)}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand">
                    {t(language, "Read More")} <ArrowRight aria-hidden="true" size={16} />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
