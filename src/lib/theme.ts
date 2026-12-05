export type ThemeVars = {
  brand: string;
  brandHover: string;
  brandDeep: string;
  brandTint: string;
  green: string;
  green2: string;
  greenLight: string;
  gold: string;
};

export type BuiltInTheme = {
  id: string;
  name: string;
  tagline: string;
  vars: ThemeVars;
  builtIn: true;
};

export type CustomTheme = {
  id: string;
  name: string;
  tagline: string;
  vars: ThemeVars;
  builtIn: false;
};

export type Theme = BuiltInTheme | CustomTheme;

export const DEFAULT_THEME = "heritage";
export type ThemeId = string;

export const THEME_STORAGE_KEY = "uos-theme";
export const CONTRAST_STORAGE_KEY = "uos-high-contrast";
export const CUSTOM_THEMES_STORAGE_KEY = "uos-custom-themes";

export const THEME_CHANGE_EVENT = "uos:theme-change";
export const THEME_PANEL_EVENT = "uos:open-theme-panel";
export const CUSTOM_THEMES_CHANGE_EVENT = "uos:custom-themes-change";

export const THEME_VAR_KEYS = [
  "--brand",
  "--brand-hover",
  "--brand-deep",
  "--brand-tint",
  "--green",
  "--green-2",
  "--green-light",
  "--gold",
] as const;

