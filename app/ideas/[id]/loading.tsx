export default function IdeaDetailLoading() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="h-4 w-24 animate-pulse rounded-md bg-muted" />
      <div className="mt-4 h-8 w-2/3 animate-pulse rounded-md bg-muted" />

      <div className="mt-8 flex flex-col gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
    </div>
  );
}
