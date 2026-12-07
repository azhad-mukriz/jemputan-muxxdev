import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

export const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(ROOT_DIR, 'data');
export const DB_PATH = path.join(DATA_DIR, 'db.json');

const SEED_WEDDINGS = [
  {
    slug: 'aiman-nurul',
    themeName: 'Botanical Garden Arch',
    themeStyle: 'Floral Watercolor • Hijau Zaitun & Krim',
    themeAccent: '#5b6231',
    badge: 'Demo Utama',
    featuredOnHome: true,
    eventTitle: 'Walimatul Urus',
    groomShort: 'Aiman',
    brideShort: 'Nurul',
    groomFull: 'Muhammad Aiman Hakim bin Razak',
    brideFull: 'Nurul Syafiqah binti Mohd Salleh',
    hosts: 'Hj. Razak Bin Abdullah & Hjh. Aminah Binti Ismail',
    greeting:
      "Dengan penuh kesyukuran, kami menjemput Dato' | Datin | Tuan | Puan | Encik | Cik ke majlis perkahwinan anakanda kami",
    isoDate: '2027-08-21T11:30:00+08:00',
    dateText: 'Sabtu, 21 Ogos 2027',
    hijriText: '18 Rabiulawal 1449H',
    timeText: '11:30 Pagi – 4:00 Petang',
    venueName: 'Dewan Seri Astana',
    venueAddress: 'Presint 3, 62100 Wilayah Persekutuan Putrajaya',
    googleMapsUrl: 'https://maps.google.com/?q=Putrajaya+Malaysia',
    wazeUrl: 'https://waze.com/ul?q=Putrajaya+Malaysia',
    schedule: [
      { time: '11:30 pagi - 4:00 petang', title: 'Jamuan Makan' },
      { time: '12:30 tengah hari', title: 'Ketibaan Pengantin' },
    ],
    contacts: [
      { name: 'Hj. Razak (Ayah)', phone: '+60123456789' },
      { name: 'Hjh. Aminah (Mak)', phone: '+60123456780' },
      { name: 'Aiman (Pengantin)', phone: '+60198765432' },
    ],
    giftBank: {
      bank: 'Maybank Islamic',
      accountName: 'Muhammad Aiman Hakim',
      accountNumber: '1642 0198 4421',
    },
    createdAt: '2026-12-07T00:00:00.000Z',
    wishes: [
      {
        id: 'w1',
        name: 'Farah & Amirul',
        attendance: 'Hadir',
        guests: 2,
        message:
          'Tahniah Aiman & Nurul! Semoga ikatan perkahwinan berkekalan hingga ke Jannah.',
        createdAt: '2026-12-05T08:00:00.000Z',
      },
      {
        id: 'w2',
        name: 'Hafizuddin',
        attendance: 'Hadir',
        guests: 3,
        message: 'Selamat pengantin baru bro! Insya-Allah sampai awal dengan keluarga.',
        createdAt: '2026-12-06T12:30:00.000Z',
      },
    ],
  },
  {
    slug: 'danish-aisyah',
    themeName: 'Rosewood Minimalist',
    themeStyle: 'Minimalis • Krim Hangat & Gangsa',
    themeAccent: '#7a3e48',
    badge: 'Tema Baru',
    featuredOnHome: true,
    eventTitle: 'Majlis Resepsi',
    groomShort: 'Danish',
    brideShort: 'Aisyah',
    groomFull: 'Ahmad Danish Irfan bin Kamarul',
    brideFull: 'Siti Aisyah Humaira binti Zainal',
    hosts: 'Encik Kamarul Zaman & Puan Mariam binti Hassan',
    greeting:
      'Assalamualaikum Warahmatullahi Wabarakatuh. Kami dengan penuh sukacita mempersilakan anda untuk turut serta meraikan hari bahagia pasangan mempelai.',
    isoDate: '2027-09-12T12:00:00+08:00',
    dateText: 'Ahad, 12 September 2027',
    hijriText: '10 Rabiulakhir 1449H',
    timeText: '12:00 Tengah Hari – 4:30 Petang',
    venueName: 'Glasshouse Seputeh, Kuala Lumpur',
    venueAddress: '17 Lorong Syed Putra Kiri, Taman Seputeh, 50460 Kuala Lumpur',
    googleMapsUrl: 'https://maps.google.com/?q=Glasshouse+Seputeh+Kuala+Lumpur',
    wazeUrl: 'https://waze.com/ul?q=Glasshouse+Seputeh+Kuala+Lumpur',
    schedule: [
      { time: '12:00 Tengah Hari', title: 'Ketibaan Tetamu & Jamuan' },
      { time: '1:00 Petang', title: 'Perarakan Masuk Pengantin' },
      { time: '2:00 Petang', title: 'Sesi Memotong Kek & Fotografi' },
      { time: '4:30 Petang', title: 'Majlis Tamat' },
    ],
    contacts: [
      { name: 'En. Kamarul (Bapa)', phone: '+60132223344' },
      { name: 'Danish (Pengantin)', phone: '+60175556677' },
    ],
    giftBank: {
      bank: 'CIMB Islamic',
      accountName: 'Ahmad Danish Irfan',
      accountNumber: '7621 8830 1190',
    },
    createdAt: '2026-12-07T00:00:00.000Z',
    wishes: [
      {
        id: 'w3',
        name: 'Nadia Rahman',
        attendance: 'Hadir',
        guests: 2,
        message: 'Barakallahu lakuma! Tak sabar nak jumpa korang di Glasshouse.',
        createdAt: '2026-12-04T09:15:00.000Z',
      },
    ],
  },
  {
    slug: 'haziq-hana',
    themeName: 'Burgundy Velvet Editorial',
    themeStyle: 'Luxury Classic • Crimson & Ivory',
    themeAccent: '#7c0a21',
    badge: 'New Arrival',
    featuredOnHome: true,
    eventTitle: 'Walimatul Urus',
    groomShort: 'Haziq',
    brideShort: 'Hana',
    groomFull: 'Muhammad Haziq Danial bin Azman',
    brideFull: 'Hana Sofia binti Datuk Roslan',
    hosts: 'Encik Azman bin Hashim & Puan Salmah binti Karim',
    greeting:
      'Dengan penuh rasa kesyukuran dan hormat, kami mempersilakan Dato’ / Datin / Tuan / Puan / Encik / Cik sekeluarga ke majlis persandingan anakanda kami.',
    isoDate: '2027-10-23T11:30:00+08:00',
    dateText: 'Sabtu, 23 Oktober 2027',
    hijriText: '22 Jamadilawal 1449H',
    timeText: '11:30 Pagi – 4:00 Petang',
    venueName: 'The Majestic Hotel, Kuala Lumpur',
    venueAddress: '5 Jalan Sultan Hishamuddin, Tasik Perdana, 50000 Kuala Lumpur',
    googleMapsUrl: 'https://maps.google.com/?q=The+Majestic+Hotel+Kuala+Lumpur',
    wazeUrl: 'https://waze.com/ul?q=The+Majestic+Hotel+Kuala+Lumpur',
    schedule: [
      { time: '11:30 Pagi', title: 'Ketibaan Tetamu & Jamuan Makan' },
      { time: '12:45 Tengah Hari', title: 'Perarakan Masuk Pengantin & Doa' },
      { time: '2:00 Petang', title: 'Sesi Fotografi Keluarga & Tetamu' },
      { time: '4:00 Petang', title: 'Majlis Bersurai' },
    ],
    contacts: [
      { name: 'En. Azman (Bapa)', phone: '+60123456789' },
      { name: 'Haziq (Pengantin)', phone: '+60198765432' },
    ],
    giftBank: {
      bank: 'Maybank Islamic',
      accountName: 'Muhammad Haziq Danial',
      accountNumber: '5621 4409 8821',
    },
    createdAt: '2026-12-07T00:00:00.000Z',
    wishes: [
      {
        id: 'w4',
        name: 'Syafiq & Liyana',
        attendance: 'Hadir',
        guests: 2,
        message:
          'Selamat pengantin baru Haziq & Hana! Semoga sentiasa dilimpahi rahmat dan kebahagiaan.',
        createdAt: '2026-12-07T01:00:00.000Z',
      },
    ],
  },
];

