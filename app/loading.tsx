export default function Loading() {
  return (
    <main
      aria-label="Loading matches"
      className="mx-auto min-h-screen w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10"
    >
      <div className="mb-8 h-10 w-56 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
      <div className="mb-6 h-36 animate-pulse rounded-2xl bg-zinc-100 dark:bg-zinc-900" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-96 animate-pulse rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900"
          />
        ))}
      </div>
    </main>
  );
}
