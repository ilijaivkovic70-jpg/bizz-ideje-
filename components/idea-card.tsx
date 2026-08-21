import Link from "next/link";
import { Calendar } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusQuickSelect } from "@/components/status-quick-select";
import { IdeaCardMenu } from "@/components/idea-card-menu";
import type { IdeaStatus } from "@/lib/constants";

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

  return (
    <Card
      className="group/card animate-rise-in relative h-full rounded-xl ring-1 ring-foreground/10 transition-all duration-(--duration-base) hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"
      style={style}
    >
      <Link
        href={`/ideas/${idea.id}`}
        className="absolute inset-0 rounded-xl focus-visible:ring-3 focus-visible:ring-ring/50"
        aria-label={idea.title}
      />
      <CardHeader className="relative">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="min-w-0 truncate text-base font-semibold text-foreground">
            {idea.title}
          </CardTitle>
          <div className="relative z-10 flex items-center gap-1">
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

        <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground/80">
          <Calendar className="size-3" />
          {date}
        </div>
      </CardHeader>
    </Card>
  );
}
