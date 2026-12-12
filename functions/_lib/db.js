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
    templateId: /^WD\d{3,}$/i.test(String(body.templateId || '').trim())
      ? String(body.templateId).trim().toUpperCase()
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
    googleMapsUrl: /^https?:\/\//i.test(String(body.googleMapsUrl || '').trim())
      ? String(body.googleMapsUrl).trim().slice(0, 500)
      : `https://maps.google.com/?q=${query}`,
    wazeUrl: /^https?:\/\//i.test(String(body.wazeUrl || '').trim())
      ? String(body.wazeUrl).trim().slice(0, 500)
      : `https://waze.com/ul?q=${query}`,
    schedule,
    contacts,
    giftBank,
    musicUrl:
      typeof body.musicUrl === 'string' &&
      (body.musicUrl.trim() === '' || /^(https?:\/\/|\/audio\/|\/uploads\/)/i.test(body.musicUrl.trim()))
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

function mapTemplateRow(row) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category || 'Moden',
    description: row.description || '',
    coverImagePath: row.cover_image_path || '',
    previewImagePath: row.preview_image_path || row.cover_image_path || '',
    designConfig: safeJsonParse(row.design_config_json, {}),
    animationConfig: safeJsonParse(row.animation_config_json, {}),
    demoData: safeJsonParse(row.demo_data_json, {}),
    status: row.status === 'inactive' ? 'inactive' : 'active',
    sortOrder: Number(row.sort_order ?? 100),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function sanitizeTemplatePayload(body, existing = null) {
  const id = existing
    ? existing.id
    : String(body.id || '')
        .trim()
        .toUpperCase()
        .replace(/[^A-Z0-9_-]+/g, '')
        .slice(0, 24);
  const name = String(body.name || existing?.name || '').trim();
  const slug = normalizeSlug(body.slug || existing?.slug || `${id}-${name}`);

  if (!id) throw new Error('Kod template diperlukan (contoh: WD051).');
  if (!name) throw new Error('Nama template diperlukan.');
  if (!slug) throw new Error('Slug template diperlukan.');

  const now = new Date().toISOString();
  const coverImagePath =
    String(body.coverImagePath ?? existing?.coverImagePath ?? '').trim() ||
    `/covers/${id.toLowerCase()}.svg`;
  const previewImagePath =
    String(body.previewImagePath ?? existing?.previewImagePath ?? coverImagePath).trim() ||
    coverImagePath;

  const designConfig =
    body.designConfig && typeof body.designConfig === 'object'
      ? body.designConfig
      : existing?.designConfig || {};
  const animationConfig =
    body.animationConfig && typeof body.animationConfig === 'object'
      ? body.animationConfig
      : existing?.animationConfig || {};
  const demoData =
    body.demoData && typeof body.demoData === 'object'
      ? body.demoData
      : existing?.demoData || {};

  return {
    id,
    slug,
    name: name.slice(0, 80),
    category: String(body.category || existing?.category || 'Moden').trim().slice(0, 40),
    description: String(body.description ?? existing?.description ?? '').trim().slice(0, 260),
    coverImagePath: coverImagePath.slice(0, 300),
    previewImagePath: previewImagePath.slice(0, 300),
    designConfig,
    animationConfig,
    demoData,
    status: body.status === 'inactive' ? 'inactive' : 'active',
    sortOrder: Number.isFinite(Number(body.sortOrder))
      ? Number(body.sortOrder)
      : existing?.sortOrder ?? 100,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };
}

export async function listTemplates(db, { includeInactive = false } = {}) {
  const sql = includeInactive
    ? 'SELECT * FROM wedding_templates ORDER BY sort_order ASC, id ASC'
    : "SELECT * FROM wedding_templates WHERE status = 'active' ORDER BY sort_order ASC, id ASC";
  try {
    const { results } = await db.prepare(sql).all();
    return (results || []).map(mapTemplateRow);
  } catch {
    return [];
  }
}

export async function getTemplateByIdOrSlug(db, idOrSlug) {
  const clean = String(idOrSlug || '').trim();
  if (!clean) return null;
  try {
    const row = await db
      .prepare('SELECT * FROM wedding_templates WHERE id = ? OR slug = ? LIMIT 1')
      .bind(clean.toUpperCase(), normalizeSlug(clean))
      .first();
    return row ? mapTemplateRow(row) : null;
  } catch {
    return null;
  }
}

export async function createTemplate(db, body) {
  const next = sanitizeTemplatePayload(body);
  const exists = await db
    .prepare('SELECT id FROM wedding_templates WHERE id = ? OR slug = ?')
    .bind(next.id, next.slug)
    .first();
  if (exists) {
    const err = new Error(`Template "${next.id}" atau slug "${next.slug}" sudah wujud.`);
    err.statusCode = 409;
    throw err;
  }

  await db
    .prepare(
      `INSERT INTO wedding_templates (
        id, slug, name, category, description, cover_image_path, preview_image_path,
        design_config_json, animation_config_json, demo_data_json,
        status, sort_order, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      next.id,
      next.slug,
      next.name,
      next.category,
      next.description,
      next.coverImagePath,
      next.previewImagePath,
      JSON.stringify(next.designConfig),
      JSON.stringify(next.animationConfig),
      JSON.stringify(next.demoData),
      next.status,
      next.sortOrder,
      next.createdAt,
      next.updatedAt
    )
    .run();

  return next;
}

export async function updateTemplate(db, id, body) {
  const existing = await getTemplateByIdOrSlug(db, id);
  if (!existing) return null;
  const next = sanitizeTemplatePayload(body, existing);

  await db
    .prepare(
      `UPDATE wedding_templates SET
        slug = ?, name = ?, category = ?, description = ?,
        cover_image_path = ?, preview_image_path = ?,
        design_config_json = ?, animation_config_json = ?, demo_data_json = ?,
        status = ?, sort_order = ?, updated_at = ?
      WHERE id = ?`
    )
    .bind(
      next.slug,
      next.name,
      next.category,
      next.description,
      next.coverImagePath,
      next.previewImagePath,
      JSON.stringify(next.designConfig),
      JSON.stringify(next.animationConfig),
      JSON.stringify(next.demoData),
      next.status,
      next.sortOrder,
      next.updatedAt,
      existing.id
    )
    .run();

  return next;
}

export async function deleteTemplate(db, id) {
  const res = await db
    .prepare('DELETE FROM wedding_templates WHERE id = ?')
    .bind(String(id || '').trim().toUpperCase())
    .run();
  return (res?.meta?.changes || 0) > 0;
}
