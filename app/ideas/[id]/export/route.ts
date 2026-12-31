import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { tagNameFromRelation } from "@/lib/tags";
import { STATUS_LABELS, type IdeaStatus } from "@/lib/constants";

function section(title: string, content: string | null) {
  return `${title}\n${"-".repeat(title.length)}\n${content?.trim() || "Nije popunjeno."}\n`;
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: idea } = await supabase
    .from("ideas")
    .select(
      "id, title, description, status, pros, cons, feasibility_notes, steps_taken"
    )
    .eq("id", id)
    .single();

  if (!idea) {
    return NextResponse.json({ error: "Ideja nije pronađena." }, { status: 404 });
  }

  const { data: ideaTags } = await supabase
    .from("idea_tags")
    .select("tags(name)")
    .eq("idea_id", id);

  const tags = (ideaTags ?? [])
    .map((row) => tagNameFromRelation(row.tags))
    .filter((name): name is string => Boolean(name));

  const lines = [
    idea.title,
    "=".repeat(idea.title.length),
    "",
    `Status: ${STATUS_LABELS[idea.status as IdeaStatus]}`,
    tags.length > 0 ? `Tagovi: ${tags.join(", ")}` : "",
    "",
    idea.description?.trim() ? `${idea.description}\n` : "",
    section("Prednosti", idea.pros),
    section("Mane", idea.cons),
    section("Izvodljivost", idea.feasibility_notes),
    section("Preduzeti koraci", idea.steps_taken),
  ].filter((line) => line !== "");

  const text = lines.join("\n");
  const fileName = `${idea.title.replace(/[^\p{L}\p{N}]+/gu, "-").toLowerCase()}.txt`;

  return new NextResponse(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${fileName}"`,
    },
  });
}
