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
    <div ref={ref} className="text-center">
      <div className="flex items-start justify-center text-5xl font-semibold leading-none tracking-tight text-brand sm:text-6xl lg:text-[5rem]">
        <span>{isInView ? count : 0}</span>
        {suffix && <span className="ml-0.5 align-top text-2xl sm:text-3xl">{suffix}</span>}
      </div>
      <p className="mx-auto mt-4 max-w-[16rem] text-base font-medium leading-snug text-brand/85 sm:text-lg">
        {label}
      </p>
      {note && <p className="mt-1 text-xs text-brand/60">{note}</p>}
    </div>
  );
};
