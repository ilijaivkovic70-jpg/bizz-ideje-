const MOTIVATIONAL_LINES = [
  "Svaka velika ideja je nekad bila samo redak teksta.",
  "Danas je dobar dan da razradiš jednu pretpostavku.",
  "Male ideje, dosledno razvijane, postaju veliki projekti.",
  "Zapiši je pre nego što je zaboraviš — kasnije je uredi.",
  "Šta bi, kad bi imao samo jedan sat na ovome danas?",
  "Najbolji trenutak za sledeći korak je upravo sada.",
];

export function motivationalLineOfTheDay(date: Date = new Date()): string {
  const dayNumber = Math.floor(date.getTime() / 86_400_000);
  return MOTIVATIONAL_LINES[dayNumber % MOTIVATIONAL_LINES.length];
}

export function greetingName(email?: string | null): string {
  if (!email) return "";
  const local = email.split("@")[0];
  const cleaned = local.replace(/[._-]+/g, " ").trim();
  if (!cleaned) return "";
  return cleaned
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
