create table if not exists matches (
  id bigint generated always as identity primary key,
  match_date date not null,
  kickoff_time time,
  league text not null,
  home_team text not null,
  away_team text not null,
  status text not null default 'scheduled'
    check (status in ('scheduled','finished','postponed','cancelled')),
  referee text,
  ht_home_goals smallint, ht_away_goals smallint,
  home_goals smallint, away_goals smallint,
  home_shots smallint, away_shots smallint,
  home_sot smallint, away_sot smallint,
  home_corners smallint, away_corners smallint,
  home_fouls smallint, away_fouls smallint,
  home_yellows smallint, away_yellows smallint,
  home_reds smallint, away_reds smallint,
  odds_home numeric(6,2), odds_draw numeric(6,2), odds_away numeric(6,2),
  odds_over_2_5 numeric(6,2), odds_under_2_5 numeric(6,2),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (match_date, league, home_team, away_team)
);

create table if not exists predictions (
  id bigint generated always as identity primary key,
  match_id bigint not null references matches(id) on delete cascade,
  run_date date not null,
  exp_goals numeric(5,2),
  exp_shots numeric(5,2),
  exp_sot numeric(5,2),
  exp_corners numeric(5,2),
  exp_yellows numeric(5,2),
  p_over_1_5_goals numeric(5,2) check (p_over_1_5_goals between 0 and 100),
  p_over_2_5_goals numeric(5,2) check (p_over_2_5_goals between 0 and 100),
  p_btts numeric(5,2) check (p_btts between 0 and 100),
  p_over_22_5_shots numeric(5,2) check (p_over_22_5_shots between 0 and 100),
  p_over_7_5_sot numeric(5,2) check (p_over_7_5_sot between 0 and 100),
  p_over_8_5_corners numeric(5,2) check (p_over_8_5_corners between 0 and 100),
  p_over_3_5_yellows numeric(5,2) check (p_over_3_5_yellows between 0 and 100),
  p_over_4_5_yellows numeric(5,2) check (p_over_4_5_yellows between 0 and 100),
  created_at timestamptz not null default now(),
  unique (match_id, run_date)
);

create index if not exists idx_matches_date_league on matches (match_date, league);
create index if not exists idx_predictions_run_date on predictions (run_date);

alter table matches enable row level security;
alter table predictions enable row level security;