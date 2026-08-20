import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";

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
    <html lang="sr" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <header className="flex items-center justify-between border-b border-border bg-card px-6 py-3">
          <span className="text-lg font-semibold text-foreground">Ideja App</span>
          {user && (
            <form action={logout}>
              <Button type="submit" variant="ghost" size="sm">
                Odjavi se
              </Button>
            </form>
          )}
        </header>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
