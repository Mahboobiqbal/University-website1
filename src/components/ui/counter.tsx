"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CounterProps {
  value: number | string;
  suffix?: string;
  duration?: number;
  className?: string;
}

/**
 * Animated statistic. Renders only the number so the surrounding section can
 * own the layout and surface; it counts once when scrolled into view and shows
 * thousands separators (10,000 rather than 10000).
 */
export const Counter: React.FC<CounterProps> = ({
  value,
  suffix = "",
  duration = 1.5,
  className,
}) => {
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!isInView) return;
    const target =
      typeof value === "number" ? value : parseInt(value.replace(/\D/g, ""), 10) || 0;

    if (prefersReducedMotion) {
      const animationFrame = requestAnimationFrame(() => setCount(target));
      return () => cancelAnimationFrame(animationFrame);
    }

    const startTime = performance.now();
    let animationFrame = 0;

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, value, duration, prefersReducedMotion]);

  return (
    <span
      ref={ref}
      className={cn(
        "flex items-baseline font-heading text-5xl font-semibold leading-none tracking-[-0.03em] text-white sm:text-6xl",
        className
      )}
    >
      <span className="font-numeric">{isInView ? count.toLocaleString("en-US") : "0"}</span>
      {suffix ? (
        <span className="ml-1 text-2xl font-semibold text-gold sm:text-3xl">{suffix}</span>
      ) : null}
    </span>
  );
};
