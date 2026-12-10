-- Reusable wedding_templates table for dynamic database-driven wedding card designs
CREATE TABLE IF NOT EXISTS wedding_templates (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  cover_image_path TEXT NOT NULL,
  preview_image_path TEXT NOT NULL,
  design_config_json TEXT NOT NULL DEFAULT '{}',
  animation_config_json TEXT NOT NULL DEFAULT '{}',
  demo_data_json TEXT NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'active',
  sort_order INTEGER NOT NULL DEFAULT 100,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_wedding_templates_status_sort
  ON wedding_templates (status, sort_order ASC, id ASC);
