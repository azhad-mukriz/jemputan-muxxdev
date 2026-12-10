export function normalizeSlug(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function safeJsonParse(raw, fallback) {
  try {
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function mapWishRow(row) {
  return {
    id: row.id,
    name: row.name,
    phone: row.phone || '',
    attendance: row.attendance || 'Hadir',
    guests: Number(row.guests ?? 1),
    message: row.message || '',
    createdAt: row.created_at,
  };
}

function mapWeddingRow(row, wishes = []) {
  return {
    slug: row.slug,
    templateId: row.template_id || 'WD001',
    themeName: row.theme_name || 'Elegant Beige',
    themeStyle: row.theme_style || 'Klasik Moden',
    themeAccent: row.theme_accent || '#9f7b4b',
    badge: row.badge || 'Kad Pelanggan',
    featuredOnHome: Boolean(row.featured_on_home),
    eventTitle: row.event_title || 'Walimatulurus',
    groomShort: row.groom_short,
    brideShort: row.bride_short,
    groomFull: row.groom_full,
    brideFull: row.bride_full,
    hosts: row.hosts || '',
    greeting: row.greeting || '',
    isoDate: row.iso_date || '2027-08-21T11:30:00+08:00',
    dateText: row.date_text || '',
    hijriText: row.hijri_text || '',
    timeText: row.time_text || '',
    venueName: row.venue_name || '',
    venueAddress: row.venue_address || '',
    googleMapsUrl: row.google_maps_url || '',
    wazeUrl: row.waze_url || '',
    schedule: safeJsonParse(row.schedule_json, []),
    contacts: safeJsonParse(row.contacts_json, []),
    giftBank: safeJsonParse(row.gift_bank_json, {}),
    musicUrl: row.music_url || '',
    musicTitle: row.music_title || 'Satu Shaf Dibelakangku',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    wishes,
  };
}

export function sanitizeWeddingPayload(body, existing = null) {
  const groomShort = String(body.groomShort || '').trim();
  const brideShort = String(body.brideShort || '').trim();
  const slug = existing ? existing.slug : normalizeSlug(body.slug || `${groomShort}-${brideShort}`);

  if (!slug) {
    throw new Error('Slug URL diperlukan (contoh: aiman-nurul).');
  }
  if (!groomShort || !brideShort) {
    throw new Error('Nama ringkas pengantin lelaki & perempuan diperlukan.');
  }

  const venueName = String(body.venueName || '').trim() || 'Dewan Majlis';
  const venueAddress = String(body.venueAddress || '').trim();
  const query = encodeURIComponent([venueName, venueAddress].filter(Boolean).join(', '));

  const schedule = Array.isArray(body.schedule)
    ? body.schedule
        .map((item) => ({
          time: String(item?.time || '').trim(),
          title: String(item?.title || '').trim(),
        }))
        .filter((item) => item.time && item.title)
    : existing?.schedule || [
        { time: '11:30 Pagi', title: 'Ketibaan Tetamu & Jamuan Makan' },
        { time: '1:00 Petang', title: 'Ketibaan Pengantin & Bersanding' },
        { time: '4:00 Petang', title: 'Majlis Bersurai' },
      ];

  const contacts = Array.isArray(body.contacts)
    ? body.contacts
        .map((item) => ({
          name: String(item?.name || '').trim(),
          phone: String(item?.phone || '').trim(),
        }))
        .filter((item) => item.name && item.phone)
    : existing?.contacts || [];

  const giftBank = {
    bank: String(body.giftBank?.bank || '').trim(),
    accountName: String(body.giftBank?.accountName || '').trim(),
    accountNumber: String(body.giftBank?.accountNumber || '').trim(),
  };

  const now = new Date().toISOString();

  return {
    slug,
    templateId: /^WD0(?:0[1-9]|1[0-9]|20)$/.test(String(body.templateId || ''))
      ? String(body.templateId)
      : existing?.templateId || 'WD001',
    themeName: String(body.themeName || existing?.themeName || 'Elegant Beige').trim(),
    themeStyle: String(body.themeStyle || existing?.themeStyle || 'Klasik Moden').trim(),
    themeAccent: /^#[0-9a-fA-F]{6}$/.test(String(body.themeAccent || ''))
      ? String(body.themeAccent)
      : existing?.themeAccent || '#9f7b4b',
    badge: String(body.badge ?? existing?.badge ?? 'Kad Pelanggan').trim(),
    featuredOnHome:
      typeof body.featuredOnHome === 'boolean'
        ? body.featuredOnHome
        : existing?.featuredOnHome ?? false,
    eventTitle: String(body.eventTitle || existing?.eventTitle || 'Walimatulurus').trim(),
    groomShort,
    brideShort,
    groomFull: String(body.groomFull || groomShort).trim(),
    brideFull: String(body.brideFull || brideShort).trim(),
    hosts: String(body.hosts || '').trim(),
    greeting: String(
      body.greeting ||
        'Dengan penuh rasa kesyukuran ke hadrat Ilahi, kami menjemput Tuan/Puan/Encik/Cik sekeluarga ke majlis perkahwinan kami.'
    ).trim(),
    isoDate: String(body.isoDate || existing?.isoDate || '2027-08-21T11:30:00+08:00').trim(),
    dateText: String(body.dateText || existing?.dateText || 'Sabtu, 21 Ogos 2027').trim(),
    hijriText: String(body.hijriText || '').trim(),
    timeText: String(body.timeText || existing?.timeText || '11:30 Pagi – 4:00 Petang').trim(),
    venueName,
    venueAddress,
    googleMapsUrl:
      String(body.googleMapsUrl || '').trim() || `https://maps.google.com/?q=${query}`,
    wazeUrl: String(body.wazeUrl || '').trim() || `https://waze.com/ul?q=${query}`,
    schedule,
    contacts,
    giftBank,
    musicUrl:
      typeof body.musicUrl === 'string'
        ? body.musicUrl.trim().slice(0, 500)
        : existing?.musicUrl || '',
    musicTitle:
      typeof body.musicTitle === 'string'
        ? body.musicTitle.trim().slice(0, 120)
        : existing?.musicTitle || 'Satu Shaf Dibelakangku',
    createdAt: existing?.createdAt || now,
    updatedAt: now,
    wishes: existing?.wishes || [],
  };
}

export async function listWeddings(db) {
  const { results: weddingRows } = await db
    .prepare('SELECT * FROM weddings ORDER BY created_at DESC')
    .all();
  const { results: wishRows } = await db
    .prepare('SELECT * FROM wishes ORDER BY created_at DESC')
    .all();

  const wishesBySlug = new Map();
  for (const row of wishRows || []) {
    const list = wishesBySlug.get(row.wedding_slug) || [];
    list.push(mapWishRow(row));
    wishesBySlug.set(row.wedding_slug, list);
  }

  return (weddingRows || []).map((row) => mapWeddingRow(row, wishesBySlug.get(row.slug) || []));
}

export async function getWeddingBySlug(db, slug) {
  const row = await db.prepare('SELECT * FROM weddings WHERE slug = ?').bind(slug).first();
  if (!row) return null;
  const { results: wishRows } = await db
    .prepare('SELECT * FROM wishes WHERE wedding_slug = ? ORDER BY created_at DESC')
    .bind(slug)
    .all();
  return mapWeddingRow(row, (wishRows || []).map(mapWishRow));
}

export async function createWedding(db, body) {
  const next = sanitizeWeddingPayload(body);
  const existing = await db.prepare('SELECT slug FROM weddings WHERE slug = ?').bind(next.slug).first();
  if (existing) {
    const err = new Error(`Slug "/w/${next.slug}" sudah wujud. Sila guna slug lain.`);
    err.statusCode = 409;
    throw err;
  }

  await db
    .prepare(
      `INSERT INTO weddings (
        slug, template_id, theme_name, theme_style, theme_accent, badge, featured_on_home,
        event_title, groom_short, bride_short, groom_full, bride_full, hosts, greeting,
        iso_date, date_text, hijri_text, time_text, venue_name, venue_address,
        google_maps_url, waze_url, schedule_json, contacts_json, gift_bank_json,
        music_url, music_title, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      next.slug,
      next.templateId,
      next.themeName,
      next.themeStyle,
      next.themeAccent,
      next.badge,
      next.featuredOnHome ? 1 : 0,
      next.eventTitle,
      next.groomShort,
      next.brideShort,
      next.groomFull,
      next.brideFull,
      next.hosts,
      next.greeting,
      next.isoDate,
      next.dateText,
      next.hijriText,
      next.timeText,
      next.venueName,
      next.venueAddress,
      next.googleMapsUrl,
      next.wazeUrl,
      JSON.stringify(next.schedule),
      JSON.stringify(next.contacts),
      JSON.stringify(next.giftBank),
      next.musicUrl,
      next.musicTitle,
      next.createdAt,
      next.updatedAt
    )
    .run();

  return next;
}

export async function updateWedding(db, slug, body) {
  const existing = await getWeddingBySlug(db, slug);
  if (!existing) return null;
  const next = sanitizeWeddingPayload(body, existing);

  await db
    .prepare(
      `UPDATE weddings SET
        template_id = ?, theme_name = ?, theme_style = ?, theme_accent = ?, badge = ?,
        featured_on_home = ?, event_title = ?, groom_short = ?, bride_short = ?,
        groom_full = ?, bride_full = ?, hosts = ?, greeting = ?, iso_date = ?,
        date_text = ?, hijri_text = ?, time_text = ?, venue_name = ?, venue_address = ?,
        google_maps_url = ?, waze_url = ?, schedule_json = ?, contacts_json = ?,
        gift_bank_json = ?, music_url = ?, music_title = ?, updated_at = ?
      WHERE slug = ?`
    )
    .bind(
      next.templateId,
      next.themeName,
      next.themeStyle,
      next.themeAccent,
      next.badge,
      next.featuredOnHome ? 1 : 0,
      next.eventTitle,
      next.groomShort,
      next.brideShort,
      next.groomFull,
      next.brideFull,
      next.hosts,
      next.greeting,
      next.isoDate,
      next.dateText,
      next.hijriText,
      next.timeText,
      next.venueName,
      next.venueAddress,
      next.googleMapsUrl,
      next.wazeUrl,
      JSON.stringify(next.schedule),
      JSON.stringify(next.contacts),
      JSON.stringify(next.giftBank),
      next.musicUrl,
      next.musicTitle,
      next.updatedAt,
      slug
    )
    .run();

  return next;
}

export async function deleteWedding(db, slug) {
  const res = await db.prepare('DELETE FROM weddings WHERE slug = ?').bind(slug).run();
  return (res?.meta?.changes || 0) > 0;
}

export async function addWish(db, slug, wishPayload) {
  const existing = await db.prepare('SELECT slug FROM weddings WHERE slug = ?').bind(slug).first();
  if (!existing) return null;

  const newWish = {
    id: `w-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: wishPayload.name,
    phone: wishPayload.phone,
    attendance: wishPayload.attendance,
    guests: wishPayload.guests,
    message: wishPayload.message,
    createdAt: new Date().toISOString(),
  };

  await db
    .prepare(
      `INSERT INTO wishes (id, wedding_slug, name, phone, attendance, guests, message, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      newWish.id,
      slug,
      newWish.name,
      newWish.phone,
      newWish.attendance,
      newWish.guests,
      newWish.message,
      newWish.createdAt
    )
    .run();

  const { results: wishRows } = await db
    .prepare('SELECT * FROM wishes WHERE wedding_slug = ? ORDER BY created_at DESC')
    .bind(slug)
    .all();

  return {
    wish: newWish,
    wishes: (wishRows || []).map(mapWishRow),
  };
}

export async function deleteWish(db, slug, wishId) {
  const existing = await db.prepare('SELECT slug FROM weddings WHERE slug = ?').bind(slug).first();
  if (!existing) return null;

  await db
    .prepare('DELETE FROM wishes WHERE id = ? AND wedding_slug = ?')
    .bind(wishId, slug)
    .run();

  const { results: wishRows } = await db
    .prepare('SELECT * FROM wishes WHERE wedding_slug = ? ORDER BY created_at DESC')
    .bind(slug)
    .all();

  return (wishRows || []).map(mapWishRow);
}

export function buildRsvpCsv(wedding) {
  const escapeCsv = (value) => {
    const str = String(value ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };
  const header = [
    'Nama Tetamu',
    'Nombor Telefon',
    'Status Kehadiran',
    'Bilangan Tetamu',
    'Ucapan & Doa',
    'Tarikh Hantar',
  ];
  const rows = (wedding.wishes || []).map((w) => [
    w.name,
    w.phone || '',
    w.attendance,
    w.attendance === 'Hadir' ? Number(w.guests || 1) : 0,
    w.message || '',
    w.createdAt || '',
  ]);
  const csvLines = [header, ...rows].map((row) => row.map(escapeCsv).join(','));
  return `\uFEFF${csvLines.join('\r\n')}\r\n`;
}
