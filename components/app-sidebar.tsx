"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, BarChart3, Lightbulb, Menu, X } from "lucide-react";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/stats", label: "Statistika", icon: BarChart3 },
];

export function AppSidebar({
  userEmail,
  onLogout,
}: {
  userEmail?: string | null;
  onLogout: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = (
    <nav className="flex flex-col gap-1">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || pathname?.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setMobileOpen(false)}
            className={cn(
              "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon className="size-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="glass-panel sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-6 border-r px-4 py-5 md:flex">
        <Link href="/dashboard" className="flex items-center gap-2 px-1">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[var(--shadow-glow)]">
            <Lightbulb className="size-4" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-foreground">
            Ideja App
          </span>
        </Link>

        {nav}

        <div className="mt-auto flex flex-col gap-3">
          <div className="flex items-center justify-between rounded-lg border border-border px-2.5 py-2">
            <span className="min-w-0 truncate text-xs text-muted-foreground" title={userEmail ?? undefined}>
              {userEmail}
            </span>
            <ThemeSwitcher />
          </div>
          {onLogout}
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="glass-panel sticky top-0 z-40 flex items-center justify-between border-b px-4 py-3 md:hidden">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Lightbulb className="size-3.5" />
          </span>
          <span className="text-sm font-semibold text-foreground">Ideja App</span>
        </Link>
        <div className="flex items-center gap-1.5">
          <ThemeSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Zatvori meni" : "Otvori meni"}
            aria-expanded={mobileOpen}
            className="flex size-8 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="glass-panel animate-rise-in sticky top-[57px] z-30 flex flex-col gap-4 border-b px-4 py-4 md:hidden">
          {nav}
          <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
            <span className="min-w-0 truncate text-xs text-muted-foreground">
              {userEmail}
            </span>
            {onLogout}
          </div>
        </div>
      )}
    </>
  );
}
