"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Landmark } from "lucide-react";
import { FOUNDING_FACTS, HISTORY_MILESTONES } from "@/data/university-history";
import { AccentTitle } from "@/components/ui/section-heading";

const TEASER_YEARS = ["1972", "29 May 2010", "2016", "2026"];

export const HistoryTeaserSection = () => {
  const milestones = TEASER_YEARS.map((year) =>
    HISTORY_MILESTONES.find((milestone) => milestone.year === year)
  ).filter((milestone): milestone is (typeof HISTORY_MILESTONES)[number] => Boolean(milestone));

  return (
    <section
      id="history"
      aria-labelledby="history-heading"
      className="section-pad scroll-mt-36 border-y border-[#e7e1d6] bg-[#faf8f3]"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          {/* Intro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="eyebrow mb-3 flex items-center gap-2 text-brand">
              <Landmark aria-hidden="true" size={15} />
              Since 2010
            </p>
            <h2
              id="history-heading"
              className="text-h2 font-bold leading-tight text-charcoal"
            >
              <AccentTitle text="A university born from the valley's long wait" />
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft">
              The demand for a university in Swat was first raised in 1972. It stayed a promise
              through decades of change until the valley found peace — and on 7 July 2010 the
              University of Swat came formally into being, opening with seven disciplines and a
              few hundred students.
            </p>
            <Link
              href="/history"
              className="group mt-7 inline-flex items-center gap-2 border-b border-brand/40 pb-1 text-sm font-medium text-brand transition-colors hover:border-brand hover:text-brand-hover"
            >
              Read the full history
              <ArrowRight
                aria-hidden="true"
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

          {/* Founding facts + milestones */}
          <div className="space-y-8">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6">
              {FOUNDING_FACTS.map((fact, index) => (
                <motion.div
                  key={fact.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
                  className="border-l-2 border-brand/25 pl-4"
                >
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-lg font-semibold leading-snug text-charcoal">
                    {fact.value}
                  </dd>
                  <dd className="mt-1 text-xs leading-relaxed text-gray-500">{fact.note}</dd>
                </motion.div>
              ))}
            </dl>

            <ol className="border-t border-[#e7e1d6]">
              {milestones.map((milestone) => (
                <li
                  key={milestone.year}
                  className="group grid grid-cols-[5.5rem_1fr] gap-4 border-b border-[#e7e1d6] py-3.5"
                >
                  <span className="text-xs font-semibold uppercase tracking-wide text-brand">
                    {milestone.year}
                  </span>
                  <span className="text-sm leading-relaxed text-gray-700">
                    <span className="font-medium text-charcoal">{milestone.title}.</span>{" "}
                    {milestone.description.split(". ")[0]}.
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
