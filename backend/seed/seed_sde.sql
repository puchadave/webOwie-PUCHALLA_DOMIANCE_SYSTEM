-- Seed-Daten für das Search Dominance Engine (SDE) Modul

-- Keyword_War_Room
INSERT INTO keyword_war_room (keyword_hash, search_volume_trend, competitor_aggression, my_quality_score, current_strategy)
VALUES
  ('a1b2c3d4e5f6', ARRAY[1200, 1300, 1400, 1600, 1800], 0.85, 9, 'SNIPE'),
  ('b2c3d4e5f6g7', ARRAY[800, 900, 950, 1000, 1100], 0.60, 8, 'FLOOD'),
  ('c3d4e5f6g7h8', ARRAY[500, 600, 700, 800, 900], 0.30, 10, 'HOLD');

-- SERP_Snapshot
INSERT INTO serp_snapshot (query, rank_1_url, rank_1_content_gap, last_scraped)
VALUES
  ('cyber security audit', 'https://competitor.com/cyber-audit', 'Fehlt: aktuelle NIS2-Checkliste, HGB-Compliance', NOW()),
  ('nis2 beratung', 'https://bigplayer.com/nis2', 'Fehlt: Preisübersicht, FAQ, ALD-Absicherung', NOW()),
  ('it sicherheit haftung', 'https://oldschool.com/haftung', 'Fehlt: DSGVO-Update, ALD-Case Studies', NOW());
