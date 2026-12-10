-- JomKahwin Cloudflare D1 Schema (SQLite)
-- Preserves all wedding cards, settings, custom music, and guest RSVPs/wishes.

CREATE TABLE IF NOT EXISTS weddings (
  slug TEXT PRIMARY KEY,
  template_id TEXT NOT NULL DEFAULT 'WD001',
  theme_name TEXT NOT NULL DEFAULT 'Elegant Beige',
  theme_style TEXT NOT NULL DEFAULT 'Klasik Moden',
  theme_accent TEXT NOT NULL DEFAULT '#9f7b4b',
  badge TEXT NOT NULL DEFAULT 'Kad Pelanggan',
  featured_on_home INTEGER NOT NULL DEFAULT 0,
  event_title TEXT NOT NULL DEFAULT 'Walimatulurus',
  groom_short TEXT NOT NULL,
  bride_short TEXT NOT NULL,
  groom_full TEXT NOT NULL,
  bride_full TEXT NOT NULL,
  hosts TEXT NOT NULL DEFAULT '',
  greeting TEXT NOT NULL DEFAULT '',
  iso_date TEXT NOT NULL DEFAULT '2027-08-21T11:30:00+08:00',
  date_text TEXT NOT NULL DEFAULT 'Sabtu, 21 Ogos 2027',
  hijri_text TEXT NOT NULL DEFAULT '',
  time_text TEXT NOT NULL DEFAULT '11:30 Pagi – 4:00 Petang',
  venue_name TEXT NOT NULL DEFAULT 'Dewan Majlis',
  venue_address TEXT NOT NULL DEFAULT '',
  google_maps_url TEXT NOT NULL DEFAULT '',
  waze_url TEXT NOT NULL DEFAULT '',
  schedule_json TEXT NOT NULL DEFAULT '[]',
  contacts_json TEXT NOT NULL DEFAULT '[]',
  gift_bank_json TEXT NOT NULL DEFAULT '{}',
  music_url TEXT NOT NULL DEFAULT '',
  music_title TEXT NOT NULL DEFAULT 'Satu Shaf Dibelakangku',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS wishes (
  id TEXT PRIMARY KEY,
  wedding_slug TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  attendance TEXT NOT NULL DEFAULT 'Hadir',
  guests INTEGER NOT NULL DEFAULT 1,
  message TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  FOREIGN KEY (wedding_slug) REFERENCES weddings(slug) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_wishes_wedding_slug_created
  ON wishes (wedding_slug, created_at DESC);
