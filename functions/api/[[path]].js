import {
  createSessionToken,
  extractBearerToken,
  isUsingDefaultPassword,
  verifyAdminPassword,
  verifySessionToken,
} from '../_lib/auth.js';
import {
  addWish,
  buildRsvpCsv,
  createTemplate,
  createWedding,
  deleteTemplate,
  deleteWedding,
  deleteWish,
  getTemplateByIdOrSlug,
  getWeddingBySlug,
  listTemplates,
  listWeddings,
  normalizeSlug,
  updateTemplate,
  updateWedding,
} from '../_lib/db.js';

const MAX_AUDIO_BYTES = 15 * 1024 * 1024;

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    },
  });
}

function sanitizeText(value, maxLen = 200) {
  return String(value || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

async function readJsonBody(request) {
  const text = (await request.text()).trim();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    const err = new Error('Format JSON tidak sah.');
    err.statusCode = 400;
    throw err;
  }
}

function isLikelyMp3(bytes) {
  if (!bytes || bytes.length < 4) return false;
  if (bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) return true;
  if (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0) return true;
  const limit = Math.min(bytes.length - 2, 1024);
  for (let i = 0; i < limit; i += 1) {
    if (bytes[i] === 0x49 && bytes[i + 1] === 0x44 && bytes[i + 2] === 0x33) return true;
    if (bytes[i] === 0xff && (bytes[i + 1] & 0xe0) === 0xe0) return true;
  }
  return false;
}

function summarizeWedding(w) {
  const wishes = Array.isArray(w.wishes) ? w.wishes : [];
  const attendingCount = wishes
    .filter((item) => item.attendance === 'Hadir')
    .reduce((sum, item) => sum + Number(item.guests || 1), 0);
  const notAttendingCount = wishes.filter((item) => item.attendance !== 'Hadir').length;

  return {
    slug: w.slug,
    templateId: w.templateId,
    themeName: w.themeName,
    themeStyle: w.themeStyle,
    themeAccent: w.themeAccent,
    badge: w.badge,
    featuredOnHome: Boolean(w.featuredOnHome),
    eventTitle: w.eventTitle,
    groomShort: w.groomShort,
    brideShort: w.brideShort,
    dateText: w.dateText,
    venueName: w.venueName,
    musicUrl: w.musicUrl || '',
    musicTitle: w.musicTitle || 'Satu Shaf Dibelakangku',
    wishCount: wishes.length,
    attendingCount,
    notAttendingCount,
  };
}

async function requireAdmin(request, url, env) {
  const token = extractBearerToken(request, url);
  const valid = await verifySessionToken(token, env);
  if (!valid) {
    return jsonResponse({ error: 'Akses tidak dibenarkan. Sila log masuk semula.' }, 401);
  }
  return null;
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const pathname = url.pathname;
  const method = request.method || 'GET';

  try {
    // Admin: login (works even before DB binding check so admin sees clear diagnostics)
    if (method === 'POST' && pathname === '/api/admin/login') {
      const body = await readJsonBody(request);
      if (!verifyAdminPassword(body.password, env)) {
        return jsonResponse({ error: 'Kata laluan admin tidak tepat.' }, 401);
      }
      const token = await createSessionToken(env);
      return jsonResponse({
        token,
        usingDefaultPassword: isUsingDefaultPassword(env),
      });
    }

    // Admin: check session
    if (method === 'GET' && pathname === '/api/admin/me') {
      const unauthorized = await requireAdmin(request, url, env);
      if (unauthorized) return unauthorized;
      return jsonResponse({
        authenticated: true,
        usingDefaultPassword: isUsingDefaultPassword(env),
        storage: 'Cloudflare D1 + R2',
      });
    }

    // Admin: upload MP3 audio file to Cloudflare R2
    if (method === 'POST' && pathname === '/api/admin/upload-audio') {
      const unauthorized = await requireAdmin(request, url, env);
      if (unauthorized) return unauthorized;

      if (!env.MEDIA_BUCKET) {
        return jsonResponse(
          {
            error:
              'Binding R2 "MEDIA_BUCKET" belum dikonfigurasi di Cloudflare Pages Settings -> Bindings.',
          },
          503
        );
      }

      const rawHeaderName = String(
        request.headers.get('x-file-name') || url.searchParams.get('filename') || 'lagu-kad.mp3'
      );
      let decodedName = rawHeaderName;
      try {
        decodedName = decodeURIComponent(rawHeaderName);
      } catch {
        decodedName = rawHeaderName;
      }

      if (!decodedName.toLowerCase().endsWith('.mp3')) {
        return jsonResponse({ error: 'Hanya fail format .mp3 dibenarkan.' }, 400);
      }

      const contentLen = Number(request.headers.get('content-length') || 0);
      if (contentLen > MAX_AUDIO_BYTES) {
        return jsonResponse({ error: 'Saiz fail terlalu besar (maksimum 15MB).' }, 413);
      }

      const arrayBuf = await request.arrayBuffer();
      const bytes = new Uint8Array(arrayBuf);
      if (!bytes.length) {
        return jsonResponse({ error: 'Fail audio kosong.' }, 400);
      }
      if (bytes.length > MAX_AUDIO_BYTES) {
        return jsonResponse({ error: 'Saiz fail terlalu besar (maksimum 15MB).' }, 413);
      }
      if (!isLikelyMp3(bytes)) {
        return jsonResponse({ error: 'Fail tidak sah. Sila muat naik fail MP3 yang sah.' }, 400);
      }

      const rawStem = decodedName.replace(/^.*[\\/]/, '').replace(/\.[^.]+$/, '');
      const safeStem =
        rawStem
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
          .slice(0, 48) || 'lagu-kad';
      const storedName = `${safeStem}-${Date.now()}.mp3`;

      await env.MEDIA_BUCKET.put(`audio/${storedName}`, bytes, {
        httpMetadata: {
          contentType: 'audio/mpeg',
          cacheControl: 'public, max-age=31536000, immutable',
        },
      });

      const niceTitle =
        rawStem.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim() || 'Lagu Majlis';

      return jsonResponse(
        {
          musicUrl: `/uploads/audio/${storedName}`,
          musicTitle: niceTitle.slice(0, 120),
          size: bytes.length,
        },
        201
      );
    }

    // All remaining endpoints require Cloudflare D1 binding
    if (!env.DB) {
      return jsonResponse(
        { error: 'Binding D1 "DB" belum dikonfigurasi di Cloudflare Pages Settings -> Bindings.' },
        503
      );
    }

    // Public: list active wedding templates from D1
    if (method === 'GET' && pathname === '/api/templates') {
      const templates = await listTemplates(env.DB, { includeInactive: false });
      return jsonResponse({ templates });
    }

    // Public: get single template by ID or slug
    const publicTplMatch = pathname.match(/^\/api\/templates\/([a-zA-Z0-9_-]+)$/);
    if (method === 'GET' && publicTplMatch) {
      const template = await getTemplateByIdOrSlug(env.DB, publicTplMatch[1]);
      if (!template) {
        return jsonResponse({ error: 'Template tidak dijumpai.' }, 404);
      }
      return jsonResponse({ template });
    }

    // Admin: list all templates (active & inactive)
    if (method === 'GET' && pathname === '/api/admin/templates') {
      const unauthorized = await requireAdmin(request, url, env);
      if (unauthorized) return unauthorized;
      const templates = await listTemplates(env.DB, { includeInactive: true });
      return jsonResponse({ templates });
    }

    // Admin: create template
    if (method === 'POST' && pathname === '/api/admin/templates') {
      const unauthorized = await requireAdmin(request, url, env);
      if (unauthorized) return unauthorized;
      const body = await readJsonBody(request);
      const created = await createTemplate(env.DB, body);
      return jsonResponse({ template: created }, 201);
    }

    // Admin: update or delete template
    const adminTplMatch = pathname.match(/^\/api\/admin\/templates\/([a-zA-Z0-9_-]+)$/);
    if (adminTplMatch && (method === 'PUT' || method === 'DELETE')) {
      const unauthorized = await requireAdmin(request, url, env);
      if (unauthorized) return unauthorized;
      const tplId = adminTplMatch[1];

      if (method === 'PUT') {
        const body = await readJsonBody(request);
        const updated = await updateTemplate(env.DB, tplId, body);
        if (!updated) {
          return jsonResponse({ error: 'Template tidak dijumpai.' }, 404);
        }
        return jsonResponse({ template: updated });
      }

      if (method === 'DELETE') {
        const removed = await deleteTemplate(env.DB, tplId);
        if (!removed) {
          return jsonResponse({ error: 'Template tidak dijumpai.' }, 404);
        }
        return jsonResponse({ deleted: true });
      }
    }

    // Public: list summarized weddings
    if (method === 'GET' && pathname === '/api/weddings') {
      const weddings = await listWeddings(env.DB);
      return jsonResponse({ weddings: weddings.map(summarizeWedding) });
    }

    // Public: get custom Latest Collections template IDs curated by Admin
    if (method === 'GET' && pathname === '/api/settings/latest-collections') {
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS site_settings (
          key TEXT PRIMARY KEY,
          value_json TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )`
      ).run();
      const row = await env.DB.prepare(
        'SELECT value_json, updated_at FROM site_settings WHERE key = ?'
      )
        .bind('latest_collection_ids')
        .first();
      let templateIds = [];
      if (row?.value_json) {
        try {
          const parsed = JSON.parse(row.value_json);
          if (Array.isArray(parsed)) {
            templateIds = parsed.map((id) => String(id).trim().toUpperCase()).filter(Boolean);
          }
        } catch {
          templateIds = [];
        }
      }
      return jsonResponse({ templateIds, updatedAt: row?.updated_at || null });
    }

    // Admin: save custom Latest Collections template IDs
    if (method === 'PUT' && pathname === '/api/admin/settings/latest-collections') {
      const unauthorized = await requireAdmin(request, url, env);
      if (unauthorized) return unauthorized;
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS site_settings (
          key TEXT PRIMARY KEY,
          value_json TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )`
      ).run();
      const body = await readJsonBody(request);
      const rawIds = Array.isArray(body.templateIds) ? body.templateIds : [];
      const seen = new Set();
      const templateIds = [];
      for (const raw of rawIds) {
        const clean = String(raw || '').trim().toUpperCase();
        if (clean && !seen.has(clean)) {
          seen.add(clean);
          templateIds.push(clean);
        }
      }
      const now = new Date().toISOString();
      await env.DB.prepare(
        'INSERT OR REPLACE INTO site_settings (key, value_json, updated_at) VALUES (?, ?, ?)'
      )
        .bind('latest_collection_ids', JSON.stringify(templateIds), now)
        .run();
      return jsonResponse({ templateIds, updatedAt: now });
    }

    // Public: get single wedding by slug (strip guest PII phone numbers from public wishes)
    const publicWeddingMatch = pathname.match(/^\/api\/weddings\/([a-zA-Z0-9-]+)$/);
    if (method === 'GET' && publicWeddingMatch) {
      const slug = normalizeSlug(publicWeddingMatch[1]);
      const wedding = await getWeddingBySlug(env.DB, slug);
      if (!wedding) {
        return jsonResponse({ error: 'Kad jemputan tidak dijumpai.' }, 404);
      }
      const publicWedding = {
        ...wedding,
        wishes: Array.isArray(wedding.wishes)
          ? wedding.wishes.map(({ phone: _redacted, ...rest }) => rest)
          : [],
      };
      return jsonResponse({ wedding: publicWedding });
    }

    // Public: submit guest RSVP & wish
    const publicWishMatch = pathname.match(/^\/api\/weddings\/([a-zA-Z0-9-]+)\/wishes$/);
    if (method === 'POST' && publicWishMatch) {
      const slug = normalizeSlug(publicWishMatch[1]);
      const body = await readJsonBody(request);
      const name = sanitizeText(body.name, 80);
      const phone = sanitizeText(body.phone, 32);
      const attendance = body.attendance === 'Tidak Dapat Hadir' ? 'Tidak Dapat Hadir' : 'Hadir';
      const guests =
        attendance === 'Hadir' ? Math.max(1, Math.min(20, Number(body.guests || 1))) : 0;
      const message = sanitizeText(body.message, 600);

      if (!name) {
        return jsonResponse({ error: 'Sila masukkan nama anda.' }, 400);
      }

      const result = await addWish(env.DB, slug, {
        name,
        phone,
        attendance,
        guests,
        message,
      });

      if (!result) {
        return jsonResponse({ error: 'Kad jemputan tidak dijumpai.' }, 404);
      }
      const safeWish = result.wish
        ? (({ phone: _redacted, ...rest }) => rest)(result.wish)
        : result.wish;
      return jsonResponse({ ...result, wish: safeWish }, 201);
    }

    // Admin: list all weddings with full details
    if (method === 'GET' && pathname === '/api/admin/weddings') {
      const unauthorized = await requireAdmin(request, url, env);
      if (unauthorized) return unauthorized;
      const weddings = await listWeddings(env.DB);
      return jsonResponse({
        weddings,
        usingDefaultPassword: isUsingDefaultPassword(env),
      });
    }

    // Admin: create new wedding card
    if (method === 'POST' && pathname === '/api/admin/weddings') {
      const unauthorized = await requireAdmin(request, url, env);
      if (unauthorized) return unauthorized;
      const body = await readJsonBody(request);
      const created = await createWedding(env.DB, body);
      return jsonResponse({ wedding: created }, 201);
    }

    // Admin: update or delete wedding card
    const adminWeddingMatch = pathname.match(/^\/api\/admin\/weddings\/([a-zA-Z0-9-]+)$/);
    if (adminWeddingMatch && (method === 'PUT' || method === 'DELETE')) {
      const unauthorized = await requireAdmin(request, url, env);
      if (unauthorized) return unauthorized;
      const slug = normalizeSlug(adminWeddingMatch[1]);

      if (method === 'PUT') {
        const body = await readJsonBody(request);
        const updated = await updateWedding(env.DB, slug, body);
        if (!updated) {
          return jsonResponse({ error: 'Kad tidak dijumpai.' }, 404);
        }
        return jsonResponse({ wedding: updated });
      }

      if (method === 'DELETE') {
        const removed = await deleteWedding(env.DB, slug);
        if (!removed) {
          return jsonResponse({ error: 'Kad tidak dijumpai.' }, 404);
        }
        return jsonResponse({ deleted: true });
      }
    }

    // Admin: delete specific RSVP/wish
    const adminWishDeleteMatch = pathname.match(
      /^\/api\/admin\/weddings\/([a-zA-Z0-9-]+)\/wishes\/([a-zA-Z0-9_-]+)$/
    );
    if (method === 'DELETE' && adminWishDeleteMatch) {
      const unauthorized = await requireAdmin(request, url, env);
      if (unauthorized) return unauthorized;
      const slug = normalizeSlug(adminWishDeleteMatch[1]);
      const wishId = adminWishDeleteMatch[2];

      const updatedWishes = await deleteWish(env.DB, slug, wishId);
      if (!updatedWishes) {
        return jsonResponse({ error: 'Kad tidak dijumpai.' }, 404);
      }
      return jsonResponse({ wishes: updatedWishes });
    }

    // Admin: export RSVPs as CSV
    const adminExportMatch = pathname.match(
      /^\/api\/admin\/weddings\/([a-zA-Z0-9-]+)\/export\.csv$/
    );
    if (method === 'GET' && adminExportMatch) {
      const unauthorized = await requireAdmin(request, url, env);
      if (unauthorized) return unauthorized;
      const slug = normalizeSlug(adminExportMatch[1]);
      const wedding = await getWeddingBySlug(env.DB, slug);
      if (!wedding) {
        return jsonResponse({ error: 'Kad tidak dijumpai.' }, 404);
      }
      const csv = buildRsvpCsv(wedding);
      return new Response(csv, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="rsvp-${slug}.csv"`,
          'Cache-Control': 'no-store',
        },
      });
    }

    return jsonResponse({ error: 'Endpoint API tidak dijumpai.' }, 404);
  } catch (err) {
    const status = err?.statusCode || 400;
    return jsonResponse({ error: err?.message || 'Ralat pelayan dalaman.' }, status);
  }
}
