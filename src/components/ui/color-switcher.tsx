"use client";

import * as React from "react";
import { Palette, X, Pencil, Trash2, Plus, Check, Contrast as ContrastIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import {
  type Theme,
  type ThemeVars,
  BUILT_IN_THEMES,
  THEME_PANEL_EVENT,
  CUSTOM_THEMES_CHANGE_EVENT,
  DEFAULT_THEME,
  applyTheme,
  deleteCustomTheme,
  getAllThemes,
  makeCustomTheme,
  newCustomThemeId,
  readStoredContrast,
  readStoredTheme,
  saveCustomTheme,
  setContrast,
  setTheme,
  subscribeToTheme,
} from "@/lib/theme";

const VAR_LABELS: { key: keyof ThemeVars; label: string }[] = [
  { key: "brand", label: "Brand" },
  { key: "brandHover", label: "Brand hover" },
  { key: "brandDeep", label: "Brand deep" },
  { key: "brandTint", label: "Brand tint (dark mode)" },
  { key: "green", label: "Surface" },
  { key: "green2", label: "Surface 2" },
  { key: "greenLight", label: "Surface light" },
  { key: "gold", label: "Accent" },
];

const EMPTY_VARS: ThemeVars = {
  brand: "#74201e",
  brandHover: "#5e1a18",
  brandDeep: "#4a1412",
  brandTint: "#e8b4b2",
  green: "#1f3624",
  green2: "#2a4a33",
  greenLight: "#3d5f43",
  gold: "#c9a227",
};

export const ColorSwitcher = () => {
  const { language } = useLanguage();
  const [open, setOpen] = React.useState(false);
  const [allThemes, setAllThemes] = React.useState<Theme[]>(BUILT_IN_THEMES);
  React.useEffect(() => {
    const handler = () => setAllThemes(getAllThemes());
    handler();
    window.addEventListener(CUSTOM_THEMES_CHANGE_EVENT, handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener(CUSTOM_THEMES_CHANGE_EVENT, handler);
      window.removeEventListener("storage", handler);
    };
  }, []);
  const theme = React.useSyncExternalStore(
    subscribeToTheme,
    readStoredTheme,
    () => DEFAULT_THEME
  );
  const highContrast = React.useSyncExternalStore(
    subscribeToTheme,
    readStoredContrast,
    () => false
  );
  // editor state
  const [editorOpen, setEditorOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [draftName, setDraftName] = React.useState("");
  const [draftTagline, setDraftTagline] = React.useState("");
  const [draftVars, setDraftVars] = React.useState<ThemeVars>(EMPTY_VARS);

  React.useEffect(() => {
    applyTheme(readStoredTheme());
    const root = document.documentElement;
    if (readStoredContrast()) root.classList.add("high-contrast");
    else root.classList.remove("high-contrast");
  }, []);

  React.useEffect(() => {
    const openHandler = () => setOpen(true);
    window.addEventListener(THEME_PANEL_EVENT, openHandler);
    return () => window.removeEventListener(THEME_PANEL_EVENT, openHandler);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const startCreate = () => {
    setEditingId(null);
    setDraftName("");
    setDraftTagline("");
    setDraftVars({ ...EMPTY_VARS });
    setEditorOpen(true);
  };

  const startEdit = (themeItem: Theme) => {
    // Built-ins are duplicated into a new custom theme on edit.
    setEditingId(themeItem.builtIn ? null : themeItem.id);
    setDraftName(themeItem.builtIn ? `${themeItem.name} (custom)` : themeItem.name);
    setDraftTagline(themeItem.tagline);
    setDraftVars({ ...themeItem.vars });
    setEditorOpen(true);
  };

  const handleSave = () => {
    const name = draftName.trim() || "Custom theme";
    const tagline = draftTagline.trim() || "Custom palette";
    const id = editingId ?? newCustomThemeId();
    const theme = makeCustomTheme(name, tagline, draftVars, id);
    saveCustomTheme(theme);
    setTheme(theme.id);
    setEditorOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this custom theme?")) {
      deleteCustomTheme(id);
      if (theme === id) setTheme(DEFAULT_THEME);
    }
  };

  const handleSelect = (id: string) => {
    setTheme(id);
  };

  return (
    <>
      <div className="fixed right-0 top-[26%] z-[60] max-sm:top-auto max-sm:bottom-24">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={t(language, "Change colour theme")}
          aria-expanded={open}
          aria-controls="theme-switcher-panel"
          className="group relative flex h-12 w-12 items-center justify-center rounded-l-xl bg-brand text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:-translate-x-0.5 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Palette
            aria-hidden="true"
            size={20}
            className="transition-transform duration-500 group-hover:rotate-12"
          />
        </button>

        <div
          id="theme-switcher-panel"
          role="dialog"
          aria-modal="false"
          aria-hidden={!open}
          aria-label={t(language, "Appearance settings")}
          className={cn(
            "absolute right-[3.25rem] top-0 max-h-[min(44rem,calc(100vh-2rem))] w-[22rem] overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-2xl transition-all duration-300 max-sm:top-auto max-sm:bottom-0",
            open
              ? "visible translate-x-0 opacity-100"
              : "pointer-events-none invisible translate-x-3 opacity-0"
          )}
        >
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white/95 px-5 py-4 backdrop-blur">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-400">
                {t(language, "Appearance")}
              </p>
              <h2 className="text-base font-semibold text-gray-900">
                {t(language, "Colour theme")}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-gray-100 px-2 text-xs font-semibold text-gray-600">
                {allThemes.length}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t(language, "Close color switcher")}
                className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
              >
                <X aria-hidden="true" size={16} />
              </button>
            </div>
          </div>

          <div className="space-y-5 px-5 py-5">
            <div>
              <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-400">
                {t(language, "Mode")}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setContrast(false)}
                  aria-pressed={!highContrast}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border px-3 py-3 text-left transition-colors",
                    !highContrast
                      ? "border-brand bg-brand/[0.06] shadow-sm"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  )}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700">
                    <span className="h-4 w-4 rounded-full border border-gray-300 bg-white" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-gray-900">{t(language, "Default")}</span>
                    <span className="block text-[11px] text-gray-500">{t(language, "Light")}</span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setContrast(true)}
                  aria-pressed={highContrast}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border px-3 py-3 text-left transition-colors",
                    highContrast
                      ? "border-brand bg-brand/[0.06] shadow-sm"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  )}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1a1a1a] text-white">
                    <ContrastIcon aria-hidden="true" size={16} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-gray-900">{t(language, "High contrast")}</span>
                    <span className="block text-[11px] text-gray-500">{t(language, "Dark")}</span>
                  </span>
                </button>
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-400">
                {t(language, "Themes")}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
              {allThemes.map((option) => {
                const selected = theme === option.id;
                return (
                  <div
                    key={option.id}
                    className={cn(
                      "group relative rounded-xl border p-3 transition-all",
                      selected
                        ? "border-brand bg-brand/[0.06] shadow-sm"
                        : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelect(option.id)}
                      className="w-full text-left"
                    >
                      <span className="mb-2 flex overflow-hidden rounded-full border border-black/10">
                        <span className="h-3.5 flex-1" style={{ backgroundColor: option.vars.brand }} />
                        <span className="h-3.5 flex-1" style={{ backgroundColor: option.vars.brandTint }} />
                        <span className="h-3.5 flex-1" style={{ backgroundColor: option.vars.green }} />
                        <span className="h-3.5 flex-1" style={{ backgroundColor: option.vars.gold }} />
                      </span>
                      <span className="flex items-center justify-between gap-2">
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-gray-900">
                            {option.name}
                          </span>
                          <span className="block truncate text-[11px] text-gray-500">
                            {option.tagline}
                          </span>
                        </span>
                        <span
                          className={cn(
                            "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                            selected
                              ? "border-brand bg-brand text-white"
                              : "border-gray-300 text-transparent"
                          )}
                        >
                          <Check aria-hidden="true" size={12} strokeWidth={3} />
                        </span>
                      </span>
                    </button>

                    <div className="mt-2 flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
                      <button
                        type="button"
                        onClick={() => startEdit(option)}
                        aria-label={`Edit ${option.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
                      >
                        <Pencil aria-hidden="true" size={13} />
                      </button>
                      {!option.builtIn && (
                        <button
                          type="button"
                          onClick={() => handleDelete(option.id)}
                          aria-label={`Delete ${option.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 aria-hidden="true" size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={startCreate}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 px-4 py-3 text-sm font-medium text-gray-600 transition-colors hover:border-brand hover:bg-brand/[0.04] hover:text-brand"
            >
              <Plus aria-hidden="true" size={16} />
              {t(language, "Create custom theme")}
            </button>

            <p className="text-center text-[11px] leading-relaxed text-gray-400">
              {t(language, "Saved on this device. Presets can be duplicated and customised.")}
            </p>
          </div>
        </div>
      </div>
      </div>

      {editorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(language, "Theme editor")}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 p-4"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <h3 className="text-base font-semibold text-gray-900">
                {editingId ? t(language, "Edit theme") : t(language, "Create theme")}
              </h3>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label={t(language, "Close")}
                className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
              >
                <X aria-hidden="true" size={16} />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto px-6 py-5">
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-gray-500">
                    {t(language, "Name")}
                  </label>
                  <input
                    type="text"
                    value={draftName}
                    onChange={(event) => setDraftName(event.target.value)}
                    className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm text-gray-900 focus:border-brand focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-gray-500">
                    {t(language, "Tagline")}
                  </label>
                  <input
                    type="text"
                    value={draftTagline}
                    onChange={(event) => setDraftTagline(event.target.value)}
                    className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm text-gray-900 focus:border-brand focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {VAR_LABELS.map(({ key, label }) => (
                    <div key={key} className="flex items-center gap-2">
                      <input
                        type="color"
                        value={draftVars[key]}
                        onChange={(event) =>
                          setDraftVars((current) => ({
                            ...current,
                            [key]: event.target.value,
                          }))
                        }
                        className="h-9 w-9 shrink-0 cursor-pointer rounded-md border border-gray-200 bg-transparent p-0.5"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[11px] font-medium text-gray-600">{label}</p>
                        <input
                          type="text"
                          value={draftVars[key]}
                          onChange={(event) =>
                            setDraftVars((current) => ({
                              ...current,
                              [key]: event.target.value,
                            }))
                          }
                          className="h-7 w-full rounded border border-gray-200 px-2 text-[11px] text-gray-700 focus:border-brand focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-gray-200 p-3">
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-gray-400">
                    {t(language, "Preview")}
                  </p>
                  <div className="flex overflow-hidden rounded-full border border-black/10">
                    <span className="h-6 flex-1" style={{ backgroundColor: draftVars.brand }} />
                    <span className="h-6 flex-1" style={{ backgroundColor: draftVars.brandTint }} />
                    <span className="h-6 flex-1" style={{ backgroundColor: draftVars.green }} />
                    <span className="h-6 flex-1" style={{ backgroundColor: draftVars.gold }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-gray-100 px-6 py-4">
              {editingId ? (
                <button
                  type="button"
                  onClick={() => {
                    handleDelete(editingId);
                    setEditorOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm text-red-600 transition-colors hover:text-red-700"
                >
                  <Trash2 aria-hidden="true" size={14} />
                  {t(language, "Delete")}
                </button>
              ) : (
                <span />
              )}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600 transition-colors hover:bg-gray-50"
                >
                  {t(language, "Cancel")}
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
                >
                  {t(language, "Save")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ColorSwitcher;
