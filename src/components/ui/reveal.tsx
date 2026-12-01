"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Stagger offset in seconds. */
  delay?: number;
  /** Direction the content travels from. */
  from?: "bottom" | "left" | "right";
}

/**
 * Small scroll-triggered entrance. Runs once, respects prefers-reduced-motion,
 * and renders its content immediately for users who opt out.
 */
export function Reveal({ children, className, delay = 0, from = "bottom" }: RevealProps) {
  const reducedMotion = useReducedMotion();
  const offset =
    from === "left" ? { x: -24 } : from === "right" ? { x: 24 } : { y: 24 };

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
