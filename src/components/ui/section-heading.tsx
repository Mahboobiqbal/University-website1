"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  /** Small uppercase label above the title. */
  eyebrow?: string;
  title: string;
  description?: string;
  /** Optional "view all" style link shown opposite the title. */
  action?: { label: string; href: string };
  /** Extra controls (carousel arrows etc.) shown opposite the title. */
  children?: React.ReactNode;
  align?: "start" | "center";
  /** "light" for dark brand surfaces, "dark" for paper/white surfaces. */
  tone?: "dark" | "light";
  level?: "h2" | "h3";
  className?: string;
}

/**
 * The single section-title pattern used across the site:
 * eyebrow → title → optional lead, with an optional action on the right.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  children,
  align = "start",
  tone = "dark",
  level = "h2",
  className,
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const Heading = level;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: "easeOut" }}
      className={cn(
        "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
        {eyebrow ? (
          <p className={cn("eyebrow mb-3", tone === "light" ? "text-white/70" : "text-brand")}>
            {eyebrow}
          </p>
        ) : null}
        <Heading
          className={cn(
            "text-h2 font-semibold text-balance",
            tone === "light" ? "text-white" : "text-charcoal"
          )}
        >
          {title}
        </Heading>
        {description ? (
          <p
            className={cn(
              "mt-3 text-base leading-relaxed",
              tone === "light" ? "text-white/80" : "text-ink-soft"
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      {action || children ? (
        <div className="flex shrink-0 items-center gap-3">
          {action ? (
            <Link
              href={action.href}
              className={cn(
                "inline-flex w-fit items-center gap-2 rounded-lg border px-5 py-3 text-sm font-medium transition-colors",
                tone === "light"
                  ? "border-white/50 text-white hover:bg-white hover:text-green"
                  : "border-brand text-brand hover:bg-brand hover:text-white"
              )}
            >
              {action.label}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          ) : null}
          {children}
        </div>
      ) : null}
    </motion.div>
  );
}
