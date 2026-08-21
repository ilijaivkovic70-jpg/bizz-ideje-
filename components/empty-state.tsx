import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({
  title,
  description,
  ctaHref,
  ctaLabel,
}: {
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <div className="animate-rise-in mt-8 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
      <div className="relative flex size-16 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
        <Sparkles className="size-7" />
        <span className="absolute -right-1 -top-1 size-3 rounded-full bg-primary" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      </div>
      {ctaHref && ctaLabel && (
        <Button render={<Link href={ctaHref} />} nativeButton={false}>
          {ctaLabel}
        </Button>
      )}
    </div>
  );
}
