"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface FacultySectionTab {
  id: string;
  label: string;
}

interface FacultySectionTabsProps {
  tabs: FacultySectionTab[];
  panels: Record<string, React.ReactNode>;
}

export function FacultySectionTabs({ tabs, panels }: FacultySectionTabsProps) {
  const [activeTab, setActiveTab] = React.useState(tabs[0]?.id ?? "");

  React.useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const previousHtmlOverflowX = html.style.overflowX;
    const previousBodyOverflowX = body.style.overflowX;

    html.style.overflowX = "clip";
    body.style.overflowX = "clip";

    return () => {
      html.style.overflowX = previousHtmlOverflowX;
      body.style.overflowX = previousBodyOverflowX;
    };
  }, []);

  const handleTabClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    setActiveTab(id);
  };

  return (
    <>
      <nav
        aria-label="Faculty profile sections"
        data-no-btn-motion
        className="sticky top-[72px] z-40 border-y border-line bg-white/95 backdrop-blur sm:top-[74px] xl:top-[143px]"
      >
        <div className="flex gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
          {tabs.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              onClick={(event) => handleTabClick(event, tab.id)}
              aria-current={activeTab === tab.id ? "true" : undefined}
              className={cn(
                "whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors",
                activeTab === tab.id
                  ? "border-brand bg-brand/5 text-brand"
                  : "border-line bg-white text-charcoal hover:border-brand/40 hover:text-brand"
              )}
            >
              {tab.label}
            </a>
          ))}
        </div>
      </nav>

      {tabs.map((tab) => (
        <section
          key={tab.id}
          id={tab.id}
          hidden={activeTab !== tab.id}
          className="border-b border-gray-200 px-5 py-8 sm:px-8 sm:py-10"
        >
          <h2 className="text-xl font-medium text-charcoal sm:text-2xl">
            {tab.label}
          </h2>
          {panels[tab.id]}
        </section>
      ))}
    </>
  );
}
