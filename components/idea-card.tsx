import Link from "next/link";
import { Calendar, Flag } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusQuickSelect } from "@/components/status-quick-select";
import { IdeaCardMenu } from "@/components/idea-card-menu";
import { PinIdeaButton } from "@/components/pin-idea-button";
import { PRIORITY_LABELS, type IdeaStatus, type Priority } from "@/lib/constants";
import { cn } from "@/lib/utils";

const PRIORITY_FLAG_COLOR: Record<Priority, string> = {
  visok: "text-red-500",
  srednji: "text-amber-500",
  nizak: "text-muted-foreground/60",
};

export function IdeaCard({
  idea,
  tags,
  style,
}: {
  idea: {
    id: string;
    title: string;
    description: string | null;
    status: string;
    priority: string;
    pinned: boolean;
    updated_at: string;
  };
  tags: string[];
  style?: React.CSSProperties;
}) {
  const date = new Date(idea.updated_at).toLocaleDateString("sr-Latn-RS", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const priority = idea.priority as Priority;

  return (
    <Card
      className={cn(
        "group/card animate-rise-in relative h-full rounded-xl ring-1 transition-all duration-(--duration-base) hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]",
        idea.pinned ? "ring-primary/40 bg-accent/30" : "ring-foreground/10"
      )}
      style={style}
    >
      <Link
        href={`/ideas/${idea.id}`}
        className="absolute inset-0 rounded-xl focus-visible:ring-3 focus-visible:ring-ring/50"
        aria-label={idea.title}
      />
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="min-w-0 truncate text-base font-semibold text-foreground">
            {idea.title}
          </CardTitle>
          <div className="relative z-10 flex items-center gap-1">
            <PinIdeaButton id={idea.id} pinned={idea.pinned} size="sm" />
            <StatusQuickSelect id={idea.id} status={idea.status as IdeaStatus} />
            <IdeaCardMenu id={idea.id} />
          </div>
        </div>

        {idea.description ? (
          <CardDescription className="line-clamp-2 text-sm text-muted-foreground">
            {idea.description}
          </CardDescription>
        ) : (
          <CardDescription className="text-sm italic text-muted-foreground/70">
            Bez opisa.
          </CardDescription>
        )}

        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          {tags.map((name) => (
            <Badge key={name} variant="outline" className="text-muted-foreground">
              #{name}
            </Badge>
          ))}
        </div>

        <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground/80">
          <span className="flex items-center gap-1.5">
            <Calendar className="size-3" />
            {date}
          </span>
          <span
            className={cn("flex items-center gap-1", PRIORITY_FLAG_COLOR[priority])}
            title={`Prioritet: ${PRIORITY_LABELS[priority]}`}
          >
            <Flag className="size-3 fill-current" />
            {PRIORITY_LABELS[priority]}
          </span>
        </div>
      </CardHeader>
    </Card>
  );
}
