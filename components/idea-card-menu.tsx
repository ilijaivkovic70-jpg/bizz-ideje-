"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MoreVertical, Pencil } from "lucide-react";
import { DeleteIdeaButton } from "@/components/delete-idea-button";

export function IdeaCardMenu({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        aria-label="Dodatne opcije"
        aria-expanded={open}
        className="flex size-7 items-center justify-center rounded-md text-muted-foreground opacity-0 transition-opacity outline-none hover:bg-muted hover:text-foreground focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 group-hover/card:opacity-100 data-open:opacity-100"
        data-open={open || undefined}
      >
        <MoreVertical className="size-4" />
      </button>

      {open && (
        <div
          role="menu"
          onClick={(e) => e.stopPropagation()}
          className="glass-panel animate-rise-in absolute right-0 z-20 mt-1 w-36 rounded-lg p-1 shadow-lg"
          style={{ animationDuration: "var(--duration-fast)" }}
        >
          <Link
            href={`/ideas/${id}/edit`}
            className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm text-foreground transition-colors hover:bg-muted"
            onClick={() => setOpen(false)}
          >
            <Pencil className="size-3.5" />
            Izmeni
          </Link>
          <DeleteIdeaButton
            id={id}
            variant="ghost"
            size="sm"
            label="Obriši"
            className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive"
          />
        </div>
      )}
    </div>
  );
}
