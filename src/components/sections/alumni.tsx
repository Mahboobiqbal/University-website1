"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ALUMNI } from "@/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Four identical sets per row keep the -25% loop seamless on any screen width. */
const MARQUEE_SETS = [0, 1, 2, 3];

const ROWS = [
  { offset: 0, reverse: false, duration: "70s" },
  { offset: 3, reverse: true, duration: "85s" },
  { offset: 6, reverse: false, duration: "100s" },
];

const rotate = <T,>(items: T[], offset: number) => [
  ...items.slice(offset),
  ...items.slice(0, offset),
];

export const AlumniSection = () => {
  const { language } = useLanguage();

  return (
    <section className="section-pad overflow-hidden bg-paper">
      <div className="site-container">
        <SectionHeading
          eyebrow={t(language, ALUMNI.label)}
          title={t(language, ALUMNI.heading)}
          action={{ label: t(language, ALUMNI.cta.label), href: ALUMNI.cta.href }}
          className="mb-10 lg:mb-14"
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="marquee-mask space-y-4 sm:space-y-5"
      >
        {ROWS.map((row, rowIndex) => {
          const items = rotate(ALUMNI.stories, row.offset);
          return (
            <div key={rowIndex} className="overflow-hidden">
              <div
                className={cn(
                  "flex w-max gap-4 sm:gap-5",
                  row.reverse ? "marquee-track-reverse" : "marquee-track"
                )}
                style={{ animationDuration: row.duration }}
              >
                {MARQUEE_SETS.map((setIndex) => (
                  <div
                    key={setIndex}
                    aria-hidden={setIndex > 0 ? "true" : undefined}
                    className="flex shrink-0 gap-4 sm:gap-5"
                  >
                    {items.map((story) => (
                      <Link
                        key={`${story.name}-${setIndex}`}
                        href={ALUMNI.cta.href}
                        tabIndex={setIndex > 0 ? -1 : undefined}
                        title={t(language, story.name)}
                        className="group shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                      >
                        <span className="relative block h-20 w-20 overflow-hidden rounded-full border-2 border-white bg-paper shadow-soft ring-1 ring-line transition duration-300 group-hover:ring-2 group-hover:ring-brand sm:h-24 sm:w-24">
                          {story.image ? (
                            <Image
                              src={story.image}
                              alt={t(language, story.name)}
                              fill
                              className="object-cover"
                              sizes="96px"
                            />
                          ) : (
                            <span className="absolute inset-0 flex items-center justify-center bg-green text-xl font-semibold text-white">
                              {story.initials ?? story.name.charAt(0)}
                            </span>
                          )}
                        </span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
};
