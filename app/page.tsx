import { Suspense } from "react";
import { connection } from "next/server";
import { MatchCard } from "@/app/components/match-card";
import { FilterControls } from "@/app/components/filter-controls";
import { getLeagues, getMatchDates, getMatches } from "@/lib/queries";
import type { Match } from "@/lib/types";

function formatDate(dateText: string): string {
  const date = new Date(`${dateText}T12:00:00`);

  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

function groupMatchesByLeague(matches: Match[]) {
  const groups = Map.groupBy(matches, (match) => match.league);
  return groups;
}

type HomeSearchParams = {
  league?: string | string[];
  date?: string | string[];
  view?: string | string[];
};

function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

async function Predictions({
  searchParams,
}: {
  searchParams: Promise<HomeSearchParams>;
}) {
  await connection();
  const params = await searchParams;
  const requestedLeague = firstParam(params.league);
  const requestedDate = firstParam(params.date);
  const view = firstParam(params.view) === "results" ? "results" : "upcoming";
  const [leagues, matchDates] = await Promise.all([
    getLeagues(),
    getMatchDates(),
  ]);
  const selectedLeague = leagues.includes(requestedLeague ?? "")
    ? requestedLeague
    : undefined;
  const selectedDate =
    view === "upcoming" && matchDates.includes(requestedDate ?? "")
      ? requestedDate
      : undefined;
  const todayDate = new Date();
  todayDate.setUTCHours(0, 0, 0, 0);
  const today = todayDate.toISOString().slice(0, 10);
  const sevenDaysAgoDate = new Date(todayDate);
  sevenDaysAgoDate.setUTCDate(sevenDaysAgoDate.getUTCDate() - 6);
  const sevenDaysAgo = sevenDaysAgoDate.toISOString().slice(0, 10);
  const matches = await getMatches(
    view === "results"
      ? {
          status: "finished",
          league: selectedLeague,
          from: sevenDaysAgo,
          to: today,
        }
      : {
          status: "scheduled",
          league: selectedLeague,
          date: selectedDate,
          from: selectedDate ? undefined : today,
        },
  );
  if (view === "results") {
    matches.sort(
      (first, second) =>
        second.match_date.localeCompare(first.match_date) ||
        (second.kickoff_time ?? "").localeCompare(first.kickoff_time ?? "") ||
        first.league.localeCompare(second.league),
    );
  }

  const matchesByDate = Map.groupBy(matches, (match) => match.match_date);
  const sorted = [...matchesByDate.entries()].sort(([a], [b]) =>
    view === "results" ? b.localeCompare(a) : a.localeCompare(b),
  );

  return (
    <>
      <FilterControls
        leagues={leagues}
        dates={matchDates}
        view={view}
        selectedLeague={selectedLeague}
        selectedDate={selectedDate}
      />
      <p className="mb-5 text-sm font-medium text-zinc-600 dark:text-zinc-400">
        {matches.length} {matches.length === 1 ? "match" : "matches"}
      </p>

      {matches.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 px-6 py-12 text-center dark:border-zinc-700">
          <h2 className="font-semibold">No matches for these filters</h2>
          <p className="mt-2 text-sm text-zinc-500">
            Try changing your selection or reset the filters.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {[...sorted].map(([date, dateMatches]) => (
            <section key={date} aria-labelledby={`date-${date}`}>
              <h2
                id={`date-${date}`}
                className="mb-5 text-xl font-bold tracking-tight"
              >
                {formatDate(date)}
              </h2>

              <div className="space-y-7">
                {[...groupMatchesByLeague(dateMatches).entries()].map(
                  ([league, leagueMatches]) => (
                    <section
                      key={`${date}-${league}`}
                      aria-labelledby={`league-${date}-${league}`}
                    >
                      <h3
                        id={`league-${date}-${league}`}
                        className="mb-3 text-sm font-semibold text-zinc-600 dark:text-zinc-400"
                      >
                        {league}
                      </h3>
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {leagueMatches.map((match) => (
                          <MatchCard key={match.id} match={match} />
                        ))}
                      </div>
                    </section>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>
      )}
    </>
  );
}

export default function HomePage({ searchParams }: PageProps<"/">) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
          Football predictions
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Matches
        </h1>
      </header>

      <Suspense
        fallback={
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-96 animate-pulse rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900"
              />
            ))}
          </div>
        }
      >
        <Predictions searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
