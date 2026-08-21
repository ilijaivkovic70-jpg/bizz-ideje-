"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PRIORITIES, PRIORITY_LABELS, PRIORITY_DEFAULT, type Priority } from "@/lib/constants";

export function IdeaPriorityField({
  defaultValue = PRIORITY_DEFAULT,
}: {
  defaultValue?: Priority;
}) {
  return (
    <Select name="priority" defaultValue={defaultValue}>
      <SelectTrigger id="priority" className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {PRIORITIES.map((priority) => (
          <SelectItem key={priority} value={priority}>
            {PRIORITY_LABELS[priority]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
