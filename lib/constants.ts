export const IDEA_STATUSES = [
  "nova",
  "u_razradi",
  "u_radu",
  "odustao",
  "gotovo",
] as const;

export type IdeaStatus = (typeof IDEA_STATUSES)[number];

export const STATUS_LABELS: Record<IdeaStatus, string> = {
  nova: "Nova",
  u_razradi: "U razradi",
  u_radu: "U radu",
  odustao: "Odustao",
  gotovo: "Gotovo",
};

export const STATUS_COLORS: Record<IdeaStatus, string> = {
  nova: "bg-slate-100 text-slate-600 border-slate-200",
  u_razradi: "bg-yellow-100 text-yellow-700 border-yellow-200",
  u_radu: "bg-blue-100 text-blue-700 border-blue-200",
  odustao: "bg-red-100 text-red-700 border-red-200",
  gotovo: "bg-green-100 text-green-700 border-green-200",
};

export const SORT_OPTIONS = [
  "created_desc",
  "created_asc",
  "updated_desc",
  "title_asc",
  "title_desc",
  "priority_desc",
] as const;

export type SortOption = (typeof SORT_OPTIONS)[number];

export const SORT_LABELS: Record<SortOption, string> = {
  created_desc: "Datum kreiranja (najnovije)",
  created_asc: "Datum kreiranja (najstarije)",
  updated_desc: "Poslednja izmena",
  title_asc: "Naziv (A-Š)",
  title_desc: "Naziv (Š-A)",
  priority_desc: "Prioritet (visok prvo)",
};

export const SORT_DEFAULT: SortOption = "created_desc";

export const PRIORITIES = ["visok", "srednji", "nizak"] as const;

export type Priority = (typeof PRIORITIES)[number];

export const PRIORITY_LABELS: Record<Priority, string> = {
  visok: "Visok",
  srednji: "Srednji",
  nizak: "Nizak",
};

export const PRIORITY_COLORS: Record<Priority, string> = {
  visok: "bg-red-100 text-red-700 border-red-200",
  srednji: "bg-amber-100 text-amber-700 border-amber-200",
  nizak: "bg-slate-100 text-slate-600 border-slate-200",
};

/** Lower number = higher priority, for sorting. */
export const PRIORITY_RANK: Record<Priority, number> = {
  visok: 0,
  srednji: 1,
  nizak: 2,
};

export const PRIORITY_DEFAULT: Priority = "srednji";
