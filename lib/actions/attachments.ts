"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

const BUCKET = "idea-attachments";

export async function uploadAttachment(ideaId: string, formData: FormData) {
  const file = formData.get("file") as File | null;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  if (!file || file.size === 0) {
    redirect(`/ideas/${ideaId}?error=${encodeURIComponent("Izaberi fajl")}`);
  }

  const filePath = `${user.id}/${ideaId}/${Date.now()}-${file.name}`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(filePath, file);

  if (uploadError) {
    redirect(
      `/ideas/${ideaId}?error=${encodeURIComponent(uploadError.message)}`
    );
  }

  const { error: insertError } = await supabase.from("attachments").insert({
    idea_id: ideaId,
    user_id: user.id,
    file_path: filePath,
    file_name: file.name,
  });

  if (insertError) {
    await supabase.storage.from(BUCKET).remove([filePath]);
    redirect(
      `/ideas/${ideaId}?error=${encodeURIComponent(insertError.message)}`
    );
  }

  revalidatePath(`/ideas/${ideaId}`);
}

export async function deleteAttachment(
  ideaId: string,
  attachmentId: string,
  filePath: string
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { error: storageError } = await supabase.storage
    .from(BUCKET)
    .remove([filePath]);
  const { error: deleteError } = await supabase
    .from("attachments")
    .delete()
    .eq("id", attachmentId);

  if (storageError || deleteError) {
    redirect(
      `/ideas/${ideaId}?error=${encodeURIComponent(
        (storageError ?? deleteError)!.message
      )}`
    );
  }

  revalidatePath(`/ideas/${ideaId}`);
}
