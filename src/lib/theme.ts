export type ThemeId =
  | "heritage"
  | "emerald"
  | "sapphire"
  | "plum"
  | "terracotta"
  | "graphite";

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  tagline: string;
  /** Primary accent — drives links, buttons, rules. */
  brand: string;
  /** Secondary surface — header band, footer, dark sections. */
  green: string;
}

export const THEMES: ThemeDefinition[] = [
  {
    id: "heritage",
    name: "Heritage",
    tagline: "Maroon & forest",
    brand: "#74201e",
    green: "#1f3624",
  },
  {
    id: "emerald",
    name: "Emerald",
    tagline: "Valley green",
    brand: "#14684b",
    green: "#123a2b",
  },
  {
    id: "sapphire",
    name: "Sapphire",
    tagline: "Indigo & slate",
    brand: "#1d4e89",
    green: "#16263f",
  },
  {
    id: "plum",
    name: "Plum",
    tagline: "Royal violet",
    brand: "#5f2660",
    green: "#2a1a33",
  },
  {
    id: "terracotta",
    name: "Terracotta",
    tagline: "Clay & walnut",
    brand: "#9a3b22",
    green: "#3d2a1e",
  },
  {
    id: "graphite",
    name: "Graphite",
    tagline: "Neutral ink",
    brand: "#33403c",
    green: "#232b29",
  },
];

export const THEME_STORAGE_KEY = "uos-theme";
export const CONTRAST_STORAGE_KEY = "uos-high-contrast";

/** Fired after the palette changes so every switcher stays in sync. */
export const THEME_CHANGE_EVENT = "uos:theme-change";
/** Fired by the header button to open the floating theme panel. */
export const THEME_PANEL_EVENT = "uos:open-theme-panel";

export const DEFAULT_THEME: ThemeId = "heritage";

/** Subscription used with useSyncExternalStore so every control stays in sync. */
export function subscribeToTheme(onChange: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return THEMES.some((theme) => theme.id === value);
}

export function readStoredTheme(): ThemeId {
  if (typeof window === "undefined") return DEFAULT_THEME;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeId(stored) ? stored : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function readStoredContrast(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CONTRAST_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export function applyTheme(id: ThemeId) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", id);
}

export function setTheme(id: ThemeId) {
  applyTheme(id);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, id);
  } catch {
    // storage can be unavailable (private mode)
  }
  window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail: id }));
}

export function setContrast(enabled: boolean) {
  document.documentElement.classList.toggle("high-contrast", enabled);
  try {
    window.localStorage.setItem(CONTRAST_STORAGE_KEY, String(enabled));
  } catch {
    // storage can be unavailable (private mode)
  }
  window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail: readStoredTheme() }));
}