export const BUILT_IN_THEMES: BuiltInTheme[] = [
  {
    id: "heritage",
    name: "Heritage",
    tagline: "Maroon & forest",
    builtIn: true,
    vars: {
      brand: "#74201e",
      brandHover: "#5e1a18",
      brandDeep: "#4a1412",
      brandTint: "#e8b4b2",
      green: "#1f3624",
      green2: "#2a4a33",
      greenLight: "#3d5f43",
      gold: "#c9a227",
    },
  },
  {
    id: "pine",
    name: "Pine",
    tagline: "Pine & gold",
    builtIn: true,
    vars: {
      brand: "#6e1a24",
      brandHover: "#8d2430",
      brandDeep: "#4f1219",
      brandTint: "#e6d3a3",
      green: "#0a2f24",
      green2: "#134536",
      greenLight: "#1b5a45",
      gold: "#d4b56a",
    },
  },
  {
    id: "emerald",
    name: "Emerald",
    tagline: "Valley green",
    builtIn: true,
    vars: {
      brand: "#14684b",
      brandHover: "#0f5239",
      brandDeep: "#0a3d2a",
      brandTint: "#9fe0c2",
      green: "#123a2b",
      green2: "#1a4d3a",
      greenLight: "#245c45",
      gold: "#d4b15a",
    },
  },
  {
    id: "sapphire",
    name: "Sapphire",
    tagline: "Indigo & slate",
    builtIn: true,
    vars: {
      brand: "#1d4e89",
      brandHover: "#173f6e",
      brandDeep: "#102d52",
      brandTint: "#a8c8ef",
      green: "#16263f",
      green2: "#1f3352",
      greenLight: "#2a4468",
      gold: "#d6b86a",
    },
  },
  {
    id: "plum",
    name: "Plum",
    tagline: "Royal violet",
    builtIn: true,
    vars: {
      brand: "#5f2660",
      brandHover: "#4d1f4f",
      brandDeep: "#3a173c",
      brandTint: "#d9b3db",
      green: "#2a1a33",
      green2: "#3a2545",
      greenLight: "#4d3359",
      gold: "#c9a86a",
    },
  },
  {
    id: "terracotta",
    name: "Terracotta",
    tagline: "Clay & walnut",
    builtIn: true,
    vars: {
      brand: "#9a3b22",
      brandHover: "#7e301c",
      brandDeep: "#632515",
      brandTint: "#e8b5a6",
      green: "#3d2a1e",
      green2: "#52382a",
      greenLight: "#6b4a36",
      gold: "#d4a85a",
    },
  },
  {
    id: "graphite",
    name: "Graphite",
    tagline: "Neutral ink",
    builtIn: true,
    vars: {
      brand: "#33403c",
      brandHover: "#27312e",
      brandDeep: "#1f2826",
      brandTint: "#bcd0c9",
      green: "#232b29",
      green2: "#2a3331",
      greenLight: "#3c4744",
      gold: "#c2c9a0",
    },
  },
  {
    id: "rose",
    name: "Rose",
    tagline: "Blush & burgundy",
    builtIn: true,
    vars: {
      brand: "#b03060",
      brandHover: "#922750",
      brandDeep: "#6e1d3c",
      brandTint: "#f0b8cc",
      green: "#3a1f2a",
      green2: "#4d2a38",
      greenLight: "#633647",
      gold: "#d9a86a",
    },
  },
  {
    id: "coral",
    name: "Coral",
    tagline: "Warm & lively",
    builtIn: true,
    vars: {
      brand: "#d95a3a",
      brandHover: "#b84a2f",
      brandDeep: "#8f3823",
      brandTint: "#f2c4b8",
      green: "#3d2620",
      green2: "#52332b",
      greenLight: "#6b4236",
      gold: "#e0b85a",
    },
  },
  {
    id: "amber",
    name: "Amber",
    tagline: "Golden & warm",
    builtIn: true,
    vars: {
      brand: "#c98a1a",
      brandHover: "#a87215",
      brandDeep: "#825710",
      brandTint: "#f0d8a8",
      green: "#332a18",
      green2: "#453822",
      greenLight: "#5c4a2e",
      gold: "#e8c85a",
    },
  },
  {
    id: "sunflower",
    name: "Sunflower",
    tagline: "Bright & cheerful",
    builtIn: true,
    vars: {
      brand: "#d4a017",
      brandHover: "#b38613",
      brandDeep: "#8c680f",
      brandTint: "#f2e2a8",
      green: "#2f3318",
      green2: "#3f4522",
      greenLight: "#545c2e",
      gold: "#f0d060",
    },
  },
  {
    id: "lime",
    name: "Lime",
    tagline: "Fresh & vibrant",
    builtIn: true,
    vars: {
      brand: "#6a9a1a",
      brandHover: "#588015",
      brandDeep: "#436310",
      brandTint: "#d4e8a8",
      green: "#263318",
      green2: "#334522",
      greenLight: "#445c2e",
      gold: "#b8c85a",
    },
  },
  {
    id: "teal",
    name: "Teal",
    tagline: "Deep & calm",
    builtIn: true,
    vars: {
      brand: "#1a7a7a",
      brandHover: "#156363",
      brandDeep: "#0f4a4a",
      brandTint: "#a8e0e0",
      green: "#183333",
      green2: "#224545",
      greenLight: "#2e5c5c",
      gold: "#c8b86a",
    },
  },
  {
    id: "cyan",
    name: "Cyan",
    tagline: "Cool & clear",
    builtIn: true,
    vars: {
      brand: "#1a8aa8",
      brandHover: "#15728c",
      brandDeep: "#0f566b",
      brandTint: "#a8e0ef",
      green: "#182f38",
      green2: "#223f4a",
      greenLight: "#2e5463",
      gold: "#c8c86a",
    },
  },
  {
    id: "indigo",
    name: "Indigo",
    tagline: "Deep & royal",
    builtIn: true,
    vars: {
      brand: "#3a3a8a",
      brandHover: "#2f2f70",
      brandDeep: "#232355",
      brandTint: "#b8b8e8",
      green: "#1f1f33",
      green2: "#2a2a45",
      greenLight: "#383859",
      gold: "#c8b86a",
    },
  },
  {
    id: "violet",
    name: "Violet",
    tagline: "Soft & dreamy",
    builtIn: true,
    vars: {
      brand: "#7a4a9a",
      brandHover: "#653d80",
      brandDeep: "#4d2e61",
      brandTint: "#d8c4e8",
      green: "#2a1f33",
      green2: "#382a45",
      greenLight: "#4a3859",
      gold: "#c8a86a",
    },
  },
  {
    id: "fuchsia",
    name: "Fuchsia",
    tagline: "Bold & vivid",
    builtIn: true,
    vars: {
      brand: "#a81a8a",
      brandHover: "#8a1572",
      brandDeep: "#660f55",
      brandTint: "#e8a8e0",
      green: "#331833",
      green2: "#452245",
      greenLight: "#5c2e5c",
      gold: "#d8a86a",
    },
  },
  {
    id: "slate",
    name: "Slate",
    tagline: "Cool & neutral",
    builtIn: true,
    vars: {
      brand: "#4a5a6a",
      brandHover: "#3d4b58",
      brandDeep: "#2f3a45",
      brandTint: "#c4ccd4",
      green: "#23282e",
      green2: "#2d333a",
      greenLight: "#3c444d",
      gold: "#b8b8a0",
    },
  },
  {
    id: "crimson",
    name: "Crimson",
    tagline: "Rich & classic",
    builtIn: true,
    vars: {
      brand: "#a81a2a",
      brandHover: "#8a1522",
      brandDeep: "#660f1a",
      brandTint: "#e8a8b0",
      green: "#33181c",
      green2: "#452226",
      greenLight: "#5c2e32",
      gold: "#d8a86a",
    },
  },
  {
    id: "pakistan-day",
    name: "Pakistan Day",
    tagline: "Green, red & white",
    builtIn: true,
    vars: {
      brand: "#009246",
      brandHover: "#007a38",
      brandDeep: "#005c2b",
      brandTint: "#bfe6cf",
      green: "#0b3d22",
      green2: "#11482b",
      greenLight: "#17603a",
      gold: "#ce1126",
    },
  },
];

// Backwards-compatible alias used by existing components.
export const THEMES = BUILT_IN_THEMES;

// ---- custom theme storage ----

let cachedCustomThemes: CustomTheme[] = [];
let cachedCustomJson = "";

