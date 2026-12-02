"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NEWS } from "@/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t, tDate } from "@/lib/i18n";

export const NewsSection = () => {
  const { language } = useLanguage();
  return (
    <section className="section-pad bg-paper">
      <div className="mx-auto max-w-[1440px] px-4 lg:px-6">
        <SectionHeading
          eyebrow={t(language, "University updates")}
          title={t(language, NEWS.heading)}
          action={{ label: t(language, "View all news"), href: "/news" }}
          className="mb-10 lg:mb-14"
        />

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="group mb-8 grid grid-cols-1 overflow-hidden rounded-lg border border-line bg-surface shadow-soft transition-shadow duration-300 hover:shadow-lift lg:grid-cols-2"
        >
          <Link
            href={NEWS.featured.href}
            aria-label={`${t(language, "Read more")} ${t(language, NEWS.featured.title)}`}
            className="relative min-h-[260px] overflow-hidden lg:min-h-[360px]"
          >
            <Image
              src={NEWS.featured.image}
              alt=""
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </Link>
          <div className="flex flex-col justify-center p-6 lg:p-10">
            <span className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand">
              {t(language, "Featured story")}
            </span>
            <Link href={NEWS.featured.href} className="group/title">
              <h3 className="mb-4 text-xl font-semibold leading-snug text-charcoal transition-colors group-hover/title:text-brand lg:text-2xl">
                {t(language, NEWS.featured.title)}
              </h3>
            </Link>
            <p className="mb-6 line-clamp-3 leading-relaxed text-gray-600">
              {t(language, NEWS.featured.excerpt)}
            </p>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-gray-500">
                <span className="font-medium text-charcoal">{NEWS.featured.date}</span>{" "}
                {tDate(language, NEWS.featured.month)}
              </span>
              <Link
                href={NEWS.featured.href}
                className="inline-flex items-center gap-1 text-sm font-medium text-brand"
              >
                {t(language, "Read more")} <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </div>
          </div>
        </motion.article>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {NEWS.list.map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={item.href}
                className="group block h-full overflow-hidden rounded-lg border border-line bg-surface shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-lift"
              >
                <div className="relative h-40 overflow-hidden bg-green">
                  <Image
                    src={item.image}
                    alt={t(language, item.title)}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs text-gray-500">
                    {item.date} {tDate(language, item.month)}
                  </span>
                  <h3 className="mt-2 line-clamp-3 text-base font-semibold leading-snug text-charcoal transition-colors group-hover:text-brand">
                    {t(language, item.title)}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
