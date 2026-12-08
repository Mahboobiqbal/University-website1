"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { QUICK_ACCESS } from "@/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export const QuickAccessSection = () => {
  const { language } = useLanguage();
  return (
    <section className="section-pad bg-white">
      <div className="site-container">
        <SectionHeading
          eyebrow={t(language, "University services")}
          title={t(language, QUICK_ACCESS.heading)}
          description={t(
            language,
            "Open the portals, offices and campus resources students use most often."
          )}
          action={{ label: t(language, "All services"), href: "/quick-links" }}
          className="mb-10 lg:mb-14"
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
        >
          {QUICK_ACCESS.tiles.map((tile) => (
            <Link
              key={tile.label}
              href={tile.href}
              className="group overflow-hidden rounded-[var(--radius-card)] border border-line/70 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift"
            >
              <span className="relative block aspect-[16/9] overflow-hidden bg-paper">
                <Image
                  src={tile.image}
                  alt=""
                  fill
                  className={
                    tile.label === "ORIC"
                      ? "object-contain p-8"
                      : "object-cover transition-transform duration-700 group-hover:scale-105"
                  }
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </span>
              <span className="flex items-center justify-between gap-3 px-5 py-4">
                <span className="text-sm font-semibold leading-snug text-charcoal transition-colors group-hover:text-brand">
                  {t(language, tile.label)}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-ink-soft transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white"
                >
                  <ArrowUpRight size={15} />
                </span>
              </span>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
