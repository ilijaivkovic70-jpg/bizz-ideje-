import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { ThemeProvider } from "@/components/theme-provider";
import { AppSidebar } from "@/components/app-sidebar";
import { NO_FLASH_SCRIPT } from "@/lib/theme";
import { LogOut } from "lucide-react";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Ideja App",
  description: "Lična aplikacija za organizaciju ideja",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="sr" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: NO_FLASH_SCRIPT }} />
      </head>
      <body className="min-h-full bg-background text-foreground">
        <ThemeProvider>
          <div className="atmo" aria-hidden="true">
            <span />
          </div>
          {user ? (
            <div className="flex min-h-dvh flex-col md:flex-row">
              <AppSidebar
                userEmail={user.email}
                onLogout={
                  <form action={logout}>
                    <Button type="submit" variant="outline" size="sm" className="w-full">
                      <LogOut className="size-3.5" />
                      Odjavi se
                    </Button>
                  </form>
                }
              />
              <main className="min-w-0 flex-1">{children}</main>
            </div>
          ) : (
            <main className="min-h-dvh">{children}</main>
          )}
        </ThemeProvider>
      </body>
    </html>
  );
}
