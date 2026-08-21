import Link from "next/link";
import { createIdea } from "@/lib/actions/ideas";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { IdeaStatusField } from "@/components/idea-status-field";
import { IdeaPriorityField } from "@/components/idea-priority-field";
import { SubmitButton } from "@/components/submit-button";

export default async function NewIdeaPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-6 px-4 py-8 sm:px-6 sm:py-10">
      <div className="animate-rise-in">
        <h1 className="text-2xl font-semibold text-foreground">Nova ideja</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Zapiši osnovne podatke — detalje analize dodaješ kasnije.
        </p>
      </div>

      {error && (
        <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      <form action={createIdea} className="animate-rise-in flex flex-col gap-4" style={{ animationDelay: "60ms" }}>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="title">Naslov</Label>
          <Input id="title" name="title" required autoFocus />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="description">Zašto je ova ideja dobra?</Label>
          <Textarea id="description" name="description" rows={4} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="status">Status</Label>
            <IdeaStatusField />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="priority">Prioritet</Label>
            <IdeaPriorityField />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="pros">Koje su prednosti?</Label>
          <Textarea id="pros" name="pros" rows={4} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="cons">Koje su mane/rizici?</Label>
          <Textarea id="cons" name="cons" rows={4} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="feasibility_notes">
            Da li ova ideja realno može da se implementira? Zašto/zašto ne?
          </Label>
          <Textarea id="feasibility_notes" name="feasibility_notes" rows={4} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="steps_taken">Koje si korake do sad preduzeo?</Label>
          <Textarea id="steps_taken" name="steps_taken" rows={4} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="tags">Tagovi</Label>
          <Input id="tags" name="tags" placeholder="npr. biznis, aplikacija" />
          <p className="text-xs text-muted-foreground">Odvoji tagove zarezom.</p>
        </div>

        <div className="flex items-center gap-3">
          <SubmitButton pendingText="Čuvam...">Sačuvaj</SubmitButton>
          <Link
            href="/dashboard"
            className="text-sm text-muted-foreground hover:underline"
          >
            Otkaži
          </Link>
        </div>
      </form>
    </div>
  );
}
