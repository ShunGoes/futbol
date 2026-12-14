import type { Match, Prediction } from "./types";

export type MarketType = "expected" | "probability";

export type Market = {
  key:
    | "exp_goals"
    | "exp_shots"
    | "exp_sot"
    | "exp_corners"
    | "exp_yellows"
    | "p_over_1_5_goals"
    | "p_over_2_5_goals"
    | "p_btts"
    | "p_over_22_5_shots"
    | "p_over_7_5_sot"
    | "p_over_8_5_corners"
    | "p_over_3_5_yellows"
    | "p_over_4_5_yellows";
  label: string;
  type: MarketType;
  actualValue?: (match: Match) => number | null;
  hitTest?: (match: Match) => boolean | null;
};

function sumIfKnown(first: number | null, second: number | null): number | null {
  return first === null || second === null ? null : first + second;
}

function totalGoals(match: Match): number | null {
  return sumIfKnown(match.home_goals, match.away_goals);
}

function totalShots(match: Match): number | null {
  return sumIfKnown(match.home_shots, match.away_shots);
}

function totalShotsOnTarget(match: Match): number | null {
  return sumIfKnown(match.home_sot, match.away_sot);
}

function totalCorners(match: Match): number | null {
  return sumIfKnown(match.home_corners, match.away_corners);
}

function totalYellows(match: Match): number | null {
  return sumIfKnown(match.home_yellows, match.away_yellows);
}

function overThreshold(
  threshold: number,
  actualValue: (match: Match) => number | null,
): (match: Match) => boolean | null {
  return (match) => {
    const actual = actualValue(match);
    return actual === null ? null : actual > threshold;
  };
}

export const markets: Market[] = [
  {
    key: "exp_goals",
    label: "Goals",
    type: "expected",
    actualValue: totalGoals,
  },
  {
    key: "exp_shots",
    label: "Shots",
    type: "expected",
    actualValue: totalShots,
  },
  {
    key: "exp_sot",
    label: "Shots on target",
    type: "expected",
    actualValue: totalShotsOnTarget,
  },
  {
    key: "exp_corners",
    label: "Corners",
    type: "expected",
    actualValue: totalCorners,
  },
  {
    key: "exp_yellows",
    label: "Yellow cards",
    type: "expected",
    actualValue: totalYellows,
  },
  {
    key: "p_over_1_5_goals",
    label: "Over 1.5 goals",
    type: "probability",
    hitTest: overThreshold(1.5, totalGoals),
  },
  {
    key: "p_over_2_5_goals",
    label: "Over 2.5 goals",
    type: "probability",
    hitTest: overThreshold(2.5, totalGoals),
  },
  {
    key: "p_btts",
    label: "Both teams to score",
    type: "probability",
    hitTest: (match) =>
      match.home_goals === null || match.away_goals === null
        ? null
        : match.home_goals > 0 && match.away_goals > 0,
  },
  {
    key: "p_over_22_5_shots",
    label: "Over 22.5 shots",
    type: "probability",
    hitTest: overThreshold(22.5, totalShots),
  },
  {
    key: "p_over_7_5_sot",
    label: "Over 7.5 shots on target",
    type: "probability",
    hitTest: overThreshold(7.5, totalShotsOnTarget),
  },
  {
    key: "p_over_8_5_corners",
    label: "Over 8.5 corners",
    type: "probability",
    hitTest: overThreshold(8.5, totalCorners),
  },
  {
    key: "p_over_3_5_yellows",
    label: "Over 3.5 yellows",
    type: "probability",
    hitTest: overThreshold(3.5, totalYellows),
  },
  {
    key: "p_over_4_5_yellows",
    label: "Over 4.5 yellows",
    type: "probability",
    hitTest: overThreshold(4.5, totalYellows),
  },
];

export function getPredictionValue(
  prediction: Prediction,
  market: Market,
): number | null {
  return prediction[market.key];
}
