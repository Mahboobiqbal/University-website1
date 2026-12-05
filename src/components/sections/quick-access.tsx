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
          actionClassName="glass-button-outline border-brand/30"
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
              target={tile.external ? "_blank" : undefined}
              rel={tile.external ? "noopener noreferrer" : undefined}
              className="surface-card card-hover group flex items-center gap-4 p-4"
            >
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[14px] border border-line bg-paper">
                <Image
                  src={tile.image}
                  alt=""
                  fill
                  className={
                    tile.label === "ORIC"
                      ? "object-contain p-2"
                      : "object-cover"
                  }
                  sizes="56px"
                />
              </span>
              <span className="min-w-0 flex-1 text-sm font-semibold leading-snug text-charcoal transition-colors group-hover:text-brand">
                {t(language, tile.label)}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                size={16}
                className="shrink-0 text-ink-soft transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
              />
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