function readCustomThemesFromStorage(): CustomTheme[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_THEMES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (t) =>
        t &&
        typeof t.id === "string" &&
        typeof t.name === "string" &&
        t.vars &&
        typeof t.vars.brand === "string"
    ) as CustomTheme[];
  } catch {
    return [];
  }
}

function refreshCustomCache() {
  const next = readCustomThemesFromStorage();
  const json = JSON.stringify(next);
  if (json !== cachedCustomJson) {
    cachedCustomThemes = next;
    cachedCustomJson = json;
  }
}

export function readCustomThemes(): CustomTheme[] {
  refreshCustomCache();
  return cachedCustomThemes;
}

export function writeCustomThemes(themes: CustomTheme[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CUSTOM_THEMES_STORAGE_KEY, JSON.stringify(themes));
  cachedCustomThemes = themes;
  cachedCustomJson = JSON.stringify(themes);
  window.dispatchEvent(new CustomEvent(CUSTOM_THEMES_CHANGE_EVENT));
}

export function saveCustomTheme(theme: CustomTheme) {
  const themes = readCustomThemes().filter((t) => t.id !== theme.id);
  themes.push(theme);
  writeCustomThemes(themes);
}

export function deleteCustomTheme(id: string) {
  writeCustomThemes(readCustomThemes().filter((t) => t.id !== id));
}

export function getTheme(id: string): Theme | undefined {
  const builtIn = BUILT_IN_THEMES.find((t) => t.id === id);
  if (builtIn) return builtIn;
  return readCustomThemes().find((t) => t.id === id);
}

export function getAllThemes(): Theme[] {
  return [...BUILT_IN_THEMES, ...readCustomThemes()];
}

export function isBuiltIn(id: string): boolean {
  return BUILT_IN_THEMES.some((t) => t.id === id);
}

// ---- storage helpers ----

export function readStoredTheme(): string {
  if (typeof window === "undefined") return DEFAULT_THEME;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored && getTheme(stored)) return stored;
  } catch {
    /* ignore */
  }
  return DEFAULT_THEME;
}

export function readStoredContrast(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CONTRAST_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function applyVarsToElement(vars: ThemeVars, target: HTMLElement) {
  target.style.setProperty("--brand", vars.brand);
  target.style.setProperty("--brand-hover", vars.brandHover);
  target.style.setProperty("--brand-deep", vars.brandDeep);
  target.style.setProperty("--brand-tint", vars.brandTint);
  target.style.setProperty("--green", vars.green);
  target.style.setProperty("--green-2", vars.green2);
  target.style.setProperty("--green-light", vars.greenLight);
  target.style.setProperty("--gold", vars.gold);
}

function clearVarsFromElement(target: HTMLElement) {
  for (const key of THEME_VAR_KEYS) target.style.removeProperty(key);
}

export function applyTheme(id: string) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const theme = getTheme(id);
  if (!theme) {
    // fallback
    root.setAttribute("data-theme", DEFAULT_THEME);
    clearVarsFromElement(root);
    return;
  }
  if (theme.builtIn) {
    clearVarsFromElement(root);
    root.setAttribute("data-theme", theme.id);
  } else {
    root.removeAttribute("data-theme");
    applyVarsToElement(theme.vars, root);
  }
}

export type SpecialDay = {
  month: number;
  day: number;
  themeId: string;
  label: string;
};

export const SPECIAL_DAYS: SpecialDay[] = [
  { month: 8, day: 14, themeId: "pakistan-day", label: "Pakistan Day" },
];

export function getSpecialDayTheme(month: number, day: number): string | undefined {
  const found = SPECIAL_DAYS.find((entry) => entry.month === month && entry.day === day);
  return found?.themeId;
}

export function setTheme(id: string) {
  if (typeof window === "undefined") return;
  if (!getTheme(id)) return;
  applyTheme(id);
  window.localStorage.setItem(THEME_STORAGE_KEY, id);
  window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail: id }));
}

export function setContrast(enabled: boolean) {
  if (typeof window === "undefined") return;
  const root = document.documentElement;
  if (enabled) root.classList.add("high-contrast");
  else root.classList.remove("high-contrast");
  window.localStorage.setItem(CONTRAST_STORAGE_KEY, String(enabled));
  window.dispatchEvent(
    new CustomEvent(THEME_CHANGE_EVENT, { detail: readStoredTheme() })
  );
}

export function subscribeToTheme(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(THEME_CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  window.addEventListener(CUSTOM_THEMES_CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
    window.removeEventListener(CUSTOM_THEMES_CHANGE_EVENT, handler);
  };
}

export function subscribeToCustomThemes(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(CUSTOM_THEMES_CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CUSTOM_THEMES_CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function newCustomThemeId(): string {
  return "custom-" + Math.random().toString(36).slice(2, 10);
}

export function makeCustomTheme(
  name: string,
  tagline: string,
  vars: ThemeVars,
  id?: string
): CustomTheme {
  return { id: id ?? newCustomThemeId(), name, tagline, vars, builtIn: false };
}
