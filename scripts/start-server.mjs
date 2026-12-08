import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DATA_DIR,
  DB_PATH,
  buildRsvpCsv,
  mutateDb,
  normalizeSlug,
  readDb,
  sanitizeWeddingPayload,
} from '../server/db.mjs';
import {
  createSessionToken,
  extractBearerToken,
  isUsingDefaultPassword,
  verifyAdminPassword,
  verifySessionToken,
} from '../server/auth.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '0.0.0.0';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
};

function sendJson(res, statusCode, data) {
  const payload = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(payload);
}

async function readJsonBody(req, maxBytes = 512 * 1024) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) {
      throw new Error('Saiz permintaan melebihi had dibenarkan.');
    }
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error('Format JSON tidak sah.');
  }
}

function summarizeWedding(w) {
  const wishes = Array.isArray(w.wishes) ? w.wishes : [];
  const attendingCount = wishes
    .filter((item) => item.attendance === 'Hadir')
    .reduce((sum, item) => sum + Number(item.guests || 1), 0);
  const notAttendingCount = wishes.filter((item) => item.attendance !== 'Hadir').length;

  return {
    slug: w.slug,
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
    wishCount: wishes.length,
    attendingCount,
    notAttendingCount,
  };
}

function requireAdmin(req, res, url) {
  const token = extractBearerToken(req, url);
  if (!verifySessionToken(token)) {
    sendJson(res, 401, { error: 'Sesi admin tidak sah atau telah tamat. Sila log masuk semula.' });
    return false;
  }
  return true;
}

