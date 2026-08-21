"use client";

import { useTransition } from "react";
import { Pin } from "lucide-react";
import { toggleIdeaPinned } from "@/lib/actions/ideas";
import { cn } from "@/lib/utils";

export function PinIdeaButton({
  id,
  pinned,
  size = "default",
}: {
  id: string;
  pinned: boolean;
  size?: "default" | "sm";
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        startTransition(() => toggleIdeaPinned(id, !pinned));
      }}
      aria-pressed={pinned}
      aria-label={pinned ? "Otkači ideju" : "Zakači ideju"}
      title={pinned ? "Otkači ideju" : "Zakači ideju"}
      className={cn(
        "flex items-center justify-center rounded-md outline-none transition-colors disabled:opacity-50",
        size === "sm" ? "size-7" : "size-8",
        pinned
          ? "text-primary hover:bg-accent"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
        "focus-visible:ring-3 focus-visible:ring-ring/50"
      )}
    >
      <Pin className={cn("size-4", pinned && "fill-current")} />
    </button>
  );
}
