-- FAKE DATA. Run `truncate matches cascade;` before real data is loaded.

insert into matches (
  match_date, kickoff_time, league, home_team, away_team, status,
  referee, ht_home_goals, ht_away_goals, home_goals, away_goals,
  home_shots, away_shots, home_sot, away_sot,
  home_corners, away_corners, home_fouls, away_fouls,
  home_yellows, away_yellows, home_reds, away_reds,
  odds_home, odds_draw, odds_away, odds_over_2_5, odds_under_2_5
) values
  (current_date + 1, '12:30', 'EPL', 'Arsenal', 'Chelsea', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 1, '15:00', 'Championship', 'Leeds United', 'Sunderland', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 1, '17:30', 'League1', 'Birmingham City', 'Charlton Athletic', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 1, '19:45', 'League2', 'Walsall', 'Crewe Alexandra', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 1, '15:00', 'Conference', 'Barnet', 'York City', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 1, '20:00', 'ScotPrem', 'Celtic', 'Rangers', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 1, '14:30', 'Bundesliga', 'Bayern Munich', 'Borussia Dortmund', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 1, '20:00', 'LaLiga', 'Barcelona', 'Real Madrid', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),

  (current_date + 2, '14:00', 'SerieA', 'Inter Milan', 'AC Milan', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 2, '18:00', 'Ligue1', 'Paris Saint-Germain', 'Marseille', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 2, '16:45', 'Eredivisie', 'Ajax', 'PSV Eindhoven', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 2, '19:00', 'Turkey', 'Galatasaray', 'Fenerbahce', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 2, '15:00', 'EPL', 'Liverpool', 'Manchester United', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 2, '20:00', 'Championship', 'Norwich City', 'Sheffield Wednesday', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 2, '17:15', 'League1', 'Huddersfield Town', 'Mansfield Town', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 2, '18:30', 'League2', 'Chesterfield', 'Notts County', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),

  (current_date + 3, '15:00', 'Conference', 'Forest Green Rovers', 'Ebbsfleet United', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 3, '20:00', 'ScotPrem', 'Heart of Midlothian', 'Hibernian', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 3, '17:30', 'Bundesliga', 'Bayer Leverkusen', 'RB Leipzig', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 3, '21:00', 'LaLiga', 'Atletico Madrid', 'Sevilla', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 3, '19:45', 'SerieA', 'Juventus', 'Roma', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 3, '20:45', 'Ligue1', 'Monaco', 'Lille', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 3, '14:30', 'Eredivisie', 'Feyenoord', 'FC Utrecht', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),
  (current_date + 3, '18:00', 'Turkey', 'Besiktas', 'Trabzonspor', 'scheduled', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null),

  (current_date - 1, '16:30', 'EPL', 'Tottenham Hotspur', 'Newcastle United', 'finished', 'Michael Oliver', 1, 1, 2, 1, 14, 12, 6, 5, 7, 6, 11, 13, 3, 2, 0, 0, 2.10, 3.40, 3.50, 1.82, 2.05),
  (current_date - 1, '20:00', 'Bundesliga', 'Eintracht Frankfurt', 'VfB Stuttgart', 'finished', 'Daniel Siebert', 0, 1, 1, 2, 13, 15, 5, 7, 8, 9, 14, 12, 2, 3, 0, 0, 2.25, 3.35, 3.10, 1.76, 2.12),
  (current_date - 2, '17:00', 'LaLiga', 'Athletic Bilbao', 'Real Sociedad', 'finished', 'Jose Sanchez', 0, 0, 0, 1, 11, 10, 4, 4, 5, 7, 10, 9, 2, 2, 0, 1, 2.55, 3.10, 2.80, 2.20, 1.70),
  (current_date - 2, '20:45', 'SerieA', 'Napoli', 'Atalanta', 'finished', 'Davide Massa', 1, 0, 3, 0, 18, 10, 8, 4, 11, 4, 12, 10, 3, 1, 0, 0, 1.85, 3.60, 4.20, 1.58, 2.40),
  (current_date - 3, '18:00', 'Ligue1', 'Lyon', 'Rennes', 'finished', 'Benoit Bastien', 1, 2, 2, 3, 16, 17, 7, 8, 10, 8, 15, 14, 4, 3, 0, 0, 2.30, 3.45, 3.05, 1.68, 2.20),
  (current_date - 3, '19:00', 'Eredivisie', 'AZ Alkmaar', 'FC Twente', 'finished', 'Bas Nijhuis', 1, 0, 2, 0, 17, 9, 9, 3, 12, 5, 11, 13, 2, 4, 0, 0, 1.75, 3.70, 4.60, 1.55, 2.50)