async function handleApi(req, res, url) {
  const { pathname } = url;
  const method = req.method || 'GET';

  if (method === 'GET' && pathname === '/api/health') {
    const db = await readDb();
    return sendJson(res, 200, {
      ok: true,
      cards: db.weddings.length,
      dataDir: DATA_DIR,
    });
  }

  // Public: list featured weddings for marketplace homepage
  if (method === 'GET' && pathname === '/api/weddings') {
    const db = await readDb();
    const featured = db.weddings.filter((w) => w.featuredOnHome !== false).map(summarizeWedding);
    return sendJson(res, 200, { weddings: featured });
  }

  // Public: get single wedding + wishes
  const singleWeddingMatch = pathname.match(/^\/api\/weddings\/([a-zA-Z0-9-]+)$/);
  if (method === 'GET' && singleWeddingMatch) {
    const slug = normalizeSlug(singleWeddingMatch[1]);
    const db = await readDb();
    const wedding = db.weddings.find((w) => w.slug === slug);
    if (!wedding) {
      return sendJson(res, 404, { error: 'Kad jemputan tidak dijumpai.' });
    }
    return sendJson(res, 200, { wedding });
  }

  // Public: submit RSVP & wish for a wedding
  const wishPostMatch = pathname.match(/^\/api\/weddings\/([a-zA-Z0-9-]+)\/wishes$/);
  if (method === 'POST' && wishPostMatch) {
    const slug = normalizeSlug(wishPostMatch[1]);
    const body = await readJsonBody(req);
    const name = String(body.name || '').trim().slice(0, 80);
    const phone = String(body.phone || '').trim().slice(0, 30);
    const message = String(body.message || '').trim().slice(0, 500);
    const attendance = body.attendance === 'Tidak Dapat Hadir' ? 'Tidak Dapat Hadir' : 'Hadir';
    const guestsRaw = Number(body.guests || 1);
    const guests = attendance === 'Hadir' ? Math.min(20, Math.max(1, Math.round(guestsRaw))) : 0;

    if (!name) {
      return sendJson(res, 400, { error: 'Nama tetamu diperlukan.' });
    }

    const result = await mutateDb((db) => {
      const wedding = db.weddings.find((w) => w.slug === slug);
      if (!wedding) return null;
      const newWish = {
        id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name,
        phone,
        attendance,
        guests,
        message,
        createdAt: new Date().toISOString(),
      };
      wedding.wishes = [newWish, ...(wedding.wishes || [])];
      return { wish: newWish, wishes: wedding.wishes };
    });

    if (!result) {
      return sendJson(res, 404, { error: 'Kad jemputan tidak dijumpai.' });
    }
    return sendJson(res, 201, result);
  }

  // Admin: login
  if (method === 'POST' && pathname === '/api/admin/login') {
    const body = await readJsonBody(req);
    if (!verifyAdminPassword(body.password)) {
      return sendJson(res, 401, { error: 'Kata laluan admin tidak tepat.' });
    }
    const token = createSessionToken();
    return sendJson(res, 200, {
      token,
      usingDefaultPassword: isUsingDefaultPassword(),
    });
  }

  // Admin: check session
  if (method === 'GET' && pathname === '/api/admin/me') {
    if (!requireAdmin(req, res, url)) return;
    return sendJson(res, 200, {
      authenticated: true,
      usingDefaultPassword: isUsingDefaultPassword(),
      dbPath: DB_PATH,
    });
  }

  // Admin: list all weddings with full details
  if (method === 'GET' && pathname === '/api/admin/weddings') {
    if (!requireAdmin(req, res, url)) return;
    const db = await readDb();
    return sendJson(res, 200, {
      weddings: db.weddings,
      usingDefaultPassword: isUsingDefaultPassword(),
    });
  }

  // Admin: create a new wedding card
  if (method === 'POST' && pathname === '/api/admin/weddings') {
    if (!requireAdmin(req, res, url)) return;
    const body = await readJsonBody(req);
    const created = await mutateDb((db) => {
      const next = sanitizeWeddingPayload(body);
      if (db.weddings.some((w) => w.slug === next.slug)) {
        const err = new Error(`Slug "/w/${next.slug}" sudah wujud. Sila guna slug lain.`);
        err.statusCode = 409;
        throw err;
      }
      db.weddings.unshift(next);
      return next;
    });
    return sendJson(res, 201, { wedding: created });
  }

  // Admin: update or delete a wedding card
  const adminWeddingMatch = pathname.match(/^\/api\/admin\/weddings\/([a-zA-Z0-9-]+)$/);
  if (adminWeddingMatch && (method === 'PUT' || method === 'DELETE')) {
    if (!requireAdmin(req, res, url)) return;
    const slug = normalizeSlug(adminWeddingMatch[1]);

    if (method === 'PUT') {
      const body = await readJsonBody(req);
      const updated = await mutateDb((db) => {
        const idx = db.weddings.findIndex((w) => w.slug === slug);
        if (idx === -1) return null;
        const next = sanitizeWeddingPayload(body, db.weddings[idx]);
        db.weddings[idx] = next;
        return next;
      });
      if (!updated) {
        return sendJson(res, 404, { error: 'Kad tidak dijumpai.' });
      }
      return sendJson(res, 200, { wedding: updated });
    }

    if (method === 'DELETE') {
      const removed = await mutateDb((db) => {
        const idx = db.weddings.findIndex((w) => w.slug === slug);
        if (idx === -1) return false;
        db.weddings.splice(idx, 1);
        return true;
      });
      if (!removed) {
        return sendJson(res, 404, { error: 'Kad tidak dijumpai.' });
      }
      return sendJson(res, 200, { deleted: true });
    }
  }

  // Admin: delete a specific RSVP/wish
  const adminWishDeleteMatch = pathname.match(
    /^\/api\/admin\/weddings\/([a-zA-Z0-9-]+)\/wishes\/([a-zA-Z0-9_-]+)$/
  );
  if (method === 'DELETE' && adminWishDeleteMatch) {
    if (!requireAdmin(req, res, url)) return;
    const slug = normalizeSlug(adminWishDeleteMatch[1]);
    const wishId = adminWishDeleteMatch[2];

    const updatedWishes = await mutateDb((db) => {
      const wedding = db.weddings.find((w) => w.slug === slug);
      if (!wedding) return null;
      wedding.wishes = (wedding.wishes || []).filter((w) => w.id !== wishId);
      return wedding.wishes;
    });

    if (!updatedWishes) {
      return sendJson(res, 404, { error: 'Kad tidak dijumpai.' });
    }
    return sendJson(res, 200, { wishes: updatedWishes });
  }

  // Admin: export RSVPs as CSV
  const adminExportMatch = pathname.match(/^\/api\/admin\/weddings\/([a-zA-Z0-9-]+)\/export\.csv$/);
  if (method === 'GET' && adminExportMatch) {
    if (!requireAdmin(req, res, url)) return;
    const slug = normalizeSlug(adminExportMatch[1]);
    const db = await readDb();
    const wedding = db.weddings.find((w) => w.slug === slug);
    if (!wedding) {
      return sendJson(res, 404, { error: 'Kad tidak dijumpai.' });
    }
    const csv = buildRsvpCsv(wedding);
    res.writeHead(200, {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="rsvp-${slug}.csv"`,
      'Cache-Control': 'no-store',
    });
    res.end(csv);
    return;
  }

  return sendJson(res, 404, { error: 'Endpoint API tidak dijumpai.' });
}

async function serveStatic(req, res, url) {
  let reqPath = decodeURIComponent(url.pathname);
  if (reqPath === '/') reqPath = '/index.html';

  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(DIST_DIR, safePath);

  if (!filePath.startsWith(DIST_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  let stat = null;
  try {
    stat = await fs.stat(filePath);
  } catch {
    stat = null;
  }

  // SPA fallback: any unknown non-file route returns dist/index.html
  if (!stat || stat.isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  try {
    const content = await fs.readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const cacheControl = filePath.includes(`${path.sep}assets${path.sep}`)
      ? 'public, max-age=31536000, immutable'
      : 'no-cache';
    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
    });
    res.end(content);
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Folder dist/ belum dibina. Sila jalankan "npm run build" dahulu.');
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    if (url.pathname.startsWith('/api/')) {
      await handleApi(req, res, url);
      return;
    }
    await serveStatic(req, res, url);
  } catch (err) {
    const status = err?.statusCode || 400;
    if (!res.headersSent) {
      sendJson(res, status, { error: err?.message || 'Ralat pelayan dalaman.' });
    }
  }
});

// Initialize DB file on boot
readDb()
  .then(() => {
    server.listen(PORT, HOST, () => {
      console.log(`JomKahwin MuxxDev server berjalan di http://${HOST}:${PORT}`);
      console.log(`Pangkalan data JSON: ${DB_PATH}`);
      if (isUsingDefaultPassword()) {
        console.log(
          '[AMARAN] ADMIN_PASSWORD belum ditetapkan. Menggunakan kata laluan lalai. Sila tetapkan ADMIN_PASSWORD dalam Environment Variables Homedroid.'
        );
      }
    });
  })
  .catch((err) => {
    console.error('Gagal memulakan pangkalan data:', err);
    process.exit(1);
  });

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
  });
}
