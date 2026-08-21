"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SORT_OPTIONS, SORT_LABELS, type SortOption } from "@/lib/constants";

export function SortSelect({ value }: { value: SortOption }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <Select
      value={value}
      onValueChange={(next) => {
        if (!next) return;
        const params = new URLSearchParams(searchParams.toString());
        if (next === "created_desc") {
          params.delete("sort");
        } else {
          params.set("sort", next);
        }
        const query = params.toString();
        router.push(query ? `/dashboard?${query}` : "/dashboard");
      }}
    >
      <SelectTrigger size="sm" className="sm:w-56">
        <SelectValue>{SORT_LABELS[value]}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {SORT_OPTIONS.map((option) => (
          <SelectItem key={option} value={option}>
            {SORT_LABELS[option]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
