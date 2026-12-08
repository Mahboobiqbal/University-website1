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
          className="mb-8 lg:mb-10"
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stories.map((item, index) => (
            <motion.article
              key={item.href}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.04 }}
            >
              <Link
                href={item.href}
                className="group relative block aspect-square overflow-hidden rounded-xl border border-line/70 bg-green"
              >
                <Image
                  src={item.image}
                  alt={t(language, item.title)}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/5"
                />
                <span
                  className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-white ${
                    index === 0 ? "bg-brand" : "bg-black/40 backdrop-blur-sm"
                  }`}
                >
                  {t(language, item.badge)}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                >
                  <ArrowUpRight size={14} />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/75">
                    {item.date} {tDate(language, item.month)}
                  </p>
                  <h3 className="mt-1 line-clamp-2 text-[13px] font-semibold leading-snug text-white sm:text-sm">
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
