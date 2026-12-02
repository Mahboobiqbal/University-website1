"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ANNOUNCEMENTS } from "@/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t, tDate } from "@/lib/i18n";

interface TabItem {
  label: string;
  key: string;
  items: { title: string; date: string; href: string }[];
}

const tabContent: Record<string, TabItem["items"]> = {
  announcements: ANNOUNCEMENTS.announcements,
  jobs: ANNOUNCEMENTS.jobs,
  tenders: ANNOUNCEMENTS.tenders,
};

export const TabsList = () => {
  const { language } = useLanguage();
  const [activeKey, setActiveKey] = React.useState("announcements");

  return (
    <section className="section-pad bg-white">
      <div className="mx-auto max-w-[1440px] px-4 lg:px-6">
        <SectionHeading
          eyebrow={t(language, "University notices")}
          title={t(language, ANNOUNCEMENTS.heading)}
          className="mb-10"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 flex gap-8 border-b border-line"
        >
          {ANNOUNCEMENTS.tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              aria-pressed={activeKey === tab.key}
              onClick={() => setActiveKey(tab.key)}
              className={cn(
              "border-b-2 pb-4 text-sm font-semibold transition-colors",
                activeKey === tab.key
                ? "border-brand text-brand"
                : "border-transparent text-gray-500 hover:text-gray-700",
              )}
            >
              {t(language, tab.label)}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeKey}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="border-t border-line"
          >
            {tabContent[activeKey].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="shrink-0 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft sm:w-44">
                  {tDate(language, item.date)}
                </span>
                <Link
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-base text-charcoal transition-colors hover:text-brand"
                >
                  {t(language, item.title)}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};