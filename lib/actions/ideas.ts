"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  IDEA_STATUSES,
  PRIORITIES,
  PRIORITY_DEFAULT,
  type IdeaStatus,
  type Priority,
} from "@/lib/constants";

function parseStatus(value: FormDataEntryValue | null): IdeaStatus {
  return IDEA_STATUSES.includes(value as IdeaStatus)
    ? (value as IdeaStatus)
    : "nova";
}

function parsePriority(value: FormDataEntryValue | null): Priority {
  return PRIORITIES.includes(value as Priority)
    ? (value as Priority)
    : PRIORITY_DEFAULT;
}

function parseTagNames(value: FormDataEntryValue | null): string[] {
  const raw = (value as string) ?? "";
  const names = raw
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);
  return Array.from(new Set(names));
}

async function syncIdeaTags(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
  ideaId: string,
  tagNames: string[]
) {
  await supabase.from("idea_tags").delete().eq("idea_id", ideaId);

  if (tagNames.length === 0) {
    return;
  }

  const { data: tags } = await supabase
    .from("tags")
    .upsert(
      tagNames.map((name) => ({ user_id: userId, name })),
      { onConflict: "user_id,name" }
    )
    .select("id");

  if (!tags || tags.length === 0) {
    return;
  }

  await supabase.from("idea_tags").insert(
    tags.map((tag) => ({
      idea_id: ideaId,
      tag_id: tag.id,
      user_id: userId,
    }))
  );
}

export async function createIdea(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const pros = formData.get("pros") as string;
  const cons = formData.get("cons") as string;
  const feasibilityNotes = formData.get("feasibility_notes") as string;
  const stepsTaken = formData.get("steps_taken") as string;
  const status = parseStatus(formData.get("status"));
  const priority = parsePriority(formData.get("priority"));
  const tagNames = parseTagNames(formData.get("tags"));

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  if (!title?.trim()) {
    redirect(`/ideas/new?error=${encodeURIComponent("Naslov je obavezan")}`);
  }

  const { data: idea, error } = await supabase
    .from("ideas")
    .insert({
      user_id: user.id,
      title,
      description,
      pros,
      cons,
      feasibility_notes: feasibilityNotes,
      steps_taken: stepsTaken,
      status,
      priority,
    })
    .select("id")
    .single();

  if (error) {
    redirect(`/ideas/new?error=${encodeURIComponent(error.message)}`);
  }

  if (idea) {
    await syncIdeaTags(supabase, user.id, idea.id, tagNames);
  }

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function updateIdea(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const pros = formData.get("pros") as string;
  const cons = formData.get("cons") as string;
  const feasibilityNotes = formData.get("feasibility_notes") as string;
  const stepsTaken = formData.get("steps_taken") as string;
  const status = parseStatus(formData.get("status"));
  const priority = parsePriority(formData.get("priority"));
  const tagNames = parseTagNames(formData.get("tags"));

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  if (!title?.trim()) {
    redirect(
      `/ideas/${id}/edit?error=${encodeURIComponent("Naslov je obavezan")}`
    );
  }

  const { error } = await supabase
    .from("ideas")
    .update({
      title,
      description,
      pros,
      cons,
      feasibility_notes: feasibilityNotes,
      steps_taken: stepsTaken,
      status,
      priority,
    })
    .eq("id", id);

  if (error) {
    redirect(`/ideas/${id}/edit?error=${encodeURIComponent(error.message)}`);
  }

  await syncIdeaTags(supabase, user.id, id, tagNames);

  revalidatePath("/dashboard");
  revalidatePath(`/ideas/${id}`);
  redirect(`/ideas/${id}`);
}

export async function updateIdeaStatus(id: string, status: IdeaStatus) {
  if (!IDEA_STATUSES.includes(status)) {
    return;
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { error } = await supabase
    .from("ideas")
    .update({ status })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  revalidatePath(`/ideas/${id}`);
}

export async function toggleIdeaPinned(id: string, pinned: boolean) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { error } = await supabase
    .from("ideas")
    .update({ pinned })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  revalidatePath(`/ideas/${id}`);
}

export async function deleteIdea(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { error } = await supabase.from("ideas").delete().eq("id", id);

  if (error) {
    redirect(`/ideas/${id}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/dashboard");
  redirect("/dashboard");
}
