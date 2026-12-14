<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->


<!-- Instructions for the app -->
# Football Predictions Website

## What this repo is
The Next.js website only. It displays football match predictions (goals, BTTS, shots, corners, yellow cards) for about 21 leagues. It does NOT generate predictions or load data: a teammate's separate Python repo does that and writes into a Supabase Postgres database. This site only READS the database.

## Stack
Next.js App Router + TypeScript. Check package.json for the installed version and styling setup, and follow what is already there; don't reinstall or restructure. Database: Supabase Postgres, accessed with the `postgres` package from server code only.

## Database (source of truth: db/schema.sql)
`matches`: id, match_date, kickoff_time, league, home_team, away_team, status ('scheduled'|'finished'|'postponed'|'cancelled'), referee, ht_home_goals, ht_away_goals, home_goals, away_goals, home_shots, away_shots, home_sot, away_sot, home_corners, away_corners, home_fouls, away_fouls, home_yellows, away_yellows, home_reds, away_reds, odds_home, odds_draw, odds_away, odds_over_2_5, odds_under_2_5. Unique on (match_date, league, home_team, away_team). Result and odds columns are NULL until the match is played.
`predictions`: id, match_id (-> matches.id), run_date, exp_goals, exp_shots, exp_sot, exp_corners, exp_yellows, p_over_1_5_goals, p_over_2_5_goals, p_btts, p_over_22_5_shots, p_over_7_5_sot, p_over_8_5_corners, p_over_3_5_yellows, p_over_4_5_yellows. One row per match per run_date. The site shows the LATEST run_date per match. All p_ values are percentages from 0 to 100, not 0 to 1.
Leagues are free text from the data (currently: EPL, Championship, League1, League2, Conference, ScotPrem, ScotChamp, ScotL1, Bundesliga, Bundesliga2, LaLiga, LaLiga2, SerieA, SerieB, Ligue1, Ligue2, Eredivisie, Belgium, Portugal, Turkey, Greece). New leagues will appear over time.

## Rules
- Database access in server code only (server components, route handlers, server actions). DATABASE_URL lives in .env.local, is never prefixed NEXT_PUBLIC_, and is never committed.
- Do NOT install @supabase/supabase-js, Supabase auth helpers or Supabase shadcn blocks. Use plain Postgres through the `postgres` package, created with { prepare: false }.
- Never hard-code the league list. Load leagues with `select distinct league`.
- Use parameterised queries only. Table and column names are written in code, never taken from URL params.
- Postgres numeric columns arrive as strings, and date columns as JS Dates. Cast dates and times to text in SQL (match_date::text) and convert numerics to numbers in one place.
- Mobile-first layout, with clear empty and error states.
- No authentication, no extra features, no dependencies that aren't needed. Keep SQL simple and commented.
- Until the teammate's loader is running, development uses fake data from db/seed.sql. Before go-live, wipe it with `truncate matches cascade;`.
- Do only the task requested, then stop and explain how to test it. When done, tick the step below and note decisions under Notes.

## Progress
- [x] 1. Seed data (db/seed.sql)
- [x] 2. Database layer (lib/db.ts, queries, types)
- [x] 3. Predictions page and match cards
- [x] 4. League and date filters
- [x] 5. Results view, loading/error/empty states
- [ ] 6. Deploy to Vercel
- [ ] 7. (Optional) Accuracy page

## Notes
Seeded 24 upcoming and 6 finished fake matches across 12 leagues. Predictions use run_date = earlier of today and one day before match_date.
Database layer uses one shared postgres client with prepare disabled and normalizes numeric strings in lib/types.ts.
Home page groups upcoming scheduled matches by date and league. Match markets are configured in lib/markets.ts and rendered by MatchCard.
Home filters use validated URL search params and league/date options loaded from the database.
Results view uses the last seven calendar days, sorted newest first; hit/miss markers are hidden whenever required match stats are missing.