on conflict (match_date, league, home_team, away_team) do nothing;

-- Insert one prediction for every seeded match.
with prediction_values (
  league, home_team, away_team, exp_goals, exp_shots, exp_sot,
  exp_corners, exp_yellows, p_over_1_5_goals, p_over_2_5_goals,
  p_btts, p_over_22_5_shots, p_over_7_5_sot,
  p_over_8_5_corners, p_over_3_5_yellows, p_over_4_5_yellows
) as (
  values
    ('EPL', 'Arsenal', 'Chelsea', 2.90, 27.50, 9.20, 10.80, 3.40, 78.00, 62.00, 58.00, 58.00, 67.00, 68.00, 46.00, 24.00),
    ('Championship', 'Leeds United', 'Sunderland', 2.55, 25.20, 8.10, 9.40, 4.10, 72.00, 55.00, 49.00, 48.00, 58.00, 54.00, 61.00, 38.00),
    ('League1', 'Birmingham City', 'Charlton Athletic', 2.35, 24.10, 7.90, 9.10, 3.80, 68.00, 50.00, 47.00, 44.00, 55.00, 52.00, 54.00, 32.00),
    ('League2', 'Walsall', 'Crewe Alexandra', 2.05, 21.80, 6.80, 8.40, 4.20, 61.00, 42.00, 41.00, 35.00, 43.00, 45.00, 62.00, 39.00),
    ('Conference', 'Barnet', 'York City', 2.20, 22.40, 7.20, 8.70, 4.60, 64.00, 46.00, 44.00, 38.00, 48.00, 48.00, 68.00, 43.00),
    ('ScotPrem', 'Celtic', 'Rangers', 2.70, 26.80, 8.90, 10.20, 3.60, 76.00, 58.00, 54.00, 55.00, 64.00, 63.00, 50.00, 28.00),
    ('Bundesliga', 'Bayern Munich', 'Borussia Dortmund', 3.40, 29.80, 10.80, 11.20, 3.10, 86.00, 72.00, 66.00, 70.00, 76.00, 72.00, 40.00, 20.00),
    ('LaLiga', 'Barcelona', 'Real Madrid', 3.10, 28.40, 10.20, 10.70, 3.50, 83.00, 67.00, 62.00, 65.00, 72.00, 68.00, 48.00, 26.00),
    ('SerieA', 'Inter Milan', 'AC Milan', 2.60, 25.80, 8.60, 9.80, 3.70, 74.00, 56.00, 51.00, 51.00, 61.00, 59.00, 52.00, 29.00),
    ('Ligue1', 'Paris Saint-Germain', 'Marseille', 3.20, 30.40, 10.60, 11.30, 3.20, 84.00, 69.00, 64.00, 73.00, 74.00, 74.00, 42.00, 22.00),
    ('Eredivisie', 'Ajax', 'PSV Eindhoven', 3.30, 28.90, 10.40, 10.90, 3.30, 85.00, 71.00, 65.00, 67.00, 73.00, 70.00, 44.00, 23.00),
    ('Turkey', 'Galatasaray', 'Fenerbahce', 2.80, 26.20, 8.80, 9.90, 4.50, 78.00, 60.00, 55.00, 53.00, 63.00, 60.00, 66.00, 42.00),
    ('EPL', 'Liverpool', 'Manchester United', 3.00, 27.90, 9.70, 10.50, 3.20, 81.00, 64.00, 59.00, 62.00, 69.00, 66.00, 43.00, 21.00),
    ('Championship', 'Norwich City', 'Sheffield Wednesday', 2.45, 23.50, 7.70, 9.20, 4.30, 70.00, 52.00, 48.00, 41.00, 53.00, 53.00, 64.00, 40.00),
    ('League1', 'Huddersfield Town', 'Mansfield Town', 2.10, 22.20, 7.10, 8.80, 4.00, 63.00, 44.00, 42.00, 37.00, 47.00, 49.00, 58.00, 35.00),
    ('League2', 'Chesterfield', 'Notts County', 2.30, 23.10, 7.40, 8.90, 4.10, 66.00, 48.00, 45.00, 40.00, 51.00, 50.00, 60.00, 37.00),
    ('Conference', 'Forest Green Rovers', 'Ebbsfleet United', 2.15, 21.90, 7.00, 8.60, 4.70, 62.00, 45.00, 43.00, 36.00, 46.00, 47.00, 69.00, 44.00),
    ('ScotPrem', 'Heart of Midlothian', 'Hibernian', 2.25, 23.80, 7.60, 9.30, 4.20, 65.00, 47.00, 46.00, 43.00, 52.00, 54.00, 62.00, 39.00),
    ('Bundesliga', 'Bayer Leverkusen', 'RB Leipzig', 3.05, 28.20, 9.90, 10.60, 3.40, 82.00, 66.00, 61.00, 64.00, 71.00, 67.00, 46.00, 24.00),
    ('LaLiga', 'Atletico Madrid', 'Sevilla', 2.40, 24.70, 8.00, 9.50, 4.00, 69.00, 51.00, 47.00, 46.00, 56.00, 56.00, 58.00, 34.00),
    ('SerieA', 'Juventus', 'Roma', 2.50, 25.30, 8.30, 9.70, 4.30, 71.00, 53.00, 49.00, 49.00, 59.00, 58.00, 64.00, 41.00),
    ('Ligue1', 'Monaco', 'Lille', 2.75, 26.50, 8.90, 10.10, 3.80, 77.00, 59.00, 53.00, 54.00, 64.00, 62.00, 54.00, 31.00),
    ('Eredivisie', 'Feyenoord', 'FC Utrecht', 2.85, 27.10, 9.20, 10.40, 3.60, 79.00, 61.00, 56.00, 57.00, 66.00, 64.00, 51.00, 29.00),
    ('Turkey', 'Besiktas', 'Trabzonspor', 2.65, 25.90, 8.50, 9.60, 4.60, 75.00, 57.00, 52.00, 51.00, 60.00, 57.00, 68.00, 43.00),
    ('EPL', 'Tottenham Hotspur', 'Newcastle United', 2.80, 26.90, 9.10, 10.30, 3.50, 79.00, 61.00, 56.00, 56.00, 66.00, 64.00, 49.00, 27.00),
    ('Bundesliga', 'Eintracht Frankfurt', 'VfB Stuttgart', 2.60, 25.60, 8.40, 9.80, 3.70, 74.00, 55.00, 51.00, 50.00, 60.00, 59.00, 53.00, 30.00),
    ('LaLiga', 'Athletic Bilbao', 'Real Sociedad', 1.80, 20.40, 6.40, 8.10, 4.10, 55.00, 36.00, 38.00, 29.00, 38.00, 42.00, 60.00, 36.00),
    ('SerieA', 'Napoli', 'Atalanta', 2.95, 28.00, 9.50, 10.80, 3.90, 80.00, 63.00, 58.00, 62.00, 68.00, 69.00, 56.00, 33.00),
    ('Ligue1', 'Lyon', 'Rennes', 3.25, 29.40, 10.30, 11.00, 3.60, 84.00, 70.00, 63.00, 68.00, 72.00, 71.00, 50.00, 28.00),
    ('Eredivisie', 'AZ Alkmaar', 'FC Twente', 2.70, 26.00, 8.70, 9.90, 3.30, 76.00, 58.00, 53.00, 52.00, 62.00, 60.00, 44.00, 22.00)
)
insert into predictions (
  match_id, run_date, exp_goals, exp_shots, exp_sot, exp_corners,
  exp_yellows, p_over_1_5_goals, p_over_2_5_goals, p_btts,
  p_over_22_5_shots, p_over_7_5_sot, p_over_8_5_corners,
  p_over_3_5_yellows, p_over_4_5_yellows
)
select
  m.id,
  least(current_date, m.match_date - 1),
  pv.exp_goals,
  pv.exp_shots,
  pv.exp_sot,
  pv.exp_corners,
  pv.exp_yellows,
  pv.p_over_1_5_goals,
  pv.p_over_2_5_goals,
  pv.p_btts,
  pv.p_over_22_5_shots,
  pv.p_over_7_5_sot,
  pv.p_over_8_5_corners,
  pv.p_over_3_5_yellows,
  pv.p_over_4_5_yellows
from prediction_values pv
join matches m
  on m.league = pv.league
 and m.home_team = pv.home_team
 and m.away_team = pv.away_team
on conflict (match_id, run_date) do nothing;
