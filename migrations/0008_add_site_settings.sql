-- Site settings table for custom storefront curation (e.g., Latest Collections)
CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

INSERT OR IGNORE INTO site_settings (key, value_json, updated_at)
VALUES ('latest_collection_ids', '["WD060","WD059","WD057"]', '2026-12-12T05:50:00.000Z');
