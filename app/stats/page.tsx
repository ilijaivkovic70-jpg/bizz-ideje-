import { createClient } from "@/lib/supabase/server";
import { IDEA_STATUSES, STATUS_LABELS, type IdeaStatus } from "@/lib/constants";
import { StatusPieChart } from "@/components/status-pie-chart";

const STATUS_HEX: Record<IdeaStatus, string> = {
  nova: "#94A3B8",
  u_razradi: "#EAB308",
  u_radu: "#3B82F6",
  odustao: "#EF4444",
  gotovo: "#22C55E",
};

export default async function StatsPage() {
  const supabase = await createClient();
  const { data: ideas } = await supabase.from("ideas").select("status");

  const counts = IDEA_STATUSES.reduce(
    (acc, status) => {
      acc[status] = 0;
      return acc;
    },
    {} as Record<IdeaStatus, number>
  );

  for (const idea of ideas ?? []) {
    const status = idea.status as IdeaStatus;
    if (status in counts) {
      counts[status] += 1;
    }
  }

  const total = ideas?.length ?? 0;

  const chartData = IDEA_STATUSES.map((status) => ({
    status,
    label: STATUS_LABELS[status],
    value: counts[status],
    color: STATUS_HEX[status],
  }));

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="animate-rise-in">
        <h1 className="text-2xl font-semibold text-foreground">Statistika</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Raspodela svih ideja ({total}) po statusu.
        </p>
      </div>

      {total > 0 ? (
        <div className="animate-rise-in mt-8 rounded-xl bg-card p-6 ring-1 ring-foreground/10" style={{ animationDelay: "60ms" }}>
          <StatusPieChart data={chartData} />
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center gap-2 text-center">
          <p className="text-sm text-muted-foreground">
            Još nemaš nijednu ideju — nema šta da se prikaže.
          </p>
        </div>
      )}
    </div>
  );
}
