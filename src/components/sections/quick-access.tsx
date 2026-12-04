"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { QUICK_ACCESS } from "@/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export const QuickAccessSection = () => {
  const { language } = useLanguage();
  return (
    <section className="section-pad bg-paper">
      <div className="site-container">
        <SectionHeading
          eyebrow={t(language, "University services")}
          title={t(language, QUICK_ACCESS.heading)}
          className="mb-10 lg:mb-14"
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
        >
          {QUICK_ACCESS.tiles.map((tile) => (
            <Link
              key={tile.label}
              href={tile.href}
              target={tile.external ? "_blank" : undefined}
              rel={tile.external ? "noopener noreferrer" : undefined}
              className="group relative block aspect-[4/3] overflow-hidden rounded-lg border border-line shadow-soft transition-colors hover:border-brand sm:aspect-square"
            >
              <Image
                src={tile.image}
                alt={t(language, tile.label)}
                fill
                className={`transition-transform duration-500 ${
                  tile.label === "ORIC"
                    ? "bg-white object-contain p-3"
                    : "object-cover group-hover:scale-105"
                }`}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              />
              {tile.label !== "ORIC" && (
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-green/90 via-green/20 to-transparent transition-colors group-hover:from-green/95" />
              )}
              <span
                className={`absolute inset-x-0 bottom-0 p-4 text-sm font-semibold text-balance ${
                  tile.label === "ORIC" ? "text-charcoal" : "text-white"
                }`}
              >
                {t(language, tile.label)}
              </span>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
};