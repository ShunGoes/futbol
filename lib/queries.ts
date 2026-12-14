import "server-only";
import { sql } from "./db";
import {
  normalizeMatch,
  type Match,
  type MatchStatus,
  type RawMatchRow,
} from "./types";

export type MatchFilters = {
  league?: string;
  date?: string;
  from?: string;
  to?: string;
  status?: MatchStatus;
};

export async function getLeagues(): Promise<string[]> {
  const rows = await sql<{ league: string }[]>`
    select distinct league
    from matches
    order by league asc
  `;

  return rows.map((row) => row.league);
}

export async function getMatches(filters: MatchFilters = {}): Promise<Match[]> {
  let conditions = sql``;

  if (filters.league) {
    conditions = sql`${conditions} and m.league = ${filters.league}`;
  }
  if (filters.date) {
    conditions = sql`${conditions} and m.match_date = ${filters.date}::date`;
  }
  if (filters.from) {
    conditions = sql`${conditions} and m.match_date >= ${filters.from}::date`;
  }
  if (filters.to) {
    conditions = sql`${conditions} and m.match_date <= ${filters.to}::date`;
  }
  if (filters.status) {
    conditions = sql`${conditions} and m.status = ${filters.status}`;
  }

  const rows = await sql<RawMatchRow[]>`
    select
      m.id,
      m.match_date::text as match_date,
      m.kickoff_time::text as kickoff_time,
      m.league,
      m.home_team,
      m.away_team,
      m.status,
      m.referee,
      m.ht_home_goals,
      m.ht_away_goals,
      m.home_goals,
      m.away_goals,
      m.home_shots,
      m.away_shots,
      m.home_sot,
      m.away_sot,
      m.home_corners,
      m.away_corners,
      m.home_fouls,
      m.away_fouls,
      m.home_yellows,
      m.away_yellows,
      m.home_reds,
      m.away_reds,
      m.odds_home,
      m.odds_draw,
      m.odds_away,
      m.odds_over_2_5,
      m.odds_under_2_5,
      p.id as prediction_id,
      p.match_id as prediction_match_id,
      p.run_date::text as prediction_run_date,
      p.exp_goals,
      p.exp_shots,
      p.exp_sot,
      p.exp_corners,
      p.exp_yellows,
      p.p_over_1_5_goals,
      p.p_over_2_5_goals,
      p.p_btts,
      p.p_over_22_5_shots,
      p.p_over_7_5_sot,
      p.p_over_8_5_corners,
      p.p_over_3_5_yellows,
      p.p_over_4_5_yellows
    from matches m
    left join (
      select distinct on (match_id) *
      from predictions
      order by match_id, run_date desc
    ) p on p.match_id = m.id
    where 1 = 1
      ${conditions}
    order by m.match_date asc, m.kickoff_time asc nulls last, m.league asc
  `;

  return rows.map(normalizeMatch);
}

export async function getMatchDates(): Promise<string[]> {
  const rows = await sql<{ match_date: string }[]>`
    select distinct match_date::text as match_date
    from matches
    where match_date >= current_date
    order by match_date asc
  `;

  return rows.map((row) => row.match_date);
}
