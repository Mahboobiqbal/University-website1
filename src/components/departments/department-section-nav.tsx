"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DepartmentNavItem {
  id: string;
  label: string;
}

/**
 * Sticky in-page navigation for department pages. Tracks the section nearest
 * the reading position with an IntersectionObserver and links to each anchor.
 */
export function DepartmentSectionNav({ items }: { items: DepartmentNavItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;

  return (
    <nav
      aria-label="Department sections"
      data-no-btn-motion
      className="sticky top-[100px] z-30 border-y border-line bg-surface/95 shadow-[0_10px_30px_-24px_rgba(10,47,36,0.5)] backdrop-blur-sm xl:top-[171px]"
    >
      <div className="site-container flex items-center justify-between gap-4">
        <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative whitespace-nowrap px-3 py-4 text-[13px] font-semibold uppercase tracking-[0.06em] transition-colors sm:px-4 sm:text-sm sm:tracking-[0.08em]",
                  isActive ? "text-brand" : "text-ink-soft hover:text-charcoal"
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0 h-[2px] bg-brand sm:inset-x-4"
                  />
                )}
              </a>
            );
          })}
        </div>

        <Link
          href="/apply"
          className="hidden shrink-0 items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-hover sm:inline-flex"
        >
          Apply Now
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </nav>
  );
}
