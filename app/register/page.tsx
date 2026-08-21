import Link from "next/link";
import { Lightbulb } from "lucide-react";
import { register } from "@/lib/actions/auth";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/submit-button";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="flex min-h-dvh items-center justify-center px-4 py-16">
      <div className="animate-rise-in w-full max-w-sm rounded-2xl bg-card p-8 shadow-[var(--shadow-lg)] ring-1 ring-foreground/10">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[var(--shadow-glow)]">
            <Lightbulb className="size-4.5" />
          </span>
          <span className="text-sm font-semibold text-foreground">Ideja App</span>
        </div>

        <h1 className="mt-6 text-xl font-semibold text-foreground">Registracija</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Napravi nalog i počni da beležiš svoje ideje.
        </p>

        {error && (
          <p className="mt-4 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}

        <form action={register} className="mt-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" required autoFocus />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">Lozinka</Label>
            <Input id="password" name="password" type="password" required minLength={6} />
          </div>

          <SubmitButton pendingText="Registracija..." className="mt-2 w-full">
            Registruj se
          </SubmitButton>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Već imaš nalog?{" "}
          <Link href="/login" className="text-primary hover:underline">
            Uloguj se
          </Link>
        </p>
      </div>
    </div>
  );
}
