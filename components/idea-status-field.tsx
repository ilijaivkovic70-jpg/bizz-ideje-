"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IDEA_STATUSES, STATUS_LABELS, type IdeaStatus } from "@/lib/constants";

export function IdeaStatusField({
  defaultValue = "nova",
}: {
  defaultValue?: IdeaStatus;
}) {
  return (
    <Select name="status" defaultValue={defaultValue}>
      <SelectTrigger id="status" className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {IDEA_STATUSES.map((status) => (
          <SelectItem key={status} value={status}>
            {STATUS_LABELS[status]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
