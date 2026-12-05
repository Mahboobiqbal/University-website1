"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Renders the final word of a title in the Cormorant Garamond italic accent,
 * mirroring the typography of Bacha Khan University's headings. Latin-only so
 * Urdu translations keep their own script and styling.
 */
export function AccentTitle({
  text,
  accentClassName,
}: {
  text: string;
  accentClassName?: string;
}) {
  const trimmed = text.trim();
  const lastSpace = trimmed.lastIndexOf(" ");
  const isLatin = /^[\x20-\x7E]+$/.test(trimmed);

  if (!isLatin || lastSpace === -1) return <>{text}</>;

  return (
    <>
      {trimmed.slice(0, lastSpace)}{" "}
      <span className={cn("heading-accent", accentClassName)}>
        {trimmed.slice(lastSpace + 1)}
      </span>
    </>
  );
}

function ScrollRevealText({
  text,
  accentLastWord = false,
}: {
  text: string;
  accentLastWord?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const isLatin = /^[\x20-\x7E]+$/.test(text.trim());
  const parts = isLatin ? text.split(/(\s+)/u) : [text];
  const lastWordIndex = parts.reduce(
    (lastIndex, part, index) => (part.trim() ? index : lastIndex),
    -1
  );
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: prefersReducedMotion ? 0 : 0.1,
        staggerChildren: prefersReducedMotion ? 0 : 0.02,
      },
    },
  };
  const characterVariants: Variants = {
    hidden: prefersReducedMotion
      ? { opacity: 1, x: 0, rotateX: 0 }
      : { opacity: 0, x: 24, rotateX: -35 },
    visible: {
      opacity: 1,
      x: 0,
      rotateX: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.8, ease: "easeOut" },
    },
  };

  return (
    <>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        initial={prefersReducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
        style={{ perspective: 400 }}
        className="inline-block"
      >
        {parts.map((part, partIndex) => {
          if (/^\s+$/u.test(part)) return <span key={partIndex}>{part}</span>;

          return (
            <span
              key={partIndex}
              className={cn(
                "inline-block whitespace-nowrap",
                accentLastWord && partIndex === lastWordIndex && "heading-accent"
              )}
            >
              {Array.from(part).map((character, characterIndex) => (
                <motion.span
                  key={`${partIndex}-${characterIndex}`}
                  variants={characterVariants}
                  className="inline-block"
                >
                  {character}
                </motion.span>
              ))}
            </span>
          );
        })}
      </motion.span>
    </>
  );
}

export interface SectionHeadingProps {
  /** Small uppercase label above the title. */
  eyebrow?: string;
  title: string;
  description?: string;
  /** Optional "view all" style link shown opposite the title. */
  action?: { label: string; href: string };
  /** Extra controls (carousel arrows etc.) shown opposite the title. */
  children?: React.ReactNode;
  /** Additional classes for the action link (e.g. a page-specific glass style). */
  actionClassName?: string;
  /** Adds the gold-to-brand rule beneath the section title. */
  underline?: boolean;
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
  actionClassName,
  underline = false,
  align = "start",
  tone = "dark",
  level = "h2",
  className,
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const Heading = level;
  const isLatinTitle = /^[\x20-\x7E]+$/.test(title.trim());

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: "easeOut" }}
      className={cn(
        "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
        {eyebrow ? (
          <p
            className={cn(
              "eyebrow mb-3 flex items-center gap-3",
              align === "center" && "justify-center",
              tone === "light" ? "text-white/70" : "text-brand"
            )}
          >
            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.65,
                delay: prefersReducedMotion ? 0 : 0.15,
                ease: "easeOut",
              }}
              className="h-[2px] w-10 shrink-0 origin-left bg-gold"
            />
            <ScrollRevealText text={eyebrow} />
          </p>
        ) : null}
        <Heading
          className={cn(
            "section-title text-balance",
            isLatinTitle ? "section-title-serif" : "section-title-sans",
            tone === "light" ? "text-white" : "text-charcoal"
          )}
        >
          <ScrollRevealText text={title} accentLastWord={isLatinTitle} />
        </Heading>
        {underline ? (
          <span
            aria-hidden="true"
            className={cn("section-rule mt-4", align === "center" && "mx-auto")}
          />
        ) : null}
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
                "btn-anim inline-flex w-fit items-center gap-2 rounded-[var(--radius-control)] border px-5 py-3 text-sm font-semibold transition-colors",
                tone === "light"
                  ? "border-white/50 text-white hover:bg-white hover:text-green"
                  : "border-brand text-brand hover:bg-brand hover:text-white",
                actionClassName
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
