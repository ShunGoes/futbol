export type MatchStatus = "scheduled" | "finished" | "postponed" | "cancelled";

export type Prediction = {
  id: number;
  match_id: number;
  run_date: string;
  exp_goals: number | null;
  exp_shots: number | null;
  exp_sot: number | null;
  exp_corners: number | null;
  exp_yellows: number | null;
  p_over_1_5_goals: number | null;
  p_over_2_5_goals: number | null;
  p_btts: number | null;
  p_over_22_5_shots: number | null;
  p_over_7_5_sot: number | null;
  p_over_8_5_corners: number | null;
  p_over_3_5_yellows: number | null;
  p_over_4_5_yellows: number | null;
};

export type Match = {
  id: number;
  match_date: string;
  kickoff_time: string | null;
  league: string;
  home_team: string;
  away_team: string;
  status: MatchStatus;
  referee: string | null;
  ht_home_goals: number | null;
  ht_away_goals: number | null;
  home_goals: number | null;
  away_goals: number | null;
  home_shots: number | null;
  away_shots: number | null;
  home_sot: number | null;
  away_sot: number | null;
  home_corners: number | null;
  away_corners: number | null;
  home_fouls: number | null;
  away_fouls: number | null;
  home_yellows: number | null;
  away_yellows: number | null;
  home_reds: number | null;
  away_reds: number | null;
  odds_home: number | null;
  odds_draw: number | null;
  odds_away: number | null;
  odds_over_2_5: number | null;
  odds_under_2_5: number | null;
  prediction: Prediction | null;
};

type NumericValue = number | string | null;

export type RawMatchRow = {
  id: number | string;
  match_date: string;
  kickoff_time: string | null;
  league: string;
  home_team: string;
  away_team: string;
  status: MatchStatus;
  referee: string | null;
  ht_home_goals: number | string | null;
  ht_away_goals: number | string | null;
  home_goals: number | string | null;
  away_goals: number | string | null;
  home_shots: number | string | null;
  away_shots: number | string | null;
  home_sot: number | string | null;
  away_sot: number | string | null;
  home_corners: number | string | null;
  away_corners: number | string | null;
  home_fouls: number | string | null;
  away_fouls: number | string | null;
  home_yellows: number | string | null;
  away_yellows: number | string | null;
  home_reds: number | string | null;
  away_reds: number | string | null;
  odds_home: NumericValue;
  odds_draw: NumericValue;
  odds_away: NumericValue;
  odds_over_2_5: NumericValue;
  odds_under_2_5: NumericValue;
  prediction_id: number | string | null;
  prediction_match_id: number | string | null;
  prediction_run_date: string | null;
  exp_goals: NumericValue;
  exp_shots: NumericValue;
  exp_sot: NumericValue;
  exp_corners: NumericValue;
  exp_yellows: NumericValue;
  p_over_1_5_goals: NumericValue;
  p_over_2_5_goals: NumericValue;
  p_btts: NumericValue;
  p_over_22_5_shots: NumericValue;
  p_over_7_5_sot: NumericValue;
  p_over_8_5_corners: NumericValue;
  p_over_3_5_yellows: NumericValue;
  p_over_4_5_yellows: NumericValue;
};

function toNumber(value: NumericValue): number | null {
  return value === null ? null : Number(value);
}

export function normalizeMatch(row: RawMatchRow): Match {
  const prediction =
    row.prediction_id === null
      ? null
      : {
          id: Number(row.prediction_id),
          match_id: Number(row.prediction_match_id),
          run_date: row.prediction_run_date as string,
          exp_goals: toNumber(row.exp_goals),
          exp_shots: toNumber(row.exp_shots),
          exp_sot: toNumber(row.exp_sot),
          exp_corners: toNumber(row.exp_corners),
          exp_yellows: toNumber(row.exp_yellows),
          p_over_1_5_goals: toNumber(row.p_over_1_5_goals),
          p_over_2_5_goals: toNumber(row.p_over_2_5_goals),
          p_btts: toNumber(row.p_btts),
          p_over_22_5_shots: toNumber(row.p_over_22_5_shots),
          p_over_7_5_sot: toNumber(row.p_over_7_5_sot),
          p_over_8_5_corners: toNumber(row.p_over_8_5_corners),
          p_over_3_5_yellows: toNumber(row.p_over_3_5_yellows),
          p_over_4_5_yellows: toNumber(row.p_over_4_5_yellows),
        };

  return {
    id: Number(row.id),
    match_date: row.match_date,
    kickoff_time: row.kickoff_time,
    league: row.league,
    home_team: row.home_team,
    away_team: row.away_team,
    status: row.status,
    referee: row.referee,
    ht_home_goals: toNumber(row.ht_home_goals),
    ht_away_goals: toNumber(row.ht_away_goals),
    home_goals: toNumber(row.home_goals),
    away_goals: toNumber(row.away_goals),
    home_shots: toNumber(row.home_shots),
    away_shots: toNumber(row.away_shots),
    home_sot: toNumber(row.home_sot),
    away_sot: toNumber(row.away_sot),
    home_corners: toNumber(row.home_corners),
    away_corners: toNumber(row.away_corners),
    home_fouls: toNumber(row.home_fouls),
    away_fouls: toNumber(row.away_fouls),
    home_yellows: toNumber(row.home_yellows),
    away_yellows: toNumber(row.away_yellows),
    home_reds: toNumber(row.home_reds),
    away_reds: toNumber(row.away_reds),
    odds_home: toNumber(row.odds_home),
    odds_draw: toNumber(row.odds_draw),
    odds_away: toNumber(row.odds_away),
    odds_over_2_5: toNumber(row.odds_over_2_5),
    odds_under_2_5: toNumber(row.odds_under_2_5),
    prediction,
  };
}
