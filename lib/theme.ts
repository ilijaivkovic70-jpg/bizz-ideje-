export const THEMES = [
  "aurora",
  "ocean",
  "sunset",
  "forest",
  "midnight",
  "minimal",
] as const;

export type ThemeName = (typeof THEMES)[number];

export const THEME_LABELS: Record<ThemeName, string> = {
  aurora: "Aurora",
  ocean: "Ocean",
  sunset: "Sunset",
  forest: "Forest",
  midnight: "Midnight",
  minimal: "Minimal",
};

export const THEME_SWATCHES: Record<ThemeName, [string, string, string]> = {
  aurora: ["#a855f7", "#6366f1", "#f472b6"],
  ocean: ["#22d3ee", "#0ea5e9", "#2dd4bf"],
  sunset: ["#fb923c", "#f472b6", "#a855f7"],
  forest: ["#34d399", "#22c55e", "#a3e635"],
  midnight: ["#4f46e5", "#1e3a8a", "#818cf8"],
  minimal: ["#c7d2fe", "#e2e8f0", "#ddd6fe"],
};

export type ThemeMode = "light" | "dark" | "system";

export const THEME_STORAGE_KEY = "ideja-app:theme";
export const MODE_STORAGE_KEY = "ideja-app:mode";
export const SURPRISE_STORAGE_KEY = "ideja-app:surprise";
export const SURPRISE_SESSION_KEY = "ideja-app:surprise-session";

/** Deterministic "theme of the day" — same theme all day, changes daily. */
export function themeOfTheDay(date: Date = new Date()): ThemeName {
  const dayNumber = Math.floor(date.getTime() / 86_400_000);
  return THEMES[dayNumber % THEMES.length];
}

export function randomTheme(exclude?: ThemeName): ThemeName {
  const pool = exclude ? THEMES.filter((t) => t !== exclude) : THEMES;
  return pool[Math.floor(Math.random() * pool.length)];
}

/** Inline script injected before hydration to avoid a flash of the wrong theme. */
export const NO_FLASH_SCRIPT = `
(function () {
  try {
    var THEMES = ${JSON.stringify(THEMES)};
    var themeKey = ${JSON.stringify(THEME_STORAGE_KEY)};
    var modeKey = ${JSON.stringify(MODE_STORAGE_KEY)};
    var surpriseKey = ${JSON.stringify(SURPRISE_STORAGE_KEY)};
    var sessionKey = ${JSON.stringify(SURPRISE_SESSION_KEY)};

    var mode = localStorage.getItem(modeKey) || "system";
    var theme = localStorage.getItem(themeKey);
    var surprise = localStorage.getItem(surpriseKey) === "1";

    if (surprise) {
      theme = sessionStorage.getItem(sessionKey);
      if (!theme || THEMES.indexOf(theme) === -1) {
        theme = THEMES[Math.floor(Math.random() * THEMES.length)];
        sessionStorage.setItem(sessionKey, theme);
      }
    } else if (!theme || THEMES.indexOf(theme) === -1) {
      var dayNumber = Math.floor(Date.now() / 86400000);
      theme = THEMES[dayNumber % THEMES.length];
    }

    var isDark =
      mode === "dark" ||
      (mode === "system" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    var root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.classList.toggle("dark", isDark);
  } catch (e) {}
})();
`;
