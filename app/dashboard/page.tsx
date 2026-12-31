import Link from "next/link";
import { Plus, Search, X, Lightbulb, Hourglass, Rocket, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { tagNameFromRelation } from "@/lib/tags";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SortSelect } from "@/components/sort-select";
import { StatCard } from "@/components/stat-card";
import { IdeaCard } from "@/components/idea-card";
import { EmptyState } from "@/components/empty-state";
import { greetingName, motivationalLineOfTheDay } from "@/lib/motivation";
import {
  IDEA_STATUSES,
  STATUS_LABELS,
  SORT_OPTIONS,
  SORT_DEFAULT,
  PRIORITY_RANK,
  type IdeaStatus,
  type Priority,
  type SortOption,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; tag?: string; sort?: string }>;
}) {
  const { q, status, tag, sort } = await searchParams;
  const activeStatus = IDEA_STATUSES.includes(status as IdeaStatus)
    ? (status as IdeaStatus)
    : undefined;
  const activeTag = tag?.trim() || undefined;
  const activeSort = SORT_OPTIONS.includes(sort as SortOption)
    ? (sort as SortOption)
    : SORT_DEFAULT;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: allTags } = await supabase
    .from("tags")
    .select("id, name")
    .order("name");

  const { data: allStatuses } = await supabase.from("ideas").select("status");

  let query = supabase
    .from("ideas")
    .select("id, title, description, status, priority, pinned, created_at, updated_at");

  switch (activeSort) {
    case "created_asc":
      query = query.order("created_at", { ascending: true });
      break;
    case "updated_desc":
      query = query.order("updated_at", { ascending: false });
      break;
    case "title_asc":
      query = query.order("title", { ascending: true });
      break;
    case "title_desc":
      query = query.order("title", { ascending: false });
      break;
    case "priority_desc":
      query = query.order("created_at", { ascending: false });
      break;
    default:
      query = query.order("created_at", { ascending: false });
  }

  if (q?.trim()) {
    query = query.ilike("title", `%${q.trim()}%`);
  }
  if (activeStatus) {
    query = query.eq("status", activeStatus);
  }
  if (activeTag) {
    const matchingTag = allTags?.find((t) => t.name === activeTag);
    const { data: taggedRows } = matchingTag
      ? await supabase
          .from("idea_tags")
          .select("idea_id")
          .eq("tag_id", matchingTag.id)
      : { data: [] };
    const ideaIds = (taggedRows ?? []).map((row) => row.idea_id);
    query = query.in("id", ideaIds.length > 0 ? ideaIds : ["00000000-0000-0000-0000-000000000000"]);
  }

  const { data: rawIdeas } = await query;

  let ideas = rawIdeas ?? null;
  if (ideas) {
    if (activeSort === "priority_desc") {
      ideas = [...ideas].sort(
        (a, b) => PRIORITY_RANK[a.priority as Priority] - PRIORITY_RANK[b.priority as Priority]
      );
    }
    ideas = [...ideas].sort((a, b) => Number(b.pinned) - Number(a.pinned));
  }

  const { data: tagRows } = ideas && ideas.length > 0
    ? await supabase
        .from("idea_tags")
        .select("idea_id, tags(name)")
        .in(
          "idea_id",
          ideas.map((idea) => idea.id)
        )
    : { data: [] };

  const tagsByIdea = new Map<string, string[]>();
  for (const row of tagRows ?? []) {
    const name = tagNameFromRelation(row.tags);
    if (!name) continue;
    const existing = tagsByIdea.get(row.idea_id) ?? [];
    existing.push(name);
    tagsByIdea.set(row.idea_id, existing);
  }

  const statusCounts = IDEA_STATUSES.reduce(
    (acc, s) => {
      acc[s] = 0;
      return acc;
    },
    {} as Record<IdeaStatus, number>
  );
  for (const row of allStatuses ?? []) {
    const s = row.status as IdeaStatus;
    if (s in statusCounts) statusCounts[s] += 1;
  }
  const total = allStatuses?.length ?? 0;
  const inProgress = statusCounts.u_razradi + statusCounts.u_radu;

  const filters: { label: string; value?: IdeaStatus; count: number }[] = [
    { label: "Sve", count: total },
    ...IDEA_STATUSES.map((s) => ({ label: STATUS_LABELS[s], value: s, count: statusCounts[s] })),
  ];

  function buildHref(overrides: { q?: string; status?: string; tag?: string; sort?: string }) {
    const params = new URLSearchParams();
    const next = {
      q: q?.trim() || undefined,
      status: activeStatus,
      tag: activeTag,
      sort: activeSort !== SORT_DEFAULT ? activeSort : undefined,
      ...overrides,
    };
    if (next.q) params.set("q", next.q);
    if (next.status) params.set("status", next.status);
    if (next.tag) params.set("tag", next.tag);
    if (next.sort) params.set("sort", next.sort);
    const qs = params.toString();
    return qs ? `/dashboard?${qs}` : "/dashboard";
  }

  const name = greetingName(user?.email);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="animate-rise-in flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Dobro došao{name ? `, ${name}` : ""} 👋
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Koju ideju danas razvijamo?
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground/70">
            {motivationalLineOfTheDay()}
          </p>
        </div>
        <Button
          render={<Link href="/ideas/new" />}
          nativeButton={false}
          className="shadow-[var(--shadow-glow)]"
        >
          <Plus className="size-4" />
          Nova ideja
        </Button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard
          label="Ukupno ideja"
          value={total}
          icon={Lightbulb}
          style={{ animationDelay: "40ms" }}
        />
        <StatCard
          label="Nove"
          value={statusCounts.nova}
          icon={Rocket}
          accentClassName="bg-slate-500/10 text-slate-500"
          style={{ animationDelay: "80ms" }}
        />
        <StatCard
          label="U razvoju"
          value={inProgress}
          icon={Hourglass}
          accentClassName="bg-amber-500/10 text-amber-500"
          style={{ animationDelay: "120ms" }}
        />
        <StatCard
          label="Završene"
          value={statusCounts.gotovo}
          icon={CheckCircle2}
          accentClassName="bg-emerald-500/10 text-emerald-500"
          style={{ animationDelay: "160ms" }}
        />
      </div>

      <div className="animate-rise-in mt-8 flex flex-col gap-3 rounded-xl bg-card p-3 ring-1 ring-foreground/10 sm:flex-row sm:items-center">
        <form action="/dashboard" className="flex flex-1 items-center gap-2">
          {activeStatus && <input type="hidden" name="status" value={activeStatus} />}
          {activeTag && <input type="hidden" name="tag" value={activeTag} />}
          {activeSort !== SORT_DEFAULT && (
            <input type="hidden" name="sort" value={activeSort} />
          )}
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              name="q"
              placeholder="Pretraži po naslovu..."
              defaultValue={q ?? ""}
              className="pl-8"
            />
            {q?.trim() && (
              <Link
                href={buildHref({ q: undefined })}
                aria-label="Obriši pretragu"
                className="absolute right-2 top-1/2 flex size-4 -translate-y-1/2 items-center justify-center text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </Link>
            )}
          </div>
          <Button type="submit" variant="outline" size="sm">
            Pretraži
          </Button>
        </form>
        <SortSelect value={activeSort} />
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {filters.map((filter) => {
          const isActive = filter.value === activeStatus;
          return (
            <Link
              key={filter.label}
              href={buildHref({ status: filter.value })}
              className={cn(
                "flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-foreground/20 hover:text-foreground"
              )}
            >
              {filter.label}
              <span
                className={cn(
                  "rounded-full px-1.5 text-[0.65rem] tabular-nums",
                  isActive ? "bg-white/20" : "bg-muted"
                )}
              >
                {filter.count}
              </span>
            </Link>
          );
        })}
      </div>

      {allTags && allTags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {allTags.map((t) => {
            const isActive = t.name === activeTag;
            return (
              <Link
                key={t.id}
                href={buildHref({ tag: isActive ? undefined : t.name })}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  isActive
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/20 hover:text-foreground"
                )}
              >
                #{t.name}
              </Link>
            );
          })}
        </div>
      )}

      {ideas && ideas.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ideas.map((idea, i) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
              tags={tagsByIdea.get(idea.id) ?? []}
              style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title={
            q?.trim() || activeStatus || activeTag
              ? "Nema ideja koje odgovaraju pretrazi ili filteru"
              : "Još nemaš nijednu ideju"
          }
          description={
            q?.trim() || activeStatus || activeTag
              ? "Probaj da promeniš pretragu ili ukloniš filtere."
              : "Dodaj prvu ideju i počni da je razrađuješ — status, prednosti, mane i sledeći koraci na jednom mestu."
          }
          ctaHref={q?.trim() || activeStatus || activeTag ? undefined : "/ideas/new"}
          ctaLabel={q?.trim() || activeStatus || activeTag ? undefined : "Dodaj prvu ideju"}
        />
      )}
    </div>
  );
}
