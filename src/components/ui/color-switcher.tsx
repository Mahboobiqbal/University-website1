"use client";

import * as React from "react";
import { Palette, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useOptionalLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

type ThemeColor = {
  label: string;
  brand: string;
  hover: string;
};

const COLORS: ThemeColor[] = [
  { label: "Maroon", brand: "#74201e", hover: "#233623" },
  { label: "Gold", brand: "#c5a93c", hover: "#8a7423" },
  { label: "Red", brand: "#ff4f38", hover: "#c93a28" },
  { label: "Blue", brand: "#3282fb", hover: "#1f5fc2" },
  { label: "Purple", brand: "#563bfb", hover: "#3d27c4" },
  { label: "Green", brand: "#27ae60", hover: "#1d8649" },
  { label: "Orange", brand: "#ff7e02", hover: "#cc6502" },
];

const STORAGE_KEY = "uos-theme-color";

function getSavedColor() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return COLORS.find((c) => c.brand.toLowerCase() === saved?.toLowerCase()) ?? COLORS[0];
  } catch {
    return COLORS[0];
  }
}

function applyThemeColor(color: ThemeColor) {
  const root = document.documentElement;
  if (root.classList.contains("high-contrast")) {
    root.style.removeProperty("--brand");
    root.style.removeProperty("--brand-hover");
    return;
  }
  root.style.setProperty("--brand", color.brand);
  root.style.setProperty("--brand-hover", color.hover);
}

export function ColorSwitcher() {
  const { language } = useOptionalLanguage();
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(COLORS[0].brand);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const sync = () => {
      const color = getSavedColor();
      setActive(color.brand);
      applyThemeColor(color);
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const applyColor = (color: ThemeColor) => {
    setActive(color.brand);
    try {
      window.localStorage.setItem(STORAGE_KEY, color.brand);
    } catch {
      // ignore storage errors
    }
    applyThemeColor(color);
  };

  return (
    <div ref={rootRef} className="fixed right-0 top-[18%] z-[60] max-sm:top-auto max-sm:bottom-24">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t(language, "Close color switcher") : t(language, "Open color switcher")}
        aria-expanded={open}
        aria-controls="color-switcher-panel"
        className="flex h-11 w-11 items-center justify-center rounded-l-md bg-brand text-white shadow-lg transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        {open ? <X size={20} /> : <Palette size={20} />}
      </button>

      <div
        id="color-switcher-panel"
        role="dialog"
        aria-label={t(language, "Color Switcher")}
        aria-hidden={!open}
        className={cn(
          "absolute right-12 top-1/2 w-64 -translate-y-1/2 rounded-lg border border-gray-200 bg-white p-4 shadow-2xl transition-all duration-300 max-sm:top-auto max-sm:bottom-0 max-sm:translate-y-0",
          open ? "visible translate-x-0 opacity-100" : "invisible pointer-events-none translate-x-4 opacity-0"
        )}
      >
        <h3 className="mb-4 text-center text-sm font-semibold uppercase tracking-[0.12em] text-charcoal">
          {t(language, "Color Switcher")}
        </h3>
        <div className="grid grid-cols-4 gap-3">
          {COLORS.map((color) => {
            const selected = active.toLowerCase() === color.brand.toLowerCase();
            return (
              <button
                key={color.brand}
                type="button"
                aria-label={`${t(language, "Select color")} ${color.label}`}
                title={color.label}
                onClick={() => applyColor(color)}
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border-2 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
                  selected ? "border-charcoal scale-110" : "border-transparent"
                )}
                style={{ backgroundColor: color.brand }}
              >
                {selected && <span className="h-2.5 w-2.5 rounded-full bg-white" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
