import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const inputPath = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(ROOT_DIR, 'data', 'db.json');
const outputPath = process.argv[3]
  ? path.resolve(process.argv[3])
  : path.join(ROOT_DIR, 'migrations', '0002_seed_existing_data.sql');

function sqlStr(val) {
  return `'${String(val ?? '').replace(/'/g, "''")}'`;
}

async function main() {
  const raw = await fs.readFile(inputPath, 'utf8');
  const parsed = JSON.parse(raw);
  const weddings = Array.isArray(parsed?.weddings) ? parsed.weddings : [];

  const lines = [
    '-- Auto-generated safe idempotent seed from data/db.json',
    `-- Generated at ${new Date().toISOString()} (${weddings.length} weddings)`,
    '',
  ];

  for (const w of weddings) {
    const now = new Date().toISOString();
    lines.push(
      `INSERT OR IGNORE INTO weddings (` +
        `slug, template_id, theme_name, theme_style, theme_accent, badge, featured_on_home, ` +
        `event_title, groom_short, bride_short, groom_full, bride_full, hosts, greeting, ` +
        `iso_date, date_text, hijri_text, time_text, venue_name, venue_address, ` +
        `google_maps_url, waze_url, schedule_json, contacts_json, gift_bank_json, ` +
        `music_url, music_title, created_at, updated_at` +
        `) VALUES (` +
        `${sqlStr(w.slug)}, ${sqlStr(w.templateId || 'WD001')}, ${sqlStr(w.themeName || 'Elegant Beige')}, ` +
        `${sqlStr(w.themeStyle || 'Klasik Moden')}, ${sqlStr(w.themeAccent || '#9f7b4b')}, ` +
        `${sqlStr(w.badge || 'Kad Pelanggan')}, ${w.featuredOnHome ? 1 : 0}, ` +
        `${sqlStr(w.eventTitle || 'Walimatulurus')}, ${sqlStr(w.groomShort)}, ${sqlStr(w.brideShort)}, ` +
        `${sqlStr(w.groomFull || w.groomShort)}, ${sqlStr(w.brideFull || w.brideShort)}, ` +
        `${sqlStr(w.hosts || '')}, ${sqlStr(w.greeting || '')}, ` +
        `${sqlStr(w.isoDate || '2027-08-21T11:30:00+08:00')}, ${sqlStr(w.dateText || '')}, ` +
        `${sqlStr(w.hijriText || '')}, ${sqlStr(w.timeText || '')}, ` +
        `${sqlStr(w.venueName || '')}, ${sqlStr(w.venueAddress || '')}, ` +
        `${sqlStr(w.googleMapsUrl || '')}, ${sqlStr(w.wazeUrl || '')}, ` +
        `${sqlStr(JSON.stringify(w.schedule || []))}, ${sqlStr(JSON.stringify(w.contacts || []))}, ` +
        `${sqlStr(JSON.stringify(w.giftBank || {}))}, ${sqlStr(w.musicUrl || '')}, ` +
        `${sqlStr(w.musicTitle || 'Satu Shaf Dibelakangku')}, ` +
        `${sqlStr(w.createdAt || now)}, ${sqlStr(w.updatedAt || w.createdAt || now)});`
    );

    const wishes = Array.isArray(w.wishes) ? w.wishes : [];
    for (const wish of wishes) {
      lines.push(
        `INSERT OR IGNORE INTO wishes (id, wedding_slug, name, phone, attendance, guests, message, created_at) VALUES (` +
          `${sqlStr(wish.id)}, ${sqlStr(w.slug)}, ${sqlStr(wish.name)}, ${sqlStr(wish.phone || '')}, ` +
          `${sqlStr(wish.attendance || 'Hadir')}, ${Number(wish.guests ?? 1)}, ` +
          `${sqlStr(wish.message || '')}, ${sqlStr(wish.createdAt || now)});`
      );
    }
    lines.push('');
  }

  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, lines.join('\n'), 'utf8');
  console.log(`Generated ${outputPath} (${weddings.length} weddings exported).`);
}

main().catch((err) => {
  console.error('Export failed:', err.message);
  process.exit(1);
});
