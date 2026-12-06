"use client";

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
  const stories = NEWS.list.slice(0, 3);

  return (
    <section className="section-pad bg-white">
      <div className="site-container">
        <SectionHeading
          eyebrow={t(language, "University updates")}
          title={t(language, NEWS.heading)}
          action={{ label: t(language, "View all news"), href: "/news" }}
          actionClassName="glass-button-outline border-brand/30"
          className="mb-10 lg:mb-14"
        />

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="surface-card card-hover group mb-5 grid grid-cols-1 overflow-hidden lg:grid-cols-2"
        >
          <Link
            href={NEWS.featured.href}
            aria-label={`${t(language, "Read more")} ${t(language, NEWS.featured.title)}`}
            className="home-media relative aspect-[4/3] overflow-hidden rounded-none lg:aspect-[16/10]"
          >
            <Image
              src={NEWS.featured.image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <span className="absolute left-4 top-4 rounded-full bg-brand px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white shadow-md">
              {t(language, "Featured story")}
            </span>
          </Link>
          <div className="flex flex-col justify-center p-6 lg:p-9">
            <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
              <span className="rounded-full border border-line bg-paper px-3 py-1">
                {t(language, "News")}
              </span>
              <span>
                {NEWS.featured.date} {tDate(language, NEWS.featured.month)}
              </span>
            </div>
            <Link href={NEWS.featured.href} className="group/title">
              <h3 className="text-xl font-semibold leading-snug text-charcoal transition-colors group-hover/title:text-brand lg:text-2xl">
                {t(language, NEWS.featured.title)}
              </h3>
            </Link>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-soft">
              {t(language, NEWS.featured.excerpt)}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
              {t(language, "Read more")}
              <ArrowRight
                aria-hidden="true"
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </div>
        </motion.article>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {stories.map((item, index) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                href={item.href}
                className="surface-card card-hover group flex h-full flex-col overflow-hidden"
              >
                <div className="home-media relative aspect-[16/10] rounded-none">
                  <Image
                    src={item.image}
                    alt={t(language, item.title)}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                    <span className="rounded-full bg-brand/10 px-2.5 py-1 text-brand">
                      {t(language, "News")}
                    </span>
                    <span>
                      {item.date} {tDate(language, item.month)}
                    </span>
                  </div>
                  <h3 className="mt-3 line-clamp-3 text-base font-semibold leading-snug text-charcoal transition-colors group-hover:text-brand">
                    {t(language, item.title)}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">
                    {t(language, item.excerpt)}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-4 text-xs font-semibold text-brand">
                    {t(language, "Read more")}
                    <ArrowRight
                      aria-hidden="true"
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
