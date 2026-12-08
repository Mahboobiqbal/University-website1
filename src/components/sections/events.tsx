"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { EVENTS } from "@/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t, tDate } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** The track is rendered four times so the -25% loop is seamless on wide screens. */
const MARQUEE_SETS = [0, 1, 2, 3];

export const EventsSection = () => {
  const { language } = useLanguage();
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

  const rows = [
    { items: EVENTS.items, reverse: false },
    { items: [...EVENTS.items].reverse(), reverse: true },
  ];

  return (
    <section id="events" className="section-pad overflow-hidden bg-paper">
      <div className="site-container">
        <SectionHeading
          eyebrow={t(language, EVENTS.label)}
          title={t(language, EVENTS.heading)}
          className="mb-10 lg:mb-14"
        >
          <button
            type="button"
            onClick={() => setUserPaused((v) => !v)}
            aria-label={userPaused ? t(language, "Play events carousel") : t(language, "Pause events carousel")}
            aria-pressed={userPaused}
            className="surface-card inline-flex h-11 w-11 items-center justify-center rounded-full text-charcoal transition-colors hover:border-brand hover:bg-brand hover:text-white"
          >
            {userPaused ? <Play size={18} /> : <Pause size={18} />}
          </button>
        </SectionHeading>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={t(language, EVENTS.heading)}
        tabIndex={0}
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        onFocusCapture={() => setHoverPaused(true)}
        onBlurCapture={() => setHoverPaused(false)}
        className="marquee-mask space-y-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={cn("overflow-hidden", reducedMotion && "overflow-x-auto")}
          >
            <div
              className={cn(
                "flex w-max gap-5",
                !reducedMotion && (row.reverse ? "marquee-track-reverse" : "marquee-track"),
                paused && "[animation-play-state:paused]"
              )}
            >
              {MARQUEE_SETS.map((setIndex) => (
                <div
                  key={setIndex}
                  aria-hidden={setIndex > 0 ? "true" : undefined}
                  className="flex shrink-0 gap-5"
                >
                  {row.items.map((event) => (
                    <Link
                      key={`${event.href}-${setIndex}`}
                      href={event.href}
                      target={event.href.startsWith("http") ? "_blank" : undefined}
                      rel={event.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      tabIndex={setIndex > 0 ? -1 : undefined}
                      className="group relative aspect-square w-[260px] shrink-0 overflow-hidden rounded-[var(--radius-card)] border border-line/70 bg-green sm:w-[300px]"
                    >
                      <Image
                        src={event.image}
                        alt={t(language, event.title)}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="300px"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                      />
                      <div className="absolute left-4 top-4 rounded-lg bg-white/95 px-3 py-2 text-center shadow-sm">
                        <div className="text-lg font-bold leading-none text-charcoal">
                          {event.day}
                        </div>
                        <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand">
                          {tDate(language, event.month)}, {event.year}
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100"
                      >
                        <ArrowUpRight size={16} />
                      </span>
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/75">
                          {t(language, event.location)}
                        </p>
                        <h3 className="mt-1.5 line-clamp-2 text-base font-semibold leading-snug">
                          {t(language, event.title)}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
