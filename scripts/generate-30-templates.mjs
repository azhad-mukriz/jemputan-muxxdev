import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const COVERS_DIR = path.join(ROOT_DIR, 'public', 'covers');
const SQL_OUT = path.join(ROOT_DIR, 'migrations', '0004_seed_30_templates.sql');
const LOCAL_SEED_OUT = path.join(ROOT_DIR, 'server', 'templates-seed.json');

/**
 * 30 Unique Premium Wedding Card Templates (WD021 - WD050)
 * Distinct palettes, typography pairs, layout frames, motifs, and motion profiles.
 */
const TEMPLATES_30 = [
  // --- MODERN MINIMALIST & LUXURY (5) ---
  {
    id: 'WD021', slug: 'adam-aisya', name: 'Art Deco Gatsby', category: 'Mewah',
    description: 'Geometri kipas Art Deco keemasan di atas kanvas hitam zamrud mewah.',
    groom: 'Adam', bride: 'Aisya', date: 'Sabtu, 18 Mac 2028', venue: 'The St. Regis, Kuala Lumpur',
    eventTitle: 'Majlis Resepsi',
    layout: 'art-deco', motif: 'deco-fans', particle: 'gold-sparkle', motion: 'shimmer-sweep',
    fonts: { display: 'Playfair Display', script: 'Great Vibes', body: 'Montserrat' },
    palette: {
      bg: '#faf6ee', surface: '#fffdf8', coverTop: '#161a1d', coverBottom: '#0f1215',
      coverText: '#f4dfad', coverMuted: '#c6b07f', text: '#1b1f22', muted: '#6b6252',
      accent: '#b68d34', accentLight: '#e5cb85', border: 'rgba(182,141,52,0.38)',
      sealBg: '#b68d34', sealRing: '#f2dc9b', sealText: '#141719',
    },
  },
  {
    id: 'WD022', slug: 'faiz-nadhirah', name: 'Carrara Marble Gold', category: 'Moden',
    description: 'Urat marmar putih Carrara dengan garisan foil emas heksagon kontemporari.',
    groom: 'Faiz', bride: 'Nadhirah', date: 'Ahad, 2 April 2028', venue: 'Four Seasons Hotel, KL',
    eventTitle: 'Walimatul Urus',
    layout: 'hexagon-crest', motif: 'marble-veins', particle: 'gold-dust', motion: 'draw-lines',
    fonts: { display: 'Cormorant Garamond', script: 'Alex Brush', body: 'Plus Jakarta Sans' },
    palette: {
      bg: '#f8f8f9', surface: '#ffffff', coverTop: '#f3f3f5', coverBottom: '#e9eaee',
      text: '#23262c', muted: '#6b707c', accent: '#9d7b38', accentLight: '#dfd0b0',
      border: 'rgba(157,123,56,0.32)', sealBg: '#23262c', sealRing: '#d8c088', sealText: '#ffffff',
    },
  },
  {
    id: 'WD023', slug: 'ariff-qayla', name: 'Obsidian Silk Foil', category: 'Mewah',
    description: 'Estetika moden mewah hitam arang dengan lengkungan sutera perak-emas.',
    groom: 'Ariff', bride: 'Qayla', date: 'Sabtu, 15 April 2028', venue: 'EQ Hotel, Kuala Lumpur',
    eventTitle: 'Majlis Resepsi Malam',
    layout: 'arch', motif: 'silk-ribbon', particle: 'starlight', motion: 'shimmer-sweep',
    fonts: { display: 'Libre Baskerville', script: 'Great Vibes', body: 'Montserrat' },
    palette: {
      bg: '#f5f4f2', surface: '#fdfcfb', coverTop: '#1c191c', coverBottom: '#121012',
      coverText: '#f5ece1', coverMuted: '#b8a99a', text: '#211d21', muted: '#6e6568',
      accent: '#8a6b48', accentLight: '#d8c2a6', border: 'rgba(138,107,72,0.32)',
      sealBg: '#8a6b48', sealRing: '#e5d3bc', sealText: '#ffffff',
    },
  },
  {
    id: 'WD024', slug: 'syafiq-alia', name: 'Ivory Silk Ribbon', category: 'Moden',
    description: 'Ikatan reben sutera minimalis di atas kertas kapas putih gading bertekstur.',
    groom: 'Syafiq', bride: 'Alia', date: 'Ahad, 30 April 2028', venue: 'Glasshouse Seputeh, KL',
    eventTitle: 'Walimatul Urus',
    layout: 'ribbon-frame', motif: 'silk-bow', particle: 'soft-orb', motion: 'scale-reveal',
    fonts: { display: 'Playfair Display', script: 'Satisfy', body: 'Outfit' },
    palette: {
      bg: '#fbfaf7', surface: '#ffffff', coverTop: '#f6f2ea', coverBottom: '#eee7db',
      text: '#2c2723', muted: '#7a7066', accent: '#8c6d53', accentLight: '#dac7b4',
      border: 'rgba(140,109,83,0.28)', sealBg: '#7a5d45', sealRing: '#e2d2c2', sealText: '#ffffff',
    },
  },
  {
    id: 'WD025', slug: 'nazim-farah', name: 'Champagne Arch Modern', category: 'Moden',
    description: 'Gerbang moden bersih dengan tipografi tinggi dan kilauan champagne halus.',
    groom: 'Nazim', bride: 'Farah', date: 'Sabtu, 6 Mei 2028', venue: 'W Hotel, Kuala Lumpur',
    eventTitle: 'Majlis Persandingan',
    layout: 'arch', motif: 'minimal-botanical', particle: 'gold-dust', motion: 'draw-lines',
    fonts: { display: 'Cormorant Garamond', script: 'Great Vibes', body: 'Montserrat' },
    palette: {
      bg: '#f9f6f1', surface: '#fffefb', coverTop: '#f2ebe0', coverBottom: '#e9dfd0',
      text: '#342c24', muted: '#7c7063', accent: '#a47d4e', accentLight: '#dfd0ba',
      border: 'rgba(164,125,78,0.3)', sealBg: '#967042', sealRing: '#e4d3b8', sealText: '#ffffff',
    },
  },

  // --- FLORAL & BOTANICAL (6) ---
  {
    id: 'WD026', slug: 'hilmi-balqis', name: 'Peony Watercolor', category: 'Bunga',
    description: 'Gubahan bunga peony cat air lembut berona merah jambu karang & hijau zaitun.',
    groom: 'Hilmi', bride: 'Balqis', date: 'Sabtu, 20 Mei 2028', venue: 'Taman Botani, Putrajaya',
    eventTitle: 'Walimatul Urus',
    layout: 'botanical-wreath', motif: 'peony-cluster', particle: 'rose-petal', motion: 'gentle-sway',
    fonts: { display: 'Playfair Display', script: 'Alex Brush', body: 'Plus Jakarta Sans' },
    palette: {
      bg: '#fef8f6', surface: '#fffdfd', coverTop: '#fbece8', coverBottom: '#f7dfd9',
      text: '#42292a', muted: '#856263', accent: '#c46868', accentLight: '#f2c4be',
      border: 'rgba(196,104,104,0.3)', sealBg: '#b85a5a', sealRing: '#f4cdc8', sealText: '#ffffff',
    },
  },
  {
    id: 'WD027', slug: 'ilham-yasmin', name: 'Pressed Wildflowers', category: 'Bunga',
    description: 'Bunga liar kering herbarium di atas kertas linen hangat gaya Inggeris.',
    groom: 'Ilham', bride: 'Yasmin', date: 'Ahad, 28 Mei 2028', venue: 'Enderong Resort, Janda Baik',
    eventTitle: 'Majlis Kesyukuran',
    layout: 'double-frame', motif: 'wildflowers', particle: 'pollen', motion: 'gentle-sway',
    fonts: { display: 'Cormorant Garamond', script: 'Satisfy', body: 'Outfit' },
    palette: {
      bg: '#f9f6ee', surface: '#fffdf8', coverTop: '#f1ead9', coverBottom: '#e8dec7',
      text: '#373424', muted: '#767157', accent: '#6d7c4a', accentLight: '#d8cfa8',
      border: 'rgba(109,124,74,0.3)', sealBg: '#637142', sealRing: '#dcd6b8', sealText: '#ffffff',
    },
  },
  {
    id: 'WD028', slug: 'khairul-inara', name: 'Orchid Conservatory', category: 'Bunga',
    description: 'Orkid phalaenopsis putih yang anggun di dalam rumah kaca tropika.',
    groom: 'Khairul', bride: 'Inara', date: 'Sabtu, 10 Jun 2028', venue: 'Boathouse By The Lake, KL',
    eventTitle: 'Walimatul Urus',
    layout: 'arch', motif: 'orchid-cascade', particle: 'white-petal', motion: 'gentle-sway',
    fonts: { display: 'Playfair Display', script: 'Great Vibes', body: 'Montserrat' },
    palette: {
      bg: '#f7f9f8', surface: '#ffffff', coverTop: '#ecf3f0', coverBottom: '#e1ebe7',
      text: '#22332e', muted: '#5d736c', accent: '#3f7264', accentLight: '#bdd8cf',
      border: 'rgba(63,114,100,0.28)', sealBg: '#38685b', sealRing: '#c8e0d8', sealText: '#ffffff',
    },
  },
  {
    id: 'WD029', slug: 'danish-elena', name: 'Wisteria Cascade', category: 'Bunga',
    description: 'Juraian bunga wisteria ungu pastel bergantungan dari puncak gerbang.',
    groom: 'Danish', bride: 'Elena', date: 'Ahad, 18 Jun 2028', venue: 'Villa Danieli, Kuala Lumpur',
    eventTitle: 'Majlis Resepsi',
    layout: 'arch', motif: 'wisteria-drape', particle: 'lilac-petal', motion: 'gentle-sway',
    fonts: { display: 'Cormorant Garamond', script: 'Alex Brush', body: 'Plus Jakarta Sans' },
    palette: {
      bg: '#faf8fd', surface: '#ffffff', coverTop: '#f0eaf9', coverBottom: '#e6dcf5',
      text: '#33284a', muted: '#6f628c', accent: '#7c5fa8', accentLight: '#d7c6ee',
      border: 'rgba(124,95,168,0.28)', sealBg: '#71549c', sealRing: '#dfd2f2', sealText: '#ffffff',
    },
  },
  {
    id: 'WD030', slug: 'izzat-hannah', name: 'Terracotta Protea', category: 'Alam',
    description: 'Bunga protea boho dan daun palma kering berona terakota hangat.',
    groom: 'Izzat', bride: 'Hannah', date: 'Sabtu, 1 Julai 2028', venue: 'Sekeping Serendah, Selangor',
    eventTitle: 'Majlis Perkahwinan',
    layout: 'arch', motif: 'terracotta-boho', particle: 'warm-leaf', motion: 'gentle-sway',
    fonts: { display: 'Libre Baskerville', script: 'Satisfy', body: 'Outfit' },
    palette: {
      bg: '#fbf5f0', surface: '#fffbf7', coverTop: '#f4e4d8', coverBottom: '#ebd5c4',
      text: '#41281e', muted: '#856050', accent: '#b85c38', accentLight: '#e5b79d',
      border: 'rgba(184,92,56,0.32)', sealBg: '#a9512f', sealRing: '#ecc6b0', sealText: '#ffffff',
    },
  },
  {
    id: 'WD031', slug: 'muaz-delisha', name: 'Camellia Ivory', category: 'Bunga',
    description: 'Bunga kamelia putih berlingkar halus dengan sentuhan daun hijau pudina.',
    groom: 'Muaz', bride: 'Delisha', date: 'Ahad, 16 Julai 2028', venue: 'Shangri-La Hotel, KL',
    eventTitle: 'Walimatul Urus',
    layout: 'oval-medallion', motif: 'camellia-wreath', particle: 'white-petal', motion: 'gentle-sway',
    fonts: { display: 'Playfair Display', script: 'Great Vibes', body: 'Montserrat' },
    palette: {
      bg: '#f9fbf9', surface: '#ffffff', coverTop: '#eff4ef', coverBottom: '#e5ede6',
      text: '#28362c', muted: '#637568', accent: '#5a7a64', accentLight: '#c7d9cb',
      border: 'rgba(90,122,100,0.28)', sealBg: '#506f5a', sealRing: '#d2e2d6', sealText: '#ffffff',
    },
  },

  // --- ISLAMIC & ELEGANT (5) ---
  {
    id: 'WD032', slug: 'anas-maryam', name: 'Moroccan Zellige', category: 'Islamik',
    description: 'Corak mozek zellige Maghribi berona biru kobalt & emas berseri.',
    groom: 'Anas', bride: 'Maryam', date: 'Sabtu, 29 Julai 2028', venue: 'Masjid Tuanku Mizan, Putrajaya',
    eventTitle: 'Walimatul Urus',
    layout: 'islamic-mihrab', motif: 'zellige-tiles', particle: 'gold-sparkle', motion: 'mandala-spin',
    fonts: { display: 'Cormorant Garamond', script: 'Alex Brush', body: 'Montserrat' },
    palette: {
      bg: '#f5f8fc', surface: '#fbfdff', coverTop: '#163156', coverBottom: '#0f2340',
      coverText: '#f5e4bc', coverMuted: '#b7c7de', text: '#182b49', muted: '#566a88',
      accent: '#1e4b85', accentLight: '#d5b263', border: 'rgba(30,75,133,0.28)',
      sealBg: '#c59d45', sealRing: '#efd798', sealText: '#142642',
    },
  },
  {
    id: 'WD033', slug: 'umar-saffiya', name: 'Ottoman Tulip Gold', category: 'Islamik',
    description: 'Motif tulip Uthmaniyyah & gerbang mihrab emas di atas hijau firus.',
    groom: 'Umar', bride: 'Saffiya', date: 'Ahad, 6 Ogos 2028', venue: 'Dewan Perdana Felda, KL',
    eventTitle: 'Walimatul Urus',
    layout: 'islamic-mihrab', motif: 'ottoman-tulip', particle: 'gold-dust', motion: 'shimmer-sweep',
    fonts: { display: 'Playfair Display', script: 'Great Vibes', body: 'Plus Jakarta Sans' },
    palette: {
      bg: '#f4faf9', surface: '#fbfffe', coverTop: '#124242', coverBottom: '#0b2e2f',
      coverText: '#f6e6be', coverMuted: '#a9cecc', text: '#163738', muted: '#527373',
      accent: '#186363', accentLight: '#d9b562', border: 'rgba(24,99,99,0.28)',
      sealBg: '#c49b42', sealRing: '#f0d89a', sealText: '#ffffff',
    },
  },
  {
    id: 'WD034', slug: 'tarik-zulaikha', name: 'Andalusian Courtyard', category: 'Islamik',
    description: 'Lengkungan Alhambra berukir halus dengan corak geometri bintang emas.',
    groom: 'Tarik', bride: 'Zulaikha', date: 'Sabtu, 19 Ogos 2028', venue: 'Astaka Morocco, Putrajaya',
    eventTitle: 'Walimatul Urus',
    layout: 'islamic-mihrab', motif: 'andalusian-star', particle: 'gold-sparkle', motion: 'mandala-spin',
    fonts: { display: 'Libre Baskerville', script: 'Alex Brush', body: 'Montserrat' },
    palette: {
      bg: '#faf7f1', surface: '#fffdf9', coverTop: '#f1e7d6', coverBottom: '#e7d9c2',
      text: '#392c1f', muted: '#7a6854', accent: '#9a6b32', accentLight: '#dec190',
      border: 'rgba(154,107,50,0.32)', sealBg: '#8c5f28', sealRing: '#e5cc9f', sealText: '#ffffff',
    },
  },
  {
    id: 'WD035', slug: 'idris-nabila', name: 'Crescent Pearl Noor', category: 'Islamik',
    description: 'Bulan sabit mutiara & tanglung cahaya lembut berona putih salju emas.',
    groom: 'Idris', bride: 'Nabila', date: 'Ahad, 3 September 2028', venue: 'Masjid Wilayah Persekutuan, KL',
    eventTitle: 'Majlis Akad & Walimatul Urus',
    layout: 'islamic-mihrab', motif: 'crescent-lantern', particle: 'starlight', motion: 'gentle-sway',
    fonts: { display: 'Cormorant Garamond', script: 'Great Vibes', body: 'Outfit' },
    palette: {
      bg: '#f7f8fb', surface: '#ffffff', coverTop: '#1c2842', coverBottom: '#121b30',
      coverText: '#f5ead1', coverMuted: '#b8c2d8', text: '#1f2a44', muted: '#5e6b87',
      accent: '#394f7a', accentLight: '#dec88b', border: 'rgba(57,79,122,0.28)',
      sealBg: '#bfa258', sealRing: '#efe0ae', sealText: '#ffffff',
    },
  },
  {
    id: 'WD036', slug: 'yusuf-hanis', name: 'Masjid Silhouette Dawn', category: 'Islamik',
    description: 'Siluet kubah masjid waktu fajar dengan sinaran lembut emas rose.',
    groom: 'Yusuf', bride: 'Hanis', date: 'Sabtu, 16 September 2028', venue: 'Masjid Putra, Putrajaya',
    eventTitle: 'Walimatul Urus',
    layout: 'arch', motif: 'masjid-dome', particle: 'gold-dust', motion: 'shimmer-sweep',
    fonts: { display: 'Playfair Display', script: 'Satisfy', body: 'Plus Jakarta Sans' },
    palette: {
      bg: '#fcf7f4', surface: '#fffdfb', coverTop: '#f7e5dc', coverBottom: '#edd4c8',
      text: '#3e2926', muted: '#80625d', accent: '#a86454', accentLight: '#e6b8a6',
      border: 'rgba(168,100,84,0.3)', sealBg: '#9a5848', sealRing: '#ecc6b7', sealText: '#ffffff',
    },
  },

  // --- TRADITIONAL MALAY (5) ---
  {
    id: 'WD037', slug: 'megat-purnama', name: 'Kerawang Melayu Emas', category: 'Tradisional',
    description: 'Ukiran awan larat & kerawang Melayu klasik berona zamrud tua & emas.',
    groom: 'Megat', bride: 'Purnama', date: 'Sabtu, 30 September 2028', venue: 'Istana Budaya, KL',
    eventTitle: 'Istiadat Persandingan',
    layout: 'scalloped-crest', motif: 'kerawang-melayu', particle: 'gold-sparkle', motion: 'shimmer-sweep',
    fonts: { display: 'Playfair Display', script: 'Great Vibes', body: 'Montserrat' },
    palette: {
      bg: '#f7f8f3', surface: '#fdfef9', coverTop: '#16382b', coverBottom: '#0e271d',
      coverText: '#f6e2ab', coverMuted: '#b7cabd', text: '#1b3528', muted: '#566f61',
      accent: '#1f543d', accentLight: '#d8b55d', border: 'rgba(31,84,61,0.3)',
      sealBg: '#bc943a', sealRing: '#f0d792', sealText: '#142b20',
    },
  },
  {
    id: 'WD038', slug: 'wan-raudhah', name: 'Tepak Sirih Diraja', category: 'Tradisional',
    description: 'Motif daun sirih junjung & kuntuman bunga cengkih berona kuning diraja.',
    groom: 'Wan', bride: 'Raudhah', date: 'Ahad, 8 Oktober 2028', venue: 'Dewan Jubli Perak, Shah Alam',
    eventTitle: 'Walimatul Urus',
    layout: 'double-frame', motif: 'sirih-junjung', particle: 'gold-dust', motion: 'gentle-sway',
    fonts: { display: 'Cormorant Garamond', script: 'Alex Brush', body: 'Plus Jakarta Sans' },
    palette: {
      bg: '#fcf9ef', surface: '#fffef8', coverTop: '#f5e9c8', coverBottom: '#ecdcb0',
      text: '#3c2e14', muted: '#7c6a43', accent: '#9c7218', accentLight: '#e3c46c',
      border: 'rgba(156,114,24,0.34)', sealBg: '#8f6612', sealRing: '#ebd083', sealText: '#ffffff',
    },
  },
  {
    id: 'WD039', slug: 'raja-kirana', name: 'Bunga Tanjung Klasik', category: 'Tradisional',
    description: 'Taburan bunga tanjung 8 kelopak simbol adat Melayu berona ungu manggis.',
    groom: 'Raja', bride: 'Kirana', date: 'Sabtu, 21 Oktober 2028', venue: 'Hotel Royale Chulan, KL',
    eventTitle: 'Majlis Persandingan',
    layout: 'scalloped-crest', motif: 'bunga-tanjung', particle: 'gold-sparkle', motion: 'mandala-spin',
    fonts: { display: 'Libre Baskerville', script: 'Great Vibes', body: 'Montserrat' },
    palette: {
      bg: '#faf6f9', surface: '#fffcfe', coverTop: '#3e1834', coverBottom: '#2b0f24',
      coverText: '#f5dfb2', coverMuted: '#cfafc5', text: '#381a30', muted: '#7a5971',
      accent: '#6e2c5c', accentLight: '#d8b46d', border: 'rgba(110,44,92,0.3)',
      sealBg: '#b8903e', sealRing: '#ebd08d', sealText: '#ffffff',
    },
  },
  {
    id: 'WD040', slug: 'tengku-ayra', name: 'Tenun Pahang Diraja', category: 'Tradisional',
    description: 'Jalur tenunan sutera Pahang berjalur emas lembut dengan crest warisan.',
    groom: 'Tengku', bride: 'Ayra', date: 'Ahad, 5 November 2028', venue: 'Hyatt Regency, Kuantan',
    eventTitle: 'Istiadat Perkahwinan',
    layout: 'double-frame', motif: 'tenun-stripes', particle: 'gold-dust', motion: 'shimmer-sweep',
    fonts: { display: 'Playfair Display', script: 'Alex Brush', body: 'Outfit' },
    palette: {
      bg: '#f8f6f2', surface: '#fffefb', coverTop: '#1d2d44', coverBottom: '#132033',
      coverText: '#f3dfb0', coverMuted: '#b5c1d4', text: '#1d2d44', muted: '#5e6d82',
      accent: '#2c4870', accentLight: '#d4b267', border: 'rgba(44,72,112,0.3)',
      sealBg: '#b6903f', sealRing: '#e9cf8f', sealText: '#ffffff',
    },
  },
  {
    id: 'WD041', slug: 'syed-mardhiah', name: 'Anyaman Mengkuang', category: 'Tradisional',
    description: 'Corak anyaman tikar mengkuang geometrik halus berona pandan & krim.',
    groom: 'Syed', bride: 'Mardhiah', date: 'Sabtu, 18 November 2028', venue: 'Laman Budaya, Melaka',
    eventTitle: 'Walimatul Urus',
    layout: 'double-frame', motif: 'anyaman-weave', particle: 'warm-leaf', motion: 'draw-lines',
    fonts: { display: 'Cormorant Garamond', script: 'Satisfy', body: 'Plus Jakarta Sans' },
    palette: {
      bg: '#f7f8f2', surface: '#fdfef9', coverTop: '#ebf0df', coverBottom: '#dfe6cf',
      text: '#2d3924', muted: '#657557', accent: '#567340', accentLight: '#c5d6b0',
      border: 'rgba(86,115,64,0.3)', sealBg: '#4c6737', sealRing: '#cfe0ba', sealText: '#ffffff',
    },
  },

  // --- PASTEL & ROMANTIC (4) ---
  {
    id: 'WD042', slug: 'mikail-sofia', name: 'Toile de Jouy Blue', category: 'Romantik',
    description: 'Ilustrasi taman klasik Perancis Toile de Jouy berona biru porselin.',
    groom: 'Mikail', bride: 'Sofia', date: 'Ahad, 26 November 2028', venue: 'The Chateau, Bukit Tinggi',
    eventTitle: 'Majlis Resepsi',
    layout: 'oval-medallion', motif: 'toile-garden', particle: 'soft-orb', motion: 'gentle-sway',
    fonts: { display: 'Playfair Display', script: 'Great Vibes', body: 'Montserrat' },
    palette: {
      bg: '#f6f9fd', surface: '#ffffff', coverTop: '#e7f0fa', coverBottom: '#dae7f6',
      text: '#1f3554', muted: '#5c7291', accent: '#3c6599', accentLight: '#b9cfe8',
      border: 'rgba(60,101,153,0.28)', sealBg: '#345a8a', sealRing: '#c4d8ee', sealText: '#ffffff',
    },
  },
  {
    id: 'WD043', slug: 'hariz-dahlia', name: 'Dusty Blue Hydrangea', category: 'Romantik',
    description: 'Gugusan bunga hydrangea biru lembut & dedaun perak di seluruh bingkai.',
    groom: 'Hariz', bride: 'Dahlia', date: 'Sabtu, 9 Disember 2028', venue: 'Glasshouse Glenmarie, Shah Alam',
    eventTitle: 'Walimatul Urus',
    layout: 'botanical-wreath', motif: 'hydrangea-bloom', particle: 'blue-petal', motion: 'gentle-sway',
    fonts: { display: 'Cormorant Garamond', script: 'Alex Brush', body: 'Outfit' },
    palette: {
      bg: '#f5f8fb', surface: '#ffffff', coverTop: '#e5eef6', coverBottom: '#d8e5f1',
      text: '#243447', muted: '#60748a', accent: '#5a7ea3', accentLight: '#c4d7ea',
      border: 'rgba(90,126,163,0.28)', sealBg: '#4e7196', sealRing: '#cedfed', sealText: '#ffffff',
    },
  },
  {
    id: 'WD044', slug: 'alif-farisha', name: 'Peach Sorbet Garden', category: 'Romantik',
    description: 'Palet pic pastel, aprikot dan bunga ranunculus yang ceria & romantis.',
    groom: 'Alif', bride: 'Farisha', date: 'Ahad, 17 Disember 2028', venue: 'Tamarind Springs, Ampang',
    eventTitle: 'Majlis Resepsi',
    layout: 'arch', motif: 'peach-blossom', particle: 'peach-petal', motion: 'gentle-sway',
    fonts: { display: 'Playfair Display', script: 'Satisfy', body: 'Plus Jakarta Sans' },
    palette: {
      bg: '#fff9f5', surface: '#fffefd', coverTop: '#fdece1', coverBottom: '#f9dfd0',
      text: '#462c22', muted: '#8a685a', accent: '#d47c5b', accentLight: '#f6cab5',
      border: 'rgba(212,124,91,0.3)', sealBg: '#c46c4c', sealRing: '#f8d3c1', sealText: '#ffffff',
    },
  },
  {
    id: 'WD045', slug: 'zafran-iman', name: 'Fairy Lights Meadow', category: 'Romantik',
    description: 'Lampu kelip-kelip emas bergantungan di atas taman malam yang mempesona.',
    groom: 'Zafran', bride: 'Iman', date: 'Sabtu, 30 Disember 2028', venue: 'The Acre by Farm Fresh, Serdang',
    eventTitle: 'Majlis Resepsi Taman',
    layout: 'arch', motif: 'fairy-lights', particle: 'gold-sparkle', motion: 'twinkle-glow',
    fonts: { display: 'Cormorant Garamond', script: 'Great Vibes', body: 'Montserrat' },
    palette: {
      bg: '#fbf9f4', surface: '#fffefb', coverTop: '#242736', coverBottom: '#191b27',
      coverText: '#f8ebc9', coverMuted: '#bfc2d4', text: '#272a38', muted: '#686b7d',
      accent: '#b88f3b', accentLight: '#f0d894', border: 'rgba(184,143,59,0.32)',
      sealBg: '#b88f3b', sealRing: '#f5e1a8', sealText: '#1b1d29',
    },
  },

  // --- EDITORIAL TYPOGRAPHY (3) ---
  {
    id: 'WD046', slug: 'emil-soraya', name: 'Vogue Serif Monogram', category: 'Editorial',
    description: 'Muka depan majalah fesyen editorial dengan monogram besar & garisan tegas.',
    groom: 'Emil', bride: 'Soraya', date: 'Sabtu, 13 Januari 2029', venue: 'The RuMa Hotel, Kuala Lumpur',
    eventTitle: 'The Wedding Of',
    layout: 'editorial-split', motif: 'vogue-grid', particle: 'none', motion: 'scale-reveal',
    fonts: { display: 'Playfair Display', script: 'Cormorant Garamond', body: 'Montserrat' },
    palette: {
      bg: '#ffffff', surface: '#ffffff', coverTop: '#faf9f7', coverBottom: '#f2f0ec',
      text: '#141414', muted: '#636363', accent: '#141414', accentLight: '#c8c4bc',
      border: 'rgba(20,20,20,0.2)', sealBg: '#141414', sealRing: '#999999', sealText: '#ffffff',
    },
  },
  {
    id: 'WD047', slug: 'aqeef-nadia', name: 'Botanical Stamp Postcard', category: 'Editorial',
    description: 'Gaya poskad pos vintaj dengan setem bunga botani & cop tarikh eksklusif.',
    groom: 'Aqeef', bride: 'Nadia', date: 'Ahad, 28 Januari 2029', venue: 'Colony Star Boulevard, KL',
    eventTitle: 'Save The Date',
    layout: 'postcard', motif: 'vintage-stamp', particle: 'soft-orb', motion: 'draw-lines',
    fonts: { display: 'Libre Baskerville', script: 'Satisfy', body: 'Outfit' },
    palette: {
      bg: '#faf6ef', surface: '#fffcf7', coverTop: '#f3ece0', coverBottom: '#eae0cf',
      text: '#2e2924', muted: '#756b60', accent: '#8e3b46', accentLight: '#d8b4a6',
      border: 'rgba(142,59,70,0.3)', sealBg: '#8e3b46', sealRing: '#e2c2be', sealText: '#ffffff',
    },
  },
  {
    id: 'WD048', slug: 'rayqal-hana', name: 'Swiss Crimson Grid', category: 'Editorial',
    description: 'Susun atur grid Swiss moden berona merah wain burgundy & tipografi bersih.',
    groom: 'Rayqal', bride: 'Hana', date: 'Sabtu, 10 Februari 2029', venue: 'Alila Bangsar, Kuala Lumpur',
    eventTitle: 'Walimatul Urus',
    layout: 'editorial-split', motif: 'swiss-lines', particle: 'none', motion: 'scale-reveal',
    fonts: { display: 'Libre Baskerville', script: 'Great Vibes', body: 'Montserrat' },
    palette: {
      bg: '#fcfcfc', surface: '#ffffff', coverTop: '#ffffff', coverBottom: '#f7f3f4',
      text: '#1d1d1d', muted: '#666666', accent: '#7c0a21', accentLight: '#d8a6b0',
      border: 'rgba(124,10,33,0.25)', sealBg: '#7c0a21', sealRing: '#dbaab4', sealText: '#ffffff',
    },
  },

  // --- ROYAL & CONTEMPORARY (2) ---
  {
    id: 'WD049', slug: 'firdaus-putri', name: 'Emerald Velvet Crown', category: 'Mewah',
    description: 'Mahkota diraja emas di atas baldu hijau zamrud yang penuh karisma.',
    groom: 'Firdaus', bride: 'Putri', date: 'Sabtu, 24 Februari 2029', venue: 'Mandarin Oriental, KL',
    eventTitle: 'Majlis Persandingan Diraja',
    layout: 'scalloped-crest', motif: 'royal-crown', particle: 'gold-sparkle', motion: 'shimmer-sweep',
    fonts: { display: 'Playfair Display', script: 'Great Vibes', body: 'Montserrat' },
    palette: {
      bg: '#f5f8f6', surface: '#fcfefd', coverTop: '#0f3328', coverBottom: '#09221a',
      coverText: '#f6e4b4', coverMuted: '#a9c7ba', text: '#143127', muted: '#4f6e62',
      accent: '#15543f', accentLight: '#dbb860', border: 'rgba(21,84,63,0.3)',
      sealBg: '#c2993d', sealRing: '#f2da96', sealText: '#0f2b21',
    },
  },
  {
    id: 'WD050', slug: 'luqman-zahra', name: 'Sapphire Tiara Regal', category: 'Mewah',
    description: 'Tiara nilam diraja & bingkai mutiara berkilau di atas biru diraja.',
    groom: 'Luqman', bride: 'Zahra', date: 'Ahad, 11 Mac 2029', venue: 'Grand Hyatt, Kuala Lumpur',
    eventTitle: 'Majlis Resepsi',
    layout: 'oval-medallion', motif: 'sapphire-tiara', particle: 'starlight', motion: 'shimmer-sweep',
    fonts: { display: 'Cormorant Garamond', script: 'Alex Brush', body: 'Montserrat' },
    palette: {
      bg: '#f5f7fc', surface: '#fcfdff', coverTop: '#132245', coverBottom: '#0b1630',
      coverText: '#f3e7c8', coverMuted: '#b1c0de', text: '#162547', muted: '#57688a',
      accent: '#234282', accentLight: '#d8c287', border: 'rgba(35,66,130,0.3)',
      sealBg: '#234282', sealRing: '#e8d59e', sealText: '#ffffff',
    },
  },
];

