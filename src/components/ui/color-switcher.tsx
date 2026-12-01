"use client";

import * as React from "react";
import { Check, Contrast, Palette, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useOptionalLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import {
  DEFAULT_THEME,
  THEMES,
  THEME_PANEL_EVENT,
  readStoredContrast,
  readStoredTheme,
  setContrast,
  setTheme,
  subscribeToTheme,
  type ThemeId,
} from "@/lib/theme";

const serverTheme = () => DEFAULT_THEME;
const serverContrast = () => false;

export function ColorSwitcher() {
  const { language } = useOptionalLanguage();
  const [open, setOpen] = React.useState(false);
  const activeTheme = React.useSyncExternalStore<ThemeId>(
    subscribeToTheme,
    readStoredTheme,
    serverTheme
  );
  const highContrast = React.useSyncExternalStore<boolean>(
    subscribeToTheme,
    readStoredContrast,
    serverContrast
  );
  const rootRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const openPanel = () => setOpen(true);
    window.addEventListener(THEME_PANEL_EVENT, openPanel);
    return () => window.removeEventListener(THEME_PANEL_EVENT, openPanel);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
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

  const chooseTheme = (id: ThemeId) => setTheme(id);

  const toggleContrast = () => setContrast(!highContrast);

  return (
    <div
      ref={rootRef}
      className="fixed right-0 top-[26%] z-[60] max-sm:top-auto max-sm:bottom-24"
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={
          open ? t(language, "Close theme panel") : t(language, "Change colour theme")
        }
        aria-expanded={open}
        aria-controls="theme-switcher-panel"
        className="group relative flex h-12 w-12 items-center justify-center rounded-l-xl bg-brand text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:-translate-x-0.5 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-l-xl opacity-0 ring-1 ring-inset ring-white/30 transition-opacity duration-300 group-hover:opacity-100"
        />
        {open ? (
          <X size={20} />
        ) : (
          <Palette size={20} className="transition-transform duration-500 group-hover:rotate-12" />
        )}
      </button>

      <div
        id="theme-switcher-panel"
        role="dialog"
        aria-label={t(language, "Appearance settings")}
        aria-hidden={!open}
        className={cn(
          "absolute right-[3.25rem] top-0 max-h-[min(41rem,calc(100vh-2rem))] w-[19rem] overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-2xl transition-all duration-300 max-sm:top-auto max-sm:bottom-0",
          open
            ? "visible translate-x-0 opacity-100"
            : "invisible pointer-events-none translate-x-4 opacity-0"
        )}
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
              {t(language, "Appearance")}
            </p>
            <p className="text-sm font-medium text-charcoal">{t(language, "Colour theme")}</p>
          </div>
          <span className="rounded-full border border-gray-200 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-gray-500">
            {THEMES.length}
          </span>
        </div>

        <div className="grid gap-2 p-3">
          {THEMES.map((theme) => {
            const selected = activeTheme === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => chooseTheme(theme.id)}
                aria-pressed={selected}
                className={cn(
                  "group flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all duration-200",
                  selected
                    ? "border-brand"
                    : "border-gray-200 hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-sm"
                )}
                style={
                  selected
                    ? { backgroundColor: "color-mix(in srgb, var(--brand) 8%, transparent)" }
                    : undefined
                }
              >
                <span className="flex shrink-0 overflow-hidden rounded-full border border-black/10">
                  <span className="h-6 w-3" style={{ backgroundColor: theme.brand }} />
                  <span className="h-6 w-3" style={{ backgroundColor: theme.green }} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-charcoal">{theme.name}</span>
                  <span className="block text-[11px] text-gray-500">{theme.tagline}</span>
                </span>
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full border transition-colors",
                    selected
                      ? "border-brand bg-brand text-white"
                      : "border-gray-200 text-transparent group-hover:border-brand/40"
                  )}
                >
                  <Check size={12} strokeWidth={3} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="border-t border-gray-100 p-3">
          <button
            type="button"
            onClick={toggleContrast}
            aria-pressed={highContrast}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-gray-50"
          >
            <Contrast size={17} className="shrink-0 text-brand" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-charcoal">
                {t(language, "High contrast")}
              </span>
              <span className="block text-[11px] text-gray-500">
                {t(language, "Dark surface for bright rooms")}
              </span>
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "relative h-5 w-9 shrink-0 rounded-full transition-colors",
                highContrast ? "bg-brand" : "bg-gray-300"
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
                  highContrast ? "translate-x-[1.15rem]" : "translate-x-0.5"
                )}
              />
            </span>
          </button>
        </div>

        <p className="border-t border-gray-100 bg-[#f7f8f6] px-4 py-2.5 text-[11px] leading-relaxed text-gray-500">
          {t(language, "Your choice is saved on this device.")}
        </p>
      </div>
    </div>
  );
}
