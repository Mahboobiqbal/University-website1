"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NEWS } from "@/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t, tDate } from "@/lib/i18n";

export const NewsSection = () => {
  const { language } = useLanguage();
  const stories = [
    { ...NEWS.featured, badge: "Featured story" },
    ...NEWS.list.slice(0, 3).map((item) => ({ ...item, badge: "News" })),
  ];

  return (
    <section className="section-pad bg-white">
      <div className="site-container">
        <SectionHeading
          eyebrow={t(language, "University updates")}
          title={t(language, NEWS.heading)}
          action={{ label: t(language, "View all news"), href: "/news" }}
          className="mb-10 lg:mb-14"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {stories.map((item, index) => (
            <motion.article
              key={item.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                href={item.href}
                className="group relative block aspect-square overflow-hidden rounded-[var(--radius-card)] border border-line/70 bg-green"
              >
                <Image
                  src={item.image}
                  alt={t(language, item.title)}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                />
                <span
                  className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white shadow-md ${
                    index === 0 ? "bg-brand" : "bg-black/45 backdrop-blur"
                  }`}
                >
                  {t(language, item.badge)}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100"
                >
                  <ArrowUpRight size={16} />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70">
                    {item.date} {tDate(language, item.month)}
                  </p>
                  <h3 className="mt-1.5 line-clamp-3 text-base font-semibold leading-snug">
                    {t(language, item.title)}
                  </h3>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
