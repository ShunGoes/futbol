import { getPredictionValue, markets } from "@/lib/markets";
import type { Match } from "@/lib/types";

type MatchCardProps = {
  match: Match;
};

function formatKickoff(kickoffTime: string | null): string {
  if (!kickoffTime) return "TBC";
  const [hours, minutes] = kickoffTime.split(":");
  return `${hours}:${minutes}`;
}

export function MatchCard({ match }: MatchCardProps) {
  const expectedMarkets = markets.filter(
    (market) => market.type === "expected",
  );
  const probabilityMarkets = markets.filter(
    (market) => market.type === "probability",
  );
  const isFinished = match.status === "finished";
  const hasScore = match.home_goals !== null && match.away_goals !== null;

  return (
    <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <header className="border-b border-zinc-100 px-4 py-3 dark:border-zinc-800">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="max-w-[70%] truncate rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            {match.league}
          </span>
          <time className="shrink-0 text-sm font-semibold tabular-nums text-zinc-700 dark:text-zinc-300">
            {isFinished ? "FT" : formatKickoff(match.kickoff_time)}
          </time>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 text-center">
          <h2 className="break-words text-sm font-semibold leading-tight sm:text-base">
            {match.home_team}
          </h2>
          <span
            className={`text-xs font-semibold ${
              isFinished
                ? "text-zinc-950 dark:text-white"
                : "font-medium uppercase text-zinc-400"
            }`}
          >
            {isFinished && hasScore
              ? `${match.home_goals} - ${match.away_goals}`
              : "vs"}
          </span>
          <h2 className="break-words text-sm font-semibold leading-tight sm:text-base">
            {match.away_team}
          </h2>
        </div>
      </header>

      <div className="p-4">
        <section aria-labelledby={`expected-${match.id}`}>
          <h3
            id={`expected-${match.id}`}
            className="mb-3 text-xs font-bold uppercase tracking-wide text-zinc-500"
          >
            Expected{isFinished ? " / actual" : ""}
          </h3>
          <dl className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {expectedMarkets.map((market) => {
              const expected = match.prediction
                ? getPredictionValue(match.prediction, market)
                : null;
              const actual =
                isFinished && market.actualValue
                  ? market.actualValue(match)
                  : null;

              return (
                <div
                  key={market.key}
                  className="rounded-xl bg-zinc-50 px-3 py-3 dark:bg-zinc-900"
                >
                  <dt className="mb-2 text-center text-xs leading-tight text-zinc-500">
                    {market.label}
                  </dt>
                  <dd className="flex items-center justify-center gap-2 text-center">
                    <span className="text-lg font-bold tabular-nums">
                      {expected === null ? "-" : expected.toFixed(1)}
                    </span>
                    {actual !== null && (
                      <span
                        className="text-xs font-medium tabular-nums text-zinc-600 dark:text-zinc-300"
                        aria-label={`Actual ${market.label.toLowerCase()}: ${actual}`}
                      >
                        ({actual})
                      </span>
                    )}
                  </dd>
                  {actual !== null && (
                    <p className="mt-1 text-center text-[10px] text-zinc-400">
                      Expected / actual
                    </p>
                  )}
                </div>
              );
            })}
          </dl>
          {!match.prediction && (
            <p className="mt-3 text-xs text-zinc-500">
              Prediction values are unavailable for this match.
            </p>
          )}
        </section>

        {match.prediction && (
          <section
            aria-labelledby={`probabilities-${match.id}`}
            className="mt-5"
          >
            <h3
              id={`probabilities-${match.id}`}
              className="mb-3 text-xs font-bold uppercase tracking-wide text-zinc-500"
            >
              Probabilities
            </h3>
            <div className="space-y-3">
              {probabilityMarkets.map((market) => {
                const value = getPredictionValue(match.prediction!, market);
                const percentage =
                  value === null ? 0 : Math.max(0, Math.min(100, value));
                const hit = isFinished ? market.hitTest?.(match) ?? null : null;

                return (
                  <div key={market.key}>
                    <div className="mb-1 flex items-center justify-between gap-3">
                      <span className="min-w-0 text-xs text-zinc-700 dark:text-zinc-300">
                        {market.label}
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5 text-xs font-bold tabular-nums">
                        {value === null ? "-" : `${value.toFixed(0)}%`}
                        {hit !== null && (
                          <span
                            aria-label={hit ? "Hit" : "Miss"}
                            title={hit ? "Hit" : "Miss"}
                            className={
                              hit
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-red-600 dark:text-red-400"
                            }
                          >
                            {hit ? "✓" : "✗"}
                          </span>
                        )}
                      </span>
                    </div>
                    <div
                      className="h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800"
                      role="progressbar"
                      aria-label={market.label}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={percentage}
                    >
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
