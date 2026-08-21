"use client";

import { useTransition } from "react";
import { deleteAttachment } from "@/lib/actions/attachments";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export function DeleteAttachmentButton({
  ideaId,
  attachmentId,
  filePath,
}: {
  ideaId: string;
  attachmentId: string;
  filePath: string;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={<Button type="button" variant="ghost" size="sm" />}
      >
        Obriši
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Da li si siguran?</AlertDialogTitle>
          <AlertDialogDescription>
            Ova akcija trajno briše priloženi fajl i ne može se poništiti.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Otkaži</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={isPending}
            onClick={() =>
              startTransition(() =>
                deleteAttachment(ideaId, attachmentId, filePath)
              )
            }
          >
            {isPending ? "Brišem..." : "Obriši"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
