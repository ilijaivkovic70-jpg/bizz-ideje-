"use client";

import { useEffect, useRef, useState } from "react";
import { Monitor, Moon, Palette, Shuffle, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { THEMES, THEME_LABELS, THEME_SWATCHES, type ThemeMode } from "@/lib/theme";
import { cn } from "@/lib/utils";

const MODE_OPTIONS: { value: ThemeMode; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Svetla", icon: Sun },
  { value: "dark", label: "Tamna", icon: Moon },
  { value: "system", label: "Sistem", icon: Monitor },
];

export function ThemeSwitcher() {
  const { theme, mode, surpriseMe, setTheme, setMode, setSurpriseMe } = useTheme();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="relative" ref={panelRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Izbor teme"
        className="flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 outline-none"
      >
        <Palette className="size-4" />
      </button>

      {open && (
        <div
          role="menu"
          className="glass-panel animate-rise-in absolute right-0 z-50 mt-2 w-64 rounded-xl p-3 shadow-lg"
          style={{ animationDuration: "var(--duration-fast)" }}
        >
          <p className="px-1 text-xs font-medium text-muted-foreground">Režim</p>
          <div className="mt-1.5 grid grid-cols-3 gap-1">
            {MODE_OPTIONS.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => setMode(value)}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-lg border px-2 py-1.5 text-[0.7rem] transition-colors",
                  mode === value
                    ? "border-primary/40 bg-accent text-accent-foreground"
                    : "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="size-3.5" />
                {label}
              </button>
            ))}
          </div>

          <p className="mt-3 px-1 text-xs font-medium text-muted-foreground">Tema</p>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            {THEMES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTheme(t)}
                className={cn(
                  "flex items-center gap-2 rounded-lg border px-2 py-1.5 text-left text-xs transition-colors",
                  theme === t && !surpriseMe
                    ? "border-primary/40 bg-accent text-accent-foreground"
                    : "border-transparent text-foreground hover:bg-muted"
                )}
              >
                <span className="flex shrink-0 -space-x-1.5">
                  {THEME_SWATCHES[t].map((color, i) => (
                    <span
                      key={i}
                      className="size-3 rounded-full ring-2 ring-card"
                      style={{ background: color }}
                    />
                  ))}
                </span>
                {THEME_LABELS[t]}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSurpriseMe(!surpriseMe)}
            className={cn(
              "mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors",
              surpriseMe
                ? "border-primary/40 bg-accent text-accent-foreground"
                : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Shuffle className="size-3.5" />
            Iznenadi me{surpriseMe ? " — uključeno" : ""}
          </button>
        </div>
      )}
    </div>
  );
}
