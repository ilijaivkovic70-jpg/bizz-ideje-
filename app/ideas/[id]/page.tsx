import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { tagNameFromRelation } from "@/lib/tags";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  STATUS_LABELS,
  STATUS_COLORS,
  PRIORITY_LABELS,
  PRIORITY_COLORS,
  type IdeaStatus,
  type Priority,
} from "@/lib/constants";
import { uploadAttachment } from "@/lib/actions/attachments";
import { DeleteAttachmentButton } from "@/components/delete-attachment-button";
import { SubmitButton } from "@/components/submit-button";
import { PinIdeaButton } from "@/components/pin-idea-button";

const ATTACHMENTS_BUCKET = "idea-attachments";

function Section({
  title,
  content,
}: {
  title: string;
  content: string | null;
}) {
  return (
    <Card className="rounded-xl ring-1 ring-foreground/10">
      <CardHeader>
        <CardTitle className="text-base font-semibold text-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {content?.trim() ? (
          <p className="whitespace-pre-wrap text-sm text-muted-foreground">
            {content}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground/60">Nije popunjeno.</p>
        )}
      </CardContent>
    </Card>
  );
}

export default async function IdeaDetailPage({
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
      "id, title, description, status, priority, pinned, pros, cons, feasibility_notes, steps_taken"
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

  const tags = (ideaTags ?? [])
    .map((row) => tagNameFromRelation(row.tags))
    .filter((name): name is string => Boolean(name));

  const { data: attachmentRows } = await supabase
    .from("attachments")
    .select("id, file_path, file_name, created_at")
    .eq("idea_id", id)
    .order("created_at", { ascending: false });

  const attachments = await Promise.all(
    (attachmentRows ?? []).map(async (attachment) => {
      const { data } = await supabase.storage
        .from(ATTACHMENTS_BUCKET)
        .createSignedUrl(attachment.file_path, 60 * 60);
      return { ...attachment, url: data?.signedUrl ?? null };
    })
  );

  const uploadAttachmentWithId = uploadAttachment.bind(null, id);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/dashboard"
        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        ← Nazad na listu
      </Link>

      <div className="animate-rise-in mt-4 flex flex-wrap items-start justify-between gap-2">
        <h1 className="min-w-0 text-2xl font-semibold text-foreground">
          {idea.title}
        </h1>
        <div className="flex items-center gap-2">
          <Badge className={STATUS_COLORS[idea.status as IdeaStatus]}>
            {STATUS_LABELS[idea.status as IdeaStatus]}
          </Badge>
          <Badge className={PRIORITY_COLORS[idea.priority as Priority]}>
            {PRIORITY_LABELS[idea.priority as Priority]}
          </Badge>
          <PinIdeaButton id={id} pinned={idea.pinned} size="sm" />
          <Button
            variant="outline"
            size="sm"
            render={<a href={`/ideas/${id}/export`} />}
            nativeButton={false}
          >
            Izvezi
          </Button>
          <Button
            variant="outline"
            size="sm"
            render={<Link href={`/ideas/${id}/edit`} />}
            nativeButton={false}
          >
            Izmeni
          </Button>
        </div>
      </div>

      {error && (
        <p className="mt-4 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      {idea.description?.trim() && (
        <p className="mt-2 text-sm text-muted-foreground">{idea.description}</p>
      )}

      {tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-muted-foreground">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4">
        <Section title="Prednosti" content={idea.pros} />
        <Section title="Mane" content={idea.cons} />
        <Section title="Izvodljivost" content={idea.feasibility_notes} />
        <Section title="Preduzeti koraci" content={idea.steps_taken} />

        <Card className="rounded-xl ring-1 ring-foreground/10">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-foreground">
              Prilozi
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {attachments.length > 0 ? (
              <ul className="flex flex-col gap-2">
                {attachments.map((attachment) => (
                  <li
                    key={attachment.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 text-sm"
                  >
                    {attachment.url ? (
                      <a
                        href={attachment.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-w-0 truncate text-primary hover:underline"
                      >
                        {attachment.file_name}
                      </a>
                    ) : (
                      <span className="min-w-0 truncate text-muted-foreground">
                        {attachment.file_name}
                      </span>
                    )}
                    <DeleteAttachmentButton
                      ideaId={id}
                      attachmentId={attachment.id}
                      filePath={attachment.file_path}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground/60">Nema priloženih fajlova.</p>
            )}

            <form
              action={uploadAttachmentWithId}
              className="flex flex-wrap items-center gap-3"
            >
              <input
                type="file"
                name="file"
                required
                className="max-w-full text-sm text-muted-foreground file:mr-3 file:rounded-md file:border file:border-border file:bg-card file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-foreground hover:file:bg-muted"
              />
              <SubmitButton
                variant="outline"
                size="sm"
                pendingText="Otpremam..."
              >
                Otpremi
              </SubmitButton>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