let writeQueue = Promise.resolve();

async function ensureDbFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DB_PATH);
  } catch {
    const initial = { weddings: SEED_WEDDINGS };
    await fs.writeFile(DB_PATH, JSON.stringify(initial, null, 2), 'utf8');
  }
}

export async function readDb() {
  await ensureDbFile();
  const raw = await fs.readFile(DB_PATH, 'utf8');
  const parsed = JSON.parse(raw);
  if (!parsed || !Array.isArray(parsed.weddings)) {
    return { weddings: structuredClone(SEED_WEDDINGS) };
  }
  return parsed;
}

export function mutateDb(updater) {
  const task = writeQueue.then(async () => {
    const db = await readDb();
    const result = await updater(db);
    const tmpPath = `${DB_PATH}.${process.pid}.${Date.now()}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(db, null, 2), 'utf8');
    await fs.rename(tmpPath, DB_PATH);
    return result;
  });
  writeQueue = task.catch(() => {});
  return task;
}

export function normalizeSlug(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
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

  return {
    slug,
    themeName: String(body.themeName || existing?.themeName || 'Emerald Ivory Classic').trim(),
    themeStyle: String(body.themeStyle || existing?.themeStyle || 'Klasik Moden').trim(),
    themeAccent: /^#[0-9a-fA-F]{6}$/.test(String(body.themeAccent || ''))
      ? String(body.themeAccent)
      : existing?.themeAccent || '#1f4e43',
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
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    wishes: existing?.wishes || [],
  };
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
  // UTF-8 BOM for clean Excel opening
  return `\uFEFF${csvLines.join('\r\n')}\r\n`;
}
