"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

type FilterControlsProps = {
  leagues: string[];
  dates: string[];
  view: "upcoming" | "results";
  selectedLeague?: string;
  selectedDate?: string;
};

function formatDateOption(dateText: string): string {
  const date = new Date(`${dateText}T12:00:00`);
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(date);
}

export function FilterControls({
  leagues,
  dates,
  view,
  selectedLeague,
  selectedDate,
}: FilterControlsProps) {
  const router = useRouter();

  function viewHref(nextView: "upcoming" | "results"): string {
    const params = new URLSearchParams();
    if (selectedLeague) params.set("league", selectedLeague);
    if (nextView === "upcoming" && selectedDate) {
      params.set("date", selectedDate);
    }
    if (nextView === "results") params.set("view", "results");

    const query = params.toString();
    return query ? `/?${query}` : "/";
  }

  const resetHref = view === "results" ? "/?view=results" : "/";

  function updateFilter(name: "league" | "date", value: string) {
    const params = new URLSearchParams(window.location.search);

    if (value) {
      params.set(name, value);
    } else {
      params.delete(name);
    }

    const query = params.toString();
    router.push(query ? `/?${query}` : "/");
  }

  return (
    <div className="mb-6 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <nav
        aria-label="Match view"
        className="mb-4 grid grid-cols-2 rounded-xl bg-zinc-100 p-1 dark:bg-zinc-900"
      >
        <Link
          href={viewHref("upcoming")}
          aria-current={view === "upcoming" ? "page" : undefined}
          className={`rounded-lg px-3 py-2 text-center text-sm font-semibold transition-colors ${
            view === "upcoming"
              ? "bg-white text-emerald-700 shadow-sm dark:bg-zinc-800 dark:text-emerald-300"
              : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          }`}
        >
          Upcoming
        </Link>
        <Link
          href={viewHref("results")}
          aria-current={view === "results" ? "page" : undefined}
          className={`rounded-lg px-3 py-2 text-center text-sm font-semibold transition-colors ${
            view === "results"
              ? "bg-white text-emerald-700 shadow-sm dark:bg-zinc-800 dark:text-emerald-300"
              : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          }`}
        >
          Results
        </Link>
      </nav>

      <div
        className={`grid grid-cols-1 gap-3 ${
          view === "upcoming"
            ? "sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] lg:items-end"
            : "sm:grid-cols-[1fr_auto] sm:items-end"
        }`}
      >
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-zinc-600 dark:text-zinc-400">
            League
          </span>
          <select
            name="league"
            value={selectedLeague ?? ""}
            onChange={(event) => updateFilter("league", event.target.value)}
            className="h-11 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-900"
          >
            <option value="">All leagues</option>
            {leagues.map((league) => (
              <option key={league} value={league}>
                {league}
              </option>
            ))}
          </select>
        </label>

        {view === "upcoming" ? (
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-zinc-600 dark:text-zinc-400">
              Date
            </span>
            <select
              name="date"
              value={selectedDate ?? ""}
              onChange={(event) => updateFilter("date", event.target.value)}
              className="h-11 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-900"
            >
              <option value="">All upcoming</option>
              {dates.map((date) => (
                <option key={date} value={date}>
                  {formatDateOption(date)}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <p className="self-center text-sm text-zinc-500">
            Finished matches from the last 7 days
          </p>
        )}

        <Link
          href={resetHref}
          className="flex h-11 items-center justify-center rounded-xl border border-zinc-300 px-4 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
        >
          Reset
        </Link>
      </div>
    </div>
  );
}
