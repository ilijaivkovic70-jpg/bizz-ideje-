"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  MODE_STORAGE_KEY,
  SURPRISE_SESSION_KEY,
  SURPRISE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  themeOfTheDay,
  randomTheme,
  type ThemeMode,
  type ThemeName,
} from "@/lib/theme";

type ThemeContextValue = {
  theme: ThemeName;
  mode: ThemeMode;
  surpriseMe: boolean;
  setTheme: (theme: ThemeName) => void;
  setMode: (mode: ThemeMode) => void;
  setSurpriseMe: (on: boolean) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function resolveIsDark(mode: ThemeMode): boolean {
  if (mode === "dark") return true;
  if (mode === "light") return false;
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

function applyToDocument(theme: ThemeName, mode: ThemeMode) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.classList.toggle("dark", resolveIsDark(mode));
}

function readInitialState() {
  if (typeof window === "undefined") {
    return { theme: "minimal" as ThemeName, mode: "system" as ThemeMode, surpriseMe: false };
  }

  const storedMode = (localStorage.getItem(MODE_STORAGE_KEY) as ThemeMode) || "system";
  const storedSurprise = localStorage.getItem(SURPRISE_STORAGE_KEY) === "1";
  const storedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeName | null;

  let activeTheme: ThemeName;
  if (storedSurprise) {
    const sessionTheme = sessionStorage.getItem(SURPRISE_SESSION_KEY) as ThemeName | null;
    activeTheme = sessionTheme ?? randomTheme();
    sessionStorage.setItem(SURPRISE_SESSION_KEY, activeTheme);
  } else {
    activeTheme = storedTheme ?? themeOfTheDay();
  }

  return { theme: activeTheme, mode: storedMode, surpriseMe: storedSurprise };
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [initial] = useState(readInitialState);
  const [theme, setThemeState] = useState<ThemeName>(initial.theme);
  const [mode, setModeState] = useState<ThemeMode>(initial.mode);
  const [surpriseMe, setSurpriseMeState] = useState(initial.surpriseMe);

  useEffect(() => {
    applyToDocument(theme, mode);

    if (mode === "system") {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const onChange = () => applyToDocument(theme, "system");
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }
  }, [theme, mode]);

  const setTheme = useCallback(
    (next: ThemeName) => {
      setThemeState(next);
      localStorage.setItem(THEME_STORAGE_KEY, next);
      localStorage.setItem(SURPRISE_STORAGE_KEY, "0");
      setSurpriseMeState(false);
      applyToDocument(next, mode);
    },
    [mode]
  );

  const setMode = useCallback(
    (next: ThemeMode) => {
      setModeState(next);
      localStorage.setItem(MODE_STORAGE_KEY, next);
      applyToDocument(theme, next);
    },
    [theme]
  );

  const setSurpriseMe = useCallback(
    (on: boolean) => {
      setSurpriseMeState(on);
      localStorage.setItem(SURPRISE_STORAGE_KEY, on ? "1" : "0");
      if (on) {
        const next = randomTheme(theme);
        sessionStorage.setItem(SURPRISE_SESSION_KEY, next);
        setThemeState(next);
        applyToDocument(next, mode);
      }
    },
    [theme, mode]
  );

  const value = useMemo(
    () => ({ theme, mode, surpriseMe, setTheme, setMode, setSurpriseMe }),
    [theme, mode, surpriseMe, setTheme, setMode, setSurpriseMe]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
