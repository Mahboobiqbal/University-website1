"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  Atom,
  Briefcase,
  Code2,
  FlaskConical,
  HeartPulse,
  Languages,
  Scale,
  TrendingUp,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { DEPARTMENTS } from "@/data/departments";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

const FEATURED_IDS = [
  "computer-software-technology",
  "physics",
  "management-commerce",
  "law-shariah",
  "english-foreign-languages",
  "chemistry",
  "economics-development-studies",
  "allied-health-sciences",
];

const DEPARTMENT_ICONS = [
  Code2,
  Atom,
  Briefcase,
  Scale,
  Languages,
  FlaskConical,
  TrendingUp,
  HeartPulse,
];

const FEATURED_DEPARTMENTS = FEATURED_IDS.map((id) =>
  DEPARTMENTS.find((department) => department.id === id)
).filter((department): department is (typeof DEPARTMENTS)[number] => Boolean(department));

export function DepartmentsSection() {
  const { language } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: prefersReducedMotion ? 0 : 0.06,
        staggerChildren: prefersReducedMotion ? 0 : 0.07,
      },
    },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.5, ease: "easeOut" },
    },
  };

  return (
    <section id="departments" className="section-pad bg-white">
      <div className="site-container">
        <SectionHeading
          eyebrow={t(language, "Academic departments")}
          title={t(language, "Explore our departments")}
          description={t(
            language,
            "Discover the disciplines, faculty and programs that make up the University of Swat's academic community."
          )}
          action={{ label: t(language, "View all departments"), href: "/departments" }}
          actionClassName="glass-button-outline border-brand/30"
          className="mb-10 lg:mb-14"
        />

        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {FEATURED_DEPARTMENTS.map((department, index) => {
            const Icon = DEPARTMENT_ICONS[index] ?? Code2;
            return (
              <motion.div key={department.id} variants={itemVariants}>
                <Link
                  href={department.href}
                  className="surface-card card-hover group flex h-full flex-col p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`icon-tile ${
                        index % 3 === 1
                          ? "icon-tile-green"
                          : index % 3 === 2
                            ? "icon-tile-gold"
                            : "icon-tile-brand"
                      }`}
                    >
                      <Icon aria-hidden="true" size={21} />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={17}
                      className="mt-1 text-ink-soft transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                    />
                  </div>
                  <p className="mt-4 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.13em] text-brand/80">
                    {t(language, department.faculty)}
                  </p>
                  <h3 className="mt-1.5 line-clamp-2 text-base font-semibold leading-snug text-charcoal transition-colors group-hover:text-brand">
                    {department.name.replace(/^Department of /, "")}
                  </h3>
                  <div className="mt-auto flex items-center gap-2 pt-4 text-xs font-medium text-ink-soft">
                    <span>{department.programs.length}</span>
                    <span>{t(language, "programs")}</span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
