import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  icon: Icon,
  accentClassName,
  style,
}: {
  label: string;
  value: number;
  icon: LucideIcon;
  accentClassName?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="animate-rise-in rounded-xl bg-card p-4 ring-1 ring-foreground/10 transition-shadow hover:shadow-[var(--shadow-md)]"
      style={style}
    >
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "flex size-9 items-center justify-center rounded-lg",
            accentClassName ?? "bg-accent text-accent-foreground"
          )}
        >
          <Icon className="size-4.5" />
        </span>
        <span className="text-2xl font-semibold tabular-nums text-foreground">
          {value}
        </span>
      </div>
      <p className="mt-2.5 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
