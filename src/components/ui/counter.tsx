"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface CounterProps {
  value: number | string;
  suffix?: string;
  label: string;
  note?: string;
  duration?: number;
}

export const Counter: React.FC<CounterProps> = ({
  value,
  suffix = "",
  label,
  note,
  duration = 1.5,
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!isInView) return;
    const target = typeof value === "number" ? value : parseInt(value, 10) || 0;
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
    <div ref={ref} className="flex flex-col items-center text-center">
      <div className="inline-flex items-start justify-center bg-green px-6 py-4 shadow-sm sm:px-8 sm:py-5">
        <span className="text-4xl font-semibold leading-none tracking-tight text-white sm:text-5xl lg:text-[4rem]">
          {isInView ? count : 0}
        </span>
        {suffix && (
          <span className="ml-0.5 align-top text-xl text-white sm:text-2xl">{suffix}</span>
        )}
      </div>
      <p className="mt-0 bg-green px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-white sm:text-sm">
        {label}
      </p>
      {note && <p className="mt-2 max-w-[16rem] text-xs text-ink-soft">{note}</p>}
    </div>
  );
};
