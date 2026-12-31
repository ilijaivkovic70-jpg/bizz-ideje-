import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { tagNameFromRelation } from "@/lib/tags";
import { updateIdea } from "@/lib/actions/ideas";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { DeleteIdeaButton } from "@/components/delete-idea-button";
import { IdeaStatusField } from "@/components/idea-status-field";
import { IdeaPriorityField } from "@/components/idea-priority-field";
import { SubmitButton } from "@/components/submit-button";
import type { IdeaStatus, Priority } from "@/lib/constants";

export default async function EditIdeaPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const supabase = await createClient();

  const { data: idea } = await supabase
    .from("ideas")
    .select(
      "id, title, description, status, priority, pros, cons, feasibility_notes, steps_taken"
    )
    .eq("id", id)
    .single();

  if (!idea) {
    notFound();
  }

  const { data: ideaTags } = await supabase
    .from("idea_tags")
    .select("tags(name)")
    .eq("idea_id", id);

  const tagsValue = (ideaTags ?? [])
    .map((row) => tagNameFromRelation(row.tags))
    .filter((name): name is string => Boolean(name))
    .join(", ");

  const updateIdeaWithId = updateIdea.bind(null, id);

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-6 px-4 py-8 sm:px-6 sm:py-10">
      <div className="animate-rise-in">
        <h1 className="text-2xl font-semibold text-foreground">
          Izmeni ideju
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Ažuriraj osnovne podatke o ideji.
        </p>
      </div>

      {error && (
        <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      <form action={updateIdeaWithId} className="animate-rise-in flex flex-col gap-4" style={{ animationDelay: "60ms" }}>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="title">Naslov</Label>
          <Input
            id="title"
            name="title"
            defaultValue={idea.title}
            required
            autoFocus
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="description">Zašto je ova ideja dobra?</Label>
          <Textarea
            id="description"
            name="description"
            rows={4}
            defaultValue={idea.description ?? ""}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="status">Status</Label>
            <IdeaStatusField defaultValue={idea.status as IdeaStatus} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="priority">Prioritet</Label>
            <IdeaPriorityField defaultValue={idea.priority as Priority} />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="pros">Koje su prednosti?</Label>
          <Textarea
            id="pros"
            name="pros"
            rows={4}
            defaultValue={idea.pros ?? ""}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="cons">Koje su mane/rizici?</Label>
          <Textarea
            id="cons"
            name="cons"
            rows={4}
            defaultValue={idea.cons ?? ""}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="feasibility_notes">
            Da li ova ideja realno može da se implementira? Zašto/zašto ne?
          </Label>
          <Textarea
            id="feasibility_notes"
            name="feasibility_notes"
            rows={4}
            defaultValue={idea.feasibility_notes ?? ""}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="steps_taken">Koje si korake do sad preduzeo?</Label>
          <Textarea
            id="steps_taken"
            name="steps_taken"
            rows={4}
            defaultValue={idea.steps_taken ?? ""}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="tags">Tagovi</Label>
          <Input
            id="tags"
            name="tags"
            placeholder="npr. biznis, aplikacija"
            defaultValue={tagsValue}
          />
          <p className="text-xs text-muted-foreground">Odvoji tagove zarezom.</p>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <SubmitButton pendingText="Čuvam...">Sačuvaj</SubmitButton>
            <Link
              href={`/ideas/${id}`}
              className="text-sm text-muted-foreground hover:underline"
            >
              Otkaži
            </Link>
          </div>
          <DeleteIdeaButton id={id} />
        </div>
      </form>
    </div>
  );
}
