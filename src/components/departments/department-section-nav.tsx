"use client";

import { useEffect, useState } from "react";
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
      className="sticky top-[100px] z-30 border-y border-line bg-surface/95 backdrop-blur-sm xl:top-[171px]"
    >
      <div className="site-container flex gap-1 overflow-x-auto">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "relative whitespace-nowrap px-4 py-3.5 text-sm font-medium transition-colors",
                isActive ? "text-brand" : "text-ink-soft hover:text-charcoal"
              )}
            >
              {item.label}
              {isActive && (
                <span aria-hidden="true" className="absolute inset-x-3 bottom-0 h-0.5 bg-brand" />
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
