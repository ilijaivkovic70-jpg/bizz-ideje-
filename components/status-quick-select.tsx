"use client";

import { useState, useTransition } from "react";
import { updateIdeaStatus } from "@/lib/actions/ideas";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  IDEA_STATUSES,
  STATUS_LABELS,
  STATUS_COLORS,
  type IdeaStatus,
} from "@/lib/constants";

export function StatusQuickSelect({
  id,
  status,
}: {
  id: string;
  status: IdeaStatus;
}) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="flex flex-col items-end gap-1">
      <Select
        value={status}
        onValueChange={(value) => {
          setError(null);
          startTransition(async () => {
            try {
              await updateIdeaStatus(id, value as IdeaStatus);
            } catch {
              setError("Izmena nije uspela. Proveri konekciju.");
            }
          });
        }}
        disabled={isPending}
      >
        <SelectTrigger
          size="sm"
          className={STATUS_COLORS[status]}
          onClick={(e) => e.stopPropagation()}
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {IDEA_STATUSES.map((s) => (
            <SelectItem key={s} value={s}>
              {STATUS_LABELS[s]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
