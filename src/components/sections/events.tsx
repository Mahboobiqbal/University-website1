"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { EVENTS } from "@/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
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
    <section id="events" className="section-pad overflow-hidden bg-paper">
      <div className="site-container">
        <SectionHeading
          eyebrow={t(language, EVENTS.label)}
          title={t(language, EVENTS.heading)}
          className="mb-10 lg:mb-14"
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setUserPaused((v) => !v)}
              aria-label={userPaused ? t(language, "Play events carousel") : t(language, "Pause events carousel")}
              aria-pressed={userPaused}
              className="surface-card inline-flex h-11 w-11 items-center justify-center rounded-full text-charcoal transition-colors hover:border-brand hover:bg-brand hover:text-white"
            >
              {userPaused ? <Play size={18} /> : <Pause size={18} />}
            </button>
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label={t(language, "Previous events")}
              className="surface-card hidden h-11 w-11 items-center justify-center rounded-full text-charcoal transition-colors hover:border-brand hover:bg-brand hover:text-white sm:inline-flex"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label={t(language, "Next events")}
              className="surface-card hidden h-11 w-11 items-center justify-center rounded-full text-charcoal transition-colors hover:border-brand hover:bg-brand hover:text-white sm:inline-flex"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </SectionHeading>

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
              className="group w-[300px] shrink-0 snap-start sm:w-[350px] lg:w-[360px]"
            >
              <Link href={event.href} target={event.href.startsWith("http") ? "_blank" : undefined} rel={event.href.startsWith("http") ? "noopener noreferrer" : undefined} className="surface-card card-hover block h-full overflow-hidden">
                <div className="home-media relative aspect-[4/3] rounded-none bg-green">
                  <Image
                    src={event.image}
                    alt={t(language, event.title)}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 300px, (max-width: 1024px) 350px, 360px"
                  />
                  <div className="absolute left-4 top-4 rounded-xl bg-brand px-4 py-3 text-white shadow-md">
                    <div className="text-2xl font-semibold leading-none">{event.day}</div>
                    <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/90">
                      {tDate(language, event.month)}, {event.year}
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="mb-3 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                    <span className="rounded-full bg-brand/10 px-2.5 py-1 text-brand">
                      {t(language, "Event")}
                    </span>
                    <span className="line-clamp-1">{t(language, event.location)}</span>
                  </div>
                  <h3 className="line-clamp-2 min-h-[3.25rem] text-lg font-semibold leading-snug text-charcoal transition-colors group-hover:text-brand">
                    {t(language, event.title)}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">
                    {t(language, event.excerpt)}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-brand">
                    {t(language, "Read More")} <ArrowRight aria-hidden="true" size={15} />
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
