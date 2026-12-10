import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const TEMPLATES_SEED_PATH = path.join(__dirname, 'templates-seed.json');

export const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(ROOT_DIR, 'data');
export const DB_PATH = path.join(DATA_DIR, 'db.json');
export const AUDIO_UPLOAD_DIR = path.join(DATA_DIR, 'uploads', 'audio');

const SEED_WEDDINGS = [
  {
    templateId: 'WD001',
    slug: 'aiman-nurul',
    themeName: 'Elegant Beige',
    themeStyle: 'WD001 • Classic Double-Line Frame',
    themeAccent: '#9f7b4b',
    badge: 'WD001',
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
    templateId: 'WD002',
    slug: 'danish-aisyah',
    themeName: 'Sage Green',
    themeStyle: 'WD002 • Olive & Eucalyptus Botanical',
    themeAccent: '#567058',
    badge: 'WD002',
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
    templateId: 'WD003',
    slug: 'haziq-hana',
    themeName: 'Royal Gold',
    themeStyle: 'WD003 • Royal Arch & Shimmer Gold',
    themeAccent: '#b88b2e',
    badge: 'WD003',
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
  {
    templateId: 'WD004',
    slug: 'irfan-sofia',
    themeName: 'Romantic Pink',
    themeStyle: 'WD004 • Floating Rose Petals',
    themeAccent: '#b85d79',
    badge: 'WD004',
    featuredOnHome: true,
    eventTitle: 'Walimatul Urus',
    groomShort: 'Irfan',
    brideShort: 'Sofia',
    groomFull: 'Tengku Irfan Zaki bin Tengku Iskandar',
    brideFull: 'Puteri Sofia Adriana binti Megat Farouk',
    hosts: 'Tengku Iskandar & Che Puan Zaleha',
    greeting:
      'Dengan penuh kasih dan kesyukuran, kami mengundang anda untuk turut memeriahkan majlis perkahwinan penuh romantis anakanda tersayang kami.',
    isoDate: '2027-11-14T11:30:00+08:00',
    dateText: 'Ahad, 14 November 2027',
    hijriText: '14 Jamadilakhir 1449H',
    timeText: '11:30 Pagi – 4:30 Petang',
    venueName: 'Boathouse Ampang, Kuala Lumpur',
    venueAddress: 'Lorong Memanda 9, Taman Dato Ahmad Razali, 68000 Ampang',
    googleMapsUrl: 'https://maps.google.com/?q=Ampang+Kuala+Lumpur',
    wazeUrl: 'https://waze.com/ul?q=Ampang+Kuala+Lumpur',
    schedule: [
      { time: '11:30 Pagi', title: 'Ketibaan Tetamu & Jamuan' },
      { time: '1:00 Petang', title: 'Ketibaan Mempelai & Bacaan Doa' },
      { time: '2:15 Petang', title: 'Upacara Memotong Kek & Bergambar' },
      { time: '4:30 Petang', title: 'Majlis Bersurai' },
    ],
    contacts: [
      { name: 'Tengku Iskandar', phone: '+60123334455' },
      { name: 'Irfan (Pengantin)', phone: '+60197778899' },
    ],
    giftBank: {
      bank: 'RHB Islamic',
      accountName: 'Tengku Irfan Zaki',
      accountNumber: '2140 9981 3340',
    },
    createdAt: '2026-12-08T00:00:00.000Z',
    wishes: [
      {
        id: 'w5',
        name: 'Aina & Hakim',
        attendance: 'Hadir',
        guests: 2,
        message: 'Indahnya tema pink lembut! Semoga kekal bahagia hingga ke akhir hayat Irfan & Sofia.',
        createdAt: '2026-12-07T02:00:00.000Z',
      },
    ],
  },
  {
    templateId: 'WD005',
    slug: 'faris-amira',
    themeName: 'Minimalist',
    themeStyle: 'WD005 • Clean Editorial Typography',
    themeAccent: '#7c0a21',
    badge: 'WD005',
    featuredOnHome: true,
    eventTitle: 'Majlis Persandingan',
    groomShort: 'Faris',
    brideShort: 'Amira',
    groomFull: 'Faris Hakimi bin Dato’ Seri Othman',
    brideFull: 'Amira Natasha binti Prof. Dr. Mazlan',
    hosts: 'Dato’ Seri Othman & Datin Seri Rohaya',
    greeting:
      'Kehadiran serta doa restu Tuan/Puan amat kami hargai bagi menyempurnakan majlis penyatuan dua hati anakanda kami.',
    isoDate: '2027-12-04T12:00:00+08:00',
    dateText: 'Sabtu, 4 Disember 2027',
    hijriText: '5 Rejab 1449H',
    timeText: '12:00 Tengah Hari – 4:00 Petang',
    venueName: 'The RuMa Hotel & Residences, KL',
    venueAddress: '7 Jalan Kia Peng, 50450 Kuala Lumpur',
    googleMapsUrl: 'https://maps.google.com/?q=The+RuMa+Hotel+Kuala+Lumpur',
    wazeUrl: 'https://waze.com/ul?q=The+RuMa+Hotel+Kuala+Lumpur',
    schedule: [
      { time: '12:00 Tengah Hari', title: 'Ketibaan Tetamu & Minuman Selamat Datang' },
      { time: '1:00 Petang', title: 'Perarakan Pengantin & Jamuan' },
      { time: '2:30 Petang', title: 'Sesi Fotografi Editorial' },
      { time: '4:00 Petang', title: 'Majlis Selesai' },
    ],
    contacts: [
      { name: 'Urusetia Majlis', phone: '+60126667788' },
      { name: 'Faris (Pengantin)', phone: '+60195556644' },
    ],
    giftBank: {
      bank: 'Bank Islam',
      accountName: 'Faris Hakimi Othman',
      accountNumber: '1209 4451 8873',
    },
    createdAt: '2026-12-08T00:00:00.000Z',
    wishes: [
      {
        id: 'w6',
        name: 'Imran & Yasmin',
        attendance: 'Hadir',
        guests: 2,
        message: 'Minimalis dan sangat elegan! Jumpa korang di The RuMa nanti.',
        createdAt: '2026-12-07T03:00:00.000Z',
      },
    ],
  },
  {
    templateId: 'WD006',
    slug: 'luqman-nadia',
    themeName: 'Modern Islamic',
    themeStyle: 'WD006 • Geometric Star & Bismillah',
    themeAccent: '#1f5446',
    badge: 'WD006',
    featuredOnHome: true,
    eventTitle: 'Walimatul Urus',
    groomShort: 'Luqman',
    brideShort: 'Nadia',
    groomFull: 'Ustaz Luqman Hakim bin Hj. Sulaiman',
    brideFull: 'Nadia Husna binti Hj. Abdul Rahman',
    hosts: 'Hj. Sulaiman bin Omar & Hjh. Khadijah binti Musa',
    greeting:
      'Assalamualaikum Warahmatullahi Wabarakatuh. Dengan memohon rahmat dan keberkatan Allah SWT, kami mempersilakan anda ke majlis walimatulurus anakanda kami.',
    isoDate: '2027-12-19T11:00:00+08:00',
    dateText: 'Ahad, 19 Disember 2027',
    hijriText: '20 Rejab 1449H',
    timeText: '11:00 Pagi – 4:00 Petang',
    venueName: 'Dewan Perdana Masjid Putra, Putrajaya',
    venueAddress: 'Persiaran Persekutuan, Presint 1, 62502 Putrajaya',
    googleMapsUrl: 'https://maps.google.com/?q=Masjid+Putra+Putrajaya',
    wazeUrl: 'https://waze.com/ul?q=Masjid+Putra+Putrajaya',
    schedule: [
      { time: '11:00 Pagi', title: 'Ketibaan Tetamu & Jamuan Makan' },
      { time: '12:30 Tengah Hari', title: 'Ketibaan Pengantin & Bacaan Doa Selamat' },
      { time: '1:45 Petang', title: 'Sesi Ramah Mesra & Fotografi' },
      { time: '4:00 Petang', title: 'Majlis Bersurai' },
    ],
    contacts: [
      { name: 'Hj. Sulaiman (Bapa)', phone: '+60138889900' },
      { name: 'Luqman (Pengantin)', phone: '+60184445566' },
    ],
    giftBank: {
      bank: 'Bank Muamalat',
      accountName: 'Luqman Hakim Sulaiman',
      accountNumber: '1402 7789 0012',
    },
    createdAt: '2026-12-08T00:00:00.000Z',
    wishes: [
      {
        id: 'w7',
        name: 'Ustaz Ridzuan & Keluarga',
        attendance: 'Hadir',
        guests: 4,
        message: 'Barakallahu lakuma wa baraka alaikuma wa jamaa bainakuma fi khair. Insya-Allah kami hadir.',
        createdAt: '2026-12-07T04:00:00.000Z',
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

async function loadSeedTemplates() {
  try {
    const raw = await fs.readFile(TEMPLATES_SEED_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function readDb() {
  await ensureDbFile();
  const raw = await fs.readFile(DB_PATH, 'utf8');
  const parsed = JSON.parse(raw);
  const weddings = Array.isArray(parsed?.weddings)
    ? parsed.weddings
    : structuredClone(SEED_WEDDINGS);
  const templates = Array.isArray(parsed?.templates)
    ? parsed.templates
    : await loadSeedTemplates();
  return { weddings, templates };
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
    templateId: /^WD\d{3,}$/i.test(String(body.templateId || '').trim())
      ? String(body.templateId).trim().toUpperCase()
      : existing?.templateId || 'WD001',
    themeName: String(body.themeName || existing?.themeName || 'Elegant Beige').trim(),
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
    musicUrl:
      typeof body.musicUrl === 'string'
        ? body.musicUrl.trim().slice(0, 500)
        : existing?.musicUrl || '',
    musicTitle:
      typeof body.musicTitle === 'string'
        ? body.musicTitle.trim().slice(0, 120)
        : existing?.musicTitle || 'Satu Shaf Dibelakangku',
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
  return {
    id,
    slug,
    name: name.slice(0, 80),
    category: String(body.category || existing?.category || 'Moden').trim().slice(0, 40),
    description: String(body.description ?? existing?.description ?? '').trim().slice(0, 260),
    coverImagePath: coverImagePath.slice(0, 300),
    previewImagePath:
      String(body.previewImagePath ?? existing?.previewImagePath ?? coverImagePath).trim() ||
      coverImagePath,
    designConfig:
      body.designConfig && typeof body.designConfig === 'object'
        ? body.designConfig
        : existing?.designConfig || {},
    animationConfig:
      body.animationConfig && typeof body.animationConfig === 'object'
        ? body.animationConfig
        : existing?.animationConfig || {},
    demoData:
      body.demoData && typeof body.demoData === 'object'
        ? body.demoData
        : existing?.demoData || {},
    status: body.status === 'inactive' ? 'inactive' : 'active',
    sortOrder: Number.isFinite(Number(body.sortOrder))
      ? Number(body.sortOrder)
      : existing?.sortOrder ?? 100,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };
}