function escXml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function sqlStr(val) {
  return `'${String(val ?? '').replace(/'/g, "''")}'`;
}

/**
 * Generates a unique, rich, full-bleed vector front cover SVG (360x640)
 * tailored specifically to each template's layout, motif, typography & palette.
 */
function buildCoverSvg(t) {
  const p = t.palette;
  const isDark = Boolean(p.coverText);
  const bg1 = p.coverTop;
  const bg2 = p.coverBottom;
  const ink = p.coverText || p.text;
  const muted = p.coverMuted || p.muted;
  const accent = isDark ? p.accentLight : p.accent;
  const soft = isDark ? 'rgba(245,231,196,0.45)' : p.accentLight;
  const gInit = t.groom.charAt(0).toUpperCase();
  const bInit = t.bride.charAt(0).toUpperCase();

  // Frame SVG per layout
  let frameSvg = '';
  if (t.layout === 'arch') {
    frameSvg = `
      <path d="M 32 608 L 32 165 C 32 76, 110 38, 180 38 C 250 38, 328 76, 328 165 L 328 608 Z" fill="none" stroke="${accent}" stroke-width="1.6" opacity="0.82"/>
      <path d="M 42 598 L 42 170 C 42 88, 114 50, 180 50 C 246 50, 318 88, 318 170 L 318 598 Z" fill="none" stroke="${soft}" stroke-width="1" opacity="0.75"/>`;
  } else if (t.layout === 'islamic-mihrab') {
    frameSvg = `
      <path d="M 28 610 L 28 178 C 28 112, 120 72, 180 34 C 240 72, 332 112, 332 178 L 332 610 Z" fill="none" stroke="${accent}" stroke-width="1.8" opacity="0.88"/>
      <path d="M 38 600 L 38 182 C 38 122, 124 84, 180 48 C 236 84, 322 122, 322 182 L 322 600 Z" fill="none" stroke="${soft}" stroke-width="1" stroke-dasharray="4 3" opacity="0.75"/>
      <text x="180" y="138" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="18" opacity="0.9">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</text>`;
  } else if (t.layout === 'art-deco') {
    frameSvg = `
      <path d="M 24 56 L 56 24 L 304 24 L 336 56 L 336 584 L 304 616 L 56 616 L 24 584 Z" fill="none" stroke="${accent}" stroke-width="1.8"/>
      <path d="M 34 62 L 62 34 L 298 34 L 326 62 L 326 578 L 298 606 L 62 606 L 34 578 Z" fill="none" stroke="${soft}" stroke-width="0.9"/>
      <path d="M 180 34 L 180 82 M 162 46 L 180 68 L 198 46 M 150 56 L 180 86 L 210 56" fill="none" stroke="${accent}" stroke-width="1.1"/>
      <path d="M 180 606 L 180 558 M 162 594 L 180 572 L 198 594" fill="none" stroke="${accent}" stroke-width="1.1"/>`;
  } else if (t.layout === 'hexagon-crest') {
    frameSvg = `
      <rect x="22" y="22" width="316" height="596" fill="none" stroke="${soft}" stroke-width="1"/>
      <polygon points="180,104 316,182 316,458 180,536 44,458 44,182" fill="none" stroke="${accent}" stroke-width="1.6" opacity="0.85"/>
      <polygon points="180,114 306,188 306,452 180,526 54,452 54,188" fill="none" stroke="${soft}" stroke-width="0.9" opacity="0.7"/>`;
  } else if (t.layout === 'oval-medallion') {
    frameSvg = `
      <rect x="20" y="20" width="320" height="600" rx="18" fill="none" stroke="${soft}" stroke-width="1"/>
      <ellipse cx="180" cy="320" rx="134" ry="215" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.85"/>
      <ellipse cx="180" cy="320" rx="126" ry="205" fill="none" stroke="${soft}" stroke-width="0.9" stroke-dasharray="3 3"/>`;
  } else if (t.layout === 'scalloped-crest') {
    frameSvg = `
      <path d="M 52 24 L 308 24 Q 308 52 336 52 L 336 588 Q 308 588 308 616 L 52 616 Q 52 588 24 588 L 24 52 Q 52 52 52 24 Z" fill="none" stroke="${accent}" stroke-width="1.7"/>
      <path d="M 60 34 L 300 34 Q 300 60 326 60 L 326 580 Q 300 580 300 606 L 60 606 Q 60 580 34 580 L 34 60 Q 60 60 60 34 Z" fill="none" stroke="${soft}" stroke-width="0.9"/>`;
  } else if (t.layout === 'editorial-split') {
    frameSvg = `
      <rect x="22" y="22" width="316" height="596" fill="none" stroke="${accent}" stroke-width="1.2"/>
      <line x1="22" y1="92" x2="338" y2="92" stroke="${accent}" stroke-width="0.9"/>
      <line x1="22" y1="538" x2="338" y2="538" stroke="${accent}" stroke-width="0.9"/>
      <text x="180" y="66" text-anchor="middle" fill="${ink}" font-family="'Montserrat', sans-serif" font-size="11" letter-spacing="4" font-weight="600">ISSUE NO. ${escXml(t.id.slice(2))} · EDITION</text>`;
  } else if (t.layout === 'postcard') {
    frameSvg = `
      <rect x="20" y="20" width="320" height="600" rx="6" fill="none" stroke="${accent}" stroke-width="1.4" stroke-dasharray="8 4"/>
      <rect x="256" y="42" width="62" height="76" rx="3" fill="none" stroke="${accent}" stroke-width="1.2" stroke-dasharray="3 2"/>
      <circle cx="287" cy="80" r="18" fill="none" stroke="${accent}" stroke-width="0.9" opacity="0.7"/>
      <text x="287" y="84" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="11" font-style="italic">${gInit}&amp;${bInit}</text>
      <line x1="42" y1="128" x2="220" y2="128" stroke="${soft}" stroke-width="1"/>`;
  } else if (t.layout === 'ribbon-frame') {
    frameSvg = `
      <rect x="28" y="28" width="304" height="584" fill="none" stroke="${soft}" stroke-width="1.2"/>
      <path d="M 180 68 C 146 42, 114 60, 138 78 C 154 88, 172 78, 180 68 C 188 78, 206 88, 222 78 C 246 60, 214 42, 180 68 Z" fill="none" stroke="${accent}" stroke-width="1.5"/>
      <path d="M 180 68 Q 168 102 152 124 M 180 68 Q 192 102 208 124" fill="none" stroke="${accent}" stroke-width="1.3"/>`;
  } else {
    frameSvg = `
      <rect x="22" y="22" width="316" height="596" rx="16" fill="none" stroke="${accent}" stroke-width="1.4" opacity="0.8"/>
      <rect x="30" y="30" width="300" height="580" rx="12" fill="none" stroke="${soft}" stroke-width="0.9" opacity="0.8"/>`;
  }

  // Motif artwork per template style
  let motifSvg = '';
  if (t.motif === 'deco-fans') {
    motifSvg = `
      <g stroke="${accent}" fill="none" stroke-width="1" opacity="0.55">
        ${[0, 1, 2, 3, 4].map((i) => `<path d="M ${40 + i * 70} 580 A 35 35 0 0 1 ${110 + i * 70} 580"/>`).join('')}
        ${[0, 1, 2, 3, 4].map((i) => `<path d="M ${40 + i * 70} 60 A 35 35 0 0 0 ${110 + i * 70} 60"/>`).join('')}
      </g>`;
  } else if (t.motif === 'marble-veins') {
    motifSvg = `
      <g fill="none" stroke="${soft}" stroke-linecap="round" opacity="0.65">
        <path d="M 0 120 Q 90 150 180 90 T 360 140" stroke-width="1.4"/>
        <path d="M 0 490 Q 120 440 220 510 T 360 470" stroke-width="1.6"/>
        <path d="M 60 0 Q 110 180 40 340 T 120 640" stroke-width="0.9"/>
      </g>`;
  } else if (t.motif === 'zellige-tiles' || t.motif === 'andalusian-star' || t.motif === 'bunga-tanjung') {
    motifSvg = `
      <g transform="translate(180 320)" opacity="0.14" stroke="${accent}" fill="none" stroke-width="1.2">
        <rect x="-86" y="-86" width="172" height="172"/>
        <rect x="-86" y="-86" width="172" height="172" transform="rotate(45)"/>
        <circle r="118" stroke-dasharray="3 4"/>
        <polygon points="0,-100 18,-18 100,0 18,18 0,100 -18,18 -100,0 -18,-18"/>
      </g>`;
  } else if (t.motif === 'royal-crown' || t.motif === 'sapphire-tiara') {
    motifSvg = `
      <g transform="translate(180 126)" fill="none" stroke="${accent}" stroke-width="1.5">
        <path d="M -34 18 L -28 -8 L -12 8 L 0 -18 L 12 8 L 28 -8 L 34 18 Z" fill="${accent}" fill-opacity="0.16"/>
        <circle cx="-28" cy="-11" r="2.5" fill="${accent}"/>
        <circle cx="0" cy="-21" r="3.2" fill="${accent}"/>
        <circle cx="28" cy="-11" r="2.5" fill="${accent}"/>
        <line x1="-36" y1="22" x2="36" y2="22" stroke-width="1.8"/>
      </g>`;
  } else if (t.motif === 'fairy-lights') {
    motifSvg = `
      <g>
        <path d="M 10 56 Q 180 132 350 56" fill="none" stroke="${soft}" stroke-width="1"/>
        ${[44, 92, 140, 180, 220, 268, 316].map((x, i) => {
          const y = 66 + Math.sin(((i + 1) / 8) * Math.PI) * 34;
          return `<circle cx="${x}" cy="${y}" r="8" fill="${accent}" opacity="0.22"/><circle cx="${x}" cy="${y}" r="3" fill="#fff6d0"/>`;
        }).join('')}
      </g>`;
  } else if (t.motif === 'masjid-dome') {
    motifSvg = `
      <g transform="translate(180 566)" fill="${accent}" opacity="0.22">
        <path d="M -110 34 L -110 0 L -76 0 L -76 -16 C -76 -42, -36 -56, 0 -76 C 36 -56, 76 -42, 76 -16 L 76 0 L 110 0 L 110 34 Z"/>
        <rect x="-102" y="-56" width="12" height="60"/>
        <rect x="90" y="-56" width="12" height="60"/>
      </g>`;
  } else if (t.motif === 'tenun-stripes' || t.motif === 'anyaman-weave') {
    motifSvg = `
      <g stroke="${accent}" opacity="0.22">
        ${[42, 50, 58, 582, 590, 598].map((y) => `<line x1="26" y1="${y}" x2="334" y2="${y}" stroke-width="1.2"/>`).join('')}
        ${[60, 120, 180, 240, 300].map((x) => `<path d="M ${x} 44 L ${x + 8} 52 L ${x} 60 L ${x - 8} 52 Z" fill="${accent}"/>`).join('')}
      </g>`;
  } else {
    // Rich corner botanical florals tailored to template palette
    const cornerArt = `
      <path d="M 10 14 Q 58 34 94 78 Q 74 128 46 178" fill="none" stroke="${accent}" stroke-width="1.3" opacity="0.65"/>
      <ellipse cx="52" cy="34" rx="16" ry="7" transform="rotate(-18 52 34)" fill="${soft}" opacity="0.72"/>
      <ellipse cx="82" cy="54" rx="15" ry="6.5" transform="rotate(24 82 54)" fill="${accent}" opacity="0.4"/>
      <ellipse cx="42" cy="96" rx="14" ry="6.5" transform="rotate(-38 42 96)" fill="${soft}" opacity="0.78"/>
      <ellipse cx="64" cy="134" rx="13" ry="6" transform="rotate(30 64 134)" fill="${accent}" opacity="0.38"/>
      <g transform="translate(46 56)">
        ${[0, 60, 120, 180, 240, 300].map((d) => `<ellipse cx="0" cy="-12" rx="7" ry="12" transform="rotate(${d})" fill="${soft}" stroke="${accent}" stroke-width="0.6" opacity="0.9"/>`).join('')}
        <circle r="5" fill="${accent}" opacity="0.85"/>
      </g>
      <g transform="translate(96 86) scale(0.62)">
        ${[0, 72, 144, 216, 288].map((d) => `<ellipse cx="0" cy="-11" rx="6.5" ry="11" transform="rotate(${d})" fill="${soft}" stroke="${accent}" stroke-width="0.6" opacity="0.85"/>`).join('')}
        <circle r="4.5" fill="${accent}" opacity="0.8"/>
      </g>`;
    motifSvg = `
      <g>${cornerArt}</g>
      <g transform="translate(360 0) scale(-1 1)">${cornerArt}</g>
      <g transform="translate(0 640) scale(1 -1)">${cornerArt}</g>
      <g transform="translate(360 640) scale(-1 -1)">${cornerArt}</g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 640" width="360" height="640">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="360" height="640" fill="url(#bg)"/>
  <rect width="360" height="640" fill="url(#glow)"/>
  ${motifSvg}
  ${frameSvg}

  <!-- Central Invitation Typography -->
  <text x="180" y="206" text-anchor="middle" fill="${accent}" font-family="'Montserrat', sans-serif" font-size="10.5" letter-spacing="3.5" font-weight="600">${escXml(t.eventTitle.toUpperCase())}</text>

  <text x="180" y="274" text-anchor="middle" fill="${ink}" font-family="'${t.fonts.script}', Georgia, serif" font-size="52" font-style="italic">${escXml(t.groom)}</text>
  <text x="180" y="316" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="24" font-style="italic">&amp;</text>
  <text x="180" y="368" text-anchor="middle" fill="${ink}" font-family="'${t.fonts.script}', Georgia, serif" font-size="52" font-style="italic">${escXml(t.bride)}</text>

  <line x1="126" y1="398" x2="234" y2="398" stroke="${accent}" stroke-width="1" opacity="0.7"/>
  <path d="M 180 393 L 185 398 L 180 403 L 175 398 Z" fill="${accent}"/>

  <text x="180" y="432" text-anchor="middle" fill="${ink}" font-family="'${t.fonts.display}', Georgia, serif" font-size="14" letter-spacing="1.4" font-weight="600">${escXml(t.date.toUpperCase())}</text>
  <text x="180" y="458" text-anchor="middle" fill="${muted}" font-family="'Montserrat', sans-serif" font-size="10.5" letter-spacing="1.2">${escXml(t.venue)}</text>

  <!-- Wax Seal Emblem -->
  <circle cx="180" cy="518" r="24" fill="${p.sealBg}" stroke="${p.sealRing}" stroke-width="1.5"/>
  <circle cx="180" cy="518" r="19" fill="none" stroke="${p.sealText}" stroke-width="0.7" stroke-dasharray="2 2" opacity="0.65"/>
  <text x="180" y="523" text-anchor="middle" fill="${p.sealText}" font-family="Georgia, serif" font-size="13" font-weight="700">${gInit}&amp;${bInit}</text>

  <text x="180" y="576" text-anchor="middle" fill="${muted}" font-family="'Montserrat', sans-serif" font-size="9" letter-spacing="2.4">${escXml(t.name.toUpperCase())}</text>
</svg>`;
}

async function main() {
  await fs.mkdir(COVERS_DIR, { recursive: true });

  const now = new Date().toISOString();
  const sqlLines = [
    '-- Seed 30 Premium Digital Wedding Card Templates (WD021 - WD050)',
    `-- Generated at ${now}`,
    '',
  ];
  const localRecords = [];

  for (let i = 0; i < TEMPLATES_30.length; i += 1) {
    const t = TEMPLATES_30[i];
    const fileName = `${t.id.toLowerCase()}.svg`;
    const coverPath = `/covers/${fileName}`;
    await fs.writeFile(path.join(COVERS_DIR, fileName), buildCoverSvg(t), 'utf8');

    const designConfig = {
      layout: t.layout,
      motif: t.motif,
      fonts: t.fonts,
      palette: t.palette,
    };
    const animationConfig = {
      motion: t.motion,
      particle: t.particle,
      swayAmplitude: t.motion === 'gentle-sway' ? 2.4 : 1.2,
      duration: t.motion === 'mandala-spin' ? 90 : 6.2,
      parallax: true,
    };
    const q = encodeURIComponent(t.venue);
    const demoData = {
      slug: t.slug,
      templateId: t.id,
      themeName: t.name,
      themeStyle: `${t.id} • ${t.description}`,
      themeAccent: t.palette.accent,
      badge: t.id,
      eventTitle: t.eventTitle,
      groomShort: t.groom,
      brideShort: t.bride,
      groomFull: `${t.groom} Hakim bin Abdullah`,
      brideFull: `${t.bride} Sofea binti Ahmad`,
      hosts: `Keluarga ${t.groom} & Keluarga ${t.bride}`,
      greeting:
        'Dengan penuh rasa kesyukuran ke hadrat Ilahi, kami menjemput Dato’ / Datin / Tuan / Puan / Encik / Cik sekeluarga ke majlis perkahwinan anakanda kami.',
      isoDate: '2028-08-21T11:30:00+08:00',
      dateText: t.date,
      hijriText: '',
      timeText: '11:30 Pagi – 4:00 Petang',
      venueName: t.venue,
      venueAddress: `${t.venue}, Malaysia`,
      googleMapsUrl: `https://maps.google.com/?q=${q}`,
      wazeUrl: `https://waze.com/ul?q=${q}`,
      schedule: [
        { time: '11:30 Pagi', title: 'Ketibaan Tetamu & Jamuan Makan' },
        { time: '12:45 Tengah Hari', title: 'Ketibaan Pengantin & Bacaan Doa' },
        { time: '2:00 Petang', title: 'Sesi Bersanding & Fotografi' },
        { time: '4:00 Petang', title: 'Majlis Bersurai' },
      ],
      galleryCaptions: [
        { title: 'Pertunangan', subtitle: '2027' },
        { title: 'Pra-Perkahwinan', subtitle: t.name },
        { title: 'Kenangan Abadi', subtitle: `${t.groom} & ${t.bride}` },
      ],
      contacts: [
        { name: `Wakil Keluarga ${t.groom}`, phone: '+601164142959' },
        { name: `${t.groom} (Pengantin)`, phone: '+601164142959' },
      ],
      giftBank: {
        bank: 'Maybank Islamic',
        accountName: `${t.groom} & ${t.bride}`,
        accountNumber: '1640 8821 9904',
      },
      musicTitle: 'Satu Shaf Dibelakangku',
      initialWishes: [
        {
          id: `${t.slug}-w1`,
          name: 'Keluarga & Sahabat',
          attendance: 'Hadir',
          guests: 2,
          message: `Tahniah ${t.groom} & ${t.bride}! Semoga ikatan perkahwinan berkekalan hingga ke Jannah.`,
          createdAt: 'Baru sahaja',
        },
      ],
    };

    const sortOrder = 21 + i;

    sqlLines.push(
      `INSERT OR IGNORE INTO wedding_templates (` +
        `id, slug, name, category, description, cover_image_path, preview_image_path, ` +
        `design_config_json, animation_config_json, demo_data_json, status, sort_order, created_at, updated_at` +
        `) VALUES (` +
        `${sqlStr(t.id)}, ${sqlStr(t.slug)}, ${sqlStr(t.name)}, ${sqlStr(t.category)}, ` +
        `${sqlStr(t.description)}, ${sqlStr(coverPath)}, ${sqlStr(coverPath)}, ` +
        `${sqlStr(JSON.stringify(designConfig))}, ${sqlStr(JSON.stringify(animationConfig))}, ` +
        `${sqlStr(JSON.stringify(demoData))}, 'active', ${sortOrder}, ${sqlStr(now)}, ${sqlStr(now)});`
    );

    localRecords.push({
      id: t.id,
      slug: t.slug,
      name: t.name,
      category: t.category,
      description: t.description,
      coverImagePath: coverPath,
      previewImagePath: coverPath,
      designConfig,
      animationConfig,
      demoData,
      status: 'active',
      sortOrder,
      createdAt: now,
      updatedAt: now,
    });
  }

  await fs.writeFile(SQL_OUT, sqlLines.join('\n') + '\n', 'utf8');
  await fs.writeFile(LOCAL_SEED_OUT, JSON.stringify(localRecords, null, 2), 'utf8');
  console.log(`Generated ${TEMPLATES_30.length} SVG covers in public/covers/ and SQL seed at migrations/0004_seed_30_templates.sql`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
