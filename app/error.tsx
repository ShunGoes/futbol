"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-2xl flex-col items-center justify-center px-4 py-12 text-center">
      <div className="w-full rounded-2xl border border-red-200 bg-red-50 px-6 py-10 dark:border-red-900 dark:bg-red-950">
        <p className="text-sm font-semibold uppercase tracking-wide text-red-700 dark:text-red-300">
          Something went wrong
        </p>
        <h1 className="mt-2 text-2xl font-bold text-zinc-950 dark:text-white">
          We couldn&apos;t load the matches
        </h1>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">
          Please try again. If the problem continues, check back later.
        </p>
        <button
          type="button"
          onClick={() => retry()}
          className="mt-6 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
