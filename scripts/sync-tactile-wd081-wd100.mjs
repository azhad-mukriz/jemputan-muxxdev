import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  TACTILE_SPECS,
  TACTILE_CARD_TEMPLATES,
  buildTactileDemoWedding,
} from '../src/data/tactileTemplates81To100.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const COVERS_DIR = path.join(ROOT_DIR, 'public', 'covers');
const SEED_PATH = path.join(ROOT_DIR, 'server', 'templates-seed.json');
const MIGRATION_PATH = path.join(ROOT_DIR, 'migrations', '0010_add_20_tactile_wd081_wd100.sql');

function escXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escSql(str) {
  return String(str || '').replace(/'/g, "''");
}

function renderCoverSvg(spec) {
  const p = spec.palette;
  const gInit = spec.groom.charAt(0).toUpperCase();
  const bInit = spec.bride.charAt(0).toUpperCase();
  const isDark = Boolean(p.coverText);
  const ink = p.coverText || p.text;
  const muted = p.coverMuted || p.muted;
  const foil = p.accentLight || '#C8A45D';

  if (spec.openingStyle === 'tactile-velvet-pocket') {
    const c1 = p.clusterPrimary || p.accent;
    const c2 = p.clusterSecondary || p.bg;
    const leaf = p.clusterLeaf || '#485945';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 640" width="360" height="640">
  <defs>
    <radialGradient id="bg" cx="50%" cy="42%" r="72%">
      <stop offset="0%" stop-color="${p.surface}"/>
      <stop offset="100%" stop-color="${p.bg}"/>
    </radialGradient>
    <linearGradient id="env" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p.coverFlap || p.coverTop}"/>
      <stop offset="100%" stop-color="${p.coverBottom}"/>
    </linearGradient>
    <radialGradient id="seal" cx="32%" cy="28%" r="72%">
      <stop offset="0%" stop-color="${p.sealRing}"/>
      <stop offset="60%" stop-color="${p.sealBg}"/>
      <stop offset="100%" stop-color="${p.sealBg}"/>
    </radialGradient>
    <filter id="sh" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000000" flood-opacity="0.24"/>
    </filter>
  </defs>
  <rect width="360" height="640" fill="url(#bg)"/>
  <rect x="16" y="16" width="328" height="608" fill="none" stroke="${foil}" stroke-width="0.9" opacity="0.48"/>
  <!-- Flanking Botanical / Theme Edge Clusters -->
  <g opacity="0.92">
    <ellipse cx="42" cy="272" rx="18" ry="8" transform="rotate(-32 42 272)" fill="${leaf}"/>
    <ellipse cx="48" cy="348" rx="18" ry="8" transform="rotate(28 48 348)" fill="${leaf}"/>
    <circle cx="38" cy="306" r="18" fill="${c1}" stroke="${foil}" stroke-width="0.8"/>
    <circle cx="38" cy="306" r="9" fill="${c2}" opacity="0.9"/>
    <ellipse cx="318" cy="272" rx="18" ry="8" transform="rotate(32 318 272)" fill="${leaf}"/>
    <ellipse cx="312" cy="348" rx="18" ry="8" transform="rotate(-28 312 348)" fill="${leaf}"/>
    <circle cx="322" cy="306" r="18" fill="${c1}" stroke="${foil}" stroke-width="0.8"/>
    <circle cx="322" cy="306" r="9" fill="${c2}" opacity="0.9"/>
  </g>
  <!-- Pocket Envelope Shell -->
  <g filter="url(#sh)">
    <rect x="36" y="206" width="288" height="214" rx="6" fill="url(#env)"/>
    <polygon points="36,420 180,296 324,420" fill="${p.coverBottom}" opacity="0.95"/>
    <polyline points="36,420 180,296 324,420" fill="none" stroke="${foil}" stroke-width="1" opacity="0.5"/>
    <!-- Top Triangular Flap -->
    <polygon points="36,206 324,206 180,342" fill="${p.coverFlap || p.coverTop}"/>
    <polyline points="44,210 180,334 316,210" fill="none" stroke="${foil}" stroke-width="0.9" opacity="0.6"/>
  </g>
  <text x="180" y="232" text-anchor="middle" fill="${muted}" font-family="'Montserrat', sans-serif" font-size="7.5" letter-spacing="2.8" font-weight="600">${escXml(spec.eventTitle.toUpperCase())}</text>
  <text x="180" y="268" text-anchor="middle" fill="${ink}" font-family="'Great Vibes', Georgia, serif" font-size="28">${escXml(spec.groom)} &amp; ${escXml(spec.bride)}</text>
  <!-- 3D Wax Seal -->
  <circle cx="180" cy="336" r="28" fill="url(#seal)" stroke="${p.sealRing}" stroke-width="1.6"/>
  <circle cx="180" cy="336" r="21" fill="none" stroke="${p.sealText}" stroke-width="0.8" stroke-dasharray="2.5 2.5" opacity="0.65"/>
  <text x="180" y="341" text-anchor="middle" fill="${p.sealText}" font-family="Georgia, serif" font-size="12.5" font-weight="700">${gInit}&amp;${bInit}</text>
  <text x="180" y="400" text-anchor="middle" fill="${muted}" font-family="'Montserrat', sans-serif" font-size="8" letter-spacing="1.8">${escXml(spec.dateText.toUpperCase())}</text>
  <text x="180" y="492" text-anchor="middle" fill="${p.text}" font-family="'Montserrat', sans-serif" font-size="9.5" letter-spacing="3.2" font-weight="700">CLICK TO OPEN</text>
  <text x="180" y="576" text-anchor="middle" fill="${p.muted}" font-family="'Montserrat', sans-serif" font-size="8.5" letter-spacing="2">${escXml(spec.name.toUpperCase())}</text>
</svg>`;
  }

  if (spec.openingStyle === 'tactile-deboss-bifold') {
    const hi = p.debossHighlight || (isDark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.92)');
    const sh = p.debossShadow || (isDark ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.16)');
    const kintsugi =
      spec.id === 'WD091'
        ? `<path d="M 18 46 L 86 154 L 180 320 L 290 142 L 344 74 M 180 320 L 94 468 L 28 606 M 180 320 L 266 456 L 336 594" fill="none" stroke="${foil}" stroke-width="2" opacity="0.85"/>`
        : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 640" width="360" height="640">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${p.coverTop}"/>
      <stop offset="50%" stop-color="${p.coverBottom}"/>
      <stop offset="100%" stop-color="${p.coverTop}"/>
    </linearGradient>
    <radialGradient id="seal" cx="32%" cy="28%" r="72%">
      <stop offset="0%" stop-color="${p.sealRing}"/>
      <stop offset="60%" stop-color="${p.sealBg}"/>
      <stop offset="100%" stop-color="${p.sealBg}"/>
    </radialGradient>
  </defs>
  <rect width="360" height="640" fill="url(#bg)"/>
  <!-- Dual-offset Blind-Deboss Relief Arch & Botanical Curves -->
  <g transform="translate(1.8, 2)" stroke="${sh}" fill="none" stroke-width="2">
    <path d="M 28 604 L 28 168 C 28 84, 332 84, 332 168 L 332 604"/>
    <path d="M 22 40 C 78 86, 104 148, 152 206 M 338 40 C 282 86, 256 148, 208 206"/>
    <path d="M 22 600 C 78 554, 104 492, 152 434 M 338 600 C 282 554, 256 492, 208 434"/>
  </g>
  <g transform="translate(-1.2, -1.2)" stroke="${hi}" fill="none" stroke-width="2">
    <path d="M 28 604 L 28 168 C 28 84, 332 84, 332 168 L 332 604"/>
    <path d="M 22 40 C 78 86, 104 148, 152 206 M 338 40 C 282 86, 256 148, 208 206"/>
    <path d="M 22 600 C 78 554, 104 492, 152 434 M 338 600 C 282 554, 256 492, 208 434"/>
  </g>
  ${kintsugi}
  <!-- Center Bi-Fold Seam -->
  <line x1="179.5" y1="0" x2="179.5" y2="640" stroke="${sh}" stroke-width="1.2"/>
  <line x1="181" y1="0" x2="181" y2="640" stroke="${hi}" stroke-width="0.9"/>
  <text x="180" y="204" text-anchor="middle" fill="${isDark ? foil : muted}" font-family="'Montserrat', sans-serif" font-size="8.5" letter-spacing="3.2" font-weight="600">${escXml(spec.eventTitle.toUpperCase())}</text>
  <text x="180" y="254" text-anchor="middle" fill="${ink}" font-family="'Great Vibes', Georgia, serif" font-size="38">${escXml(spec.groom)} &amp; ${escXml(spec.bride)}</text>
  <!-- Center Engraved Wax Seal -->
  <circle cx="180" cy="328" r="32" fill="url(#seal)" stroke="${p.sealRing}" stroke-width="1.8"/>
  <circle cx="180" cy="328" r="24" fill="none" stroke="${p.sealText}" stroke-width="0.9" stroke-dasharray="2.5 2.5" opacity="0.65"/>
  <text x="180" y="334" text-anchor="middle" fill="${p.sealText}" font-family="Georgia, serif" font-size="14" font-weight="700">${gInit}&amp;${bInit}</text>
  <text x="180" y="408" text-anchor="middle" fill="${muted}" font-family="'Montserrat', sans-serif" font-size="8.5" letter-spacing="1.8">${escXml(spec.dateText.toUpperCase())}</text>
  <text x="180" y="440" text-anchor="middle" fill="${ink}" font-family="'Montserrat', sans-serif" font-size="9" letter-spacing="3" font-weight="700">CLICK TO OPEN</text>
  <text x="180" y="576" text-anchor="middle" fill="${isDark ? foil : muted}" font-family="'Montserrat', sans-serif" font-size="8.5" letter-spacing="2">${escXml(spec.name.toUpperCase())}</text>
</svg>`;
  }

  // Style C: Diagonal Cross-Fold Embossed Envelope
  const hi = p.debossHighlight || 'rgba(255,255,255,0.92)';
  const sh = p.debossShadow || 'rgba(0,0,0,0.16)';
  const redThread = spec.hasRedThread
    ? `<path d="M 0 324 Q 90 330 180 326 Q 270 322 360 328" fill="none" stroke="#B91C1C" stroke-width="1.6"/>
       <path d="M 180 326 C 166 368 152 398 136 426 M 180 326 C 194 364 210 392 222 418" fill="none" stroke="#B91C1C" stroke-width="1.3"/>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 640" width="360" height="640">
  <defs>
    <radialGradient id="seal" cx="32%" cy="28%" r="72%">
      <stop offset="0%" stop-color="${p.sealRing}"/>
      <stop offset="60%" stop-color="${p.sealBg}"/>
      <stop offset="100%" stop-color="${p.sealBg}"/>
    </radialGradient>
  </defs>
  <rect width="360" height="640" fill="${p.coverBottom}"/>
  <polygon points="0,0 180,320 0,640" fill="${p.coverTop}"/>
  <polygon points="360,0 180,320 360,640" fill="${p.coverTop}"/>
  <polygon points="0,0 360,0 180,326" fill="${p.coverFlap || p.coverTop}"/>
  <!-- Dual-offset Blind-Deboss Relief Pattern -->
  <g transform="translate(1.8, 2)" stroke="${sh}" fill="none" stroke-width="1.8">
    <ellipse cx="180" cy="320" rx="134" ry="222"/>
    <path d="M 96 146 L 114 90 L 132 146 M 162 146 L 180 76 L 198 146 M 228 146 L 246 90 L 264 146"/>
    <path d="M 96 494 L 114 550 L 132 494 M 162 494 L 180 564 L 198 494 M 228 494 L 246 550 L 264 494"/>
  </g>
  <g transform="translate(-1.2, -1.2)" stroke="${hi}" fill="none" stroke-width="1.8">
    <ellipse cx="180" cy="320" rx="134" ry="222"/>
    <path d="M 96 146 L 114 90 L 132 146 M 162 146 L 180 76 L 198 146 M 228 146 L 246 90 L 264 146"/>
    <path d="M 96 494 L 114 550 L 132 494 M 162 494 L 180 564 L 198 494 M 228 494 L 246 550 L 264 494"/>
  </g>
  <!-- Cross-Fold Diagonal Seams -->
  <line x1="0" y1="0" x2="360" y2="640" stroke="${sh}" stroke-width="1.5"/>
  <line x1="360" y1="0" x2="0" y2="640" stroke="${sh}" stroke-width="1.5"/>
  <line x1="1.2" y1="0" x2="361" y2="640" stroke="${hi}" stroke-width="0.9"/>
  <line x1="358.8" y1="0" x2="-1" y2="640" stroke="${hi}" stroke-width="0.9"/>
  ${redThread}
  <text x="180" y="206" text-anchor="middle" fill="${muted}" font-family="'Montserrat', sans-serif" font-size="8.5" letter-spacing="3.2" font-weight="600">${escXml(spec.eventTitle.toUpperCase())}</text>
  <text x="180" y="254" text-anchor="middle" fill="${ink}" font-family="'Great Vibes', Georgia, serif" font-size="36">${escXml(spec.groom)} &amp; ${escXml(spec.bride)}</text>
  <!-- Center Cross-Fold Wax Stamp -->
  <circle cx="180" cy="326" r="32" fill="url(#seal)" stroke="${p.sealRing}" stroke-width="1.8"/>
  <circle cx="180" cy="326" r="24" fill="none" stroke="${p.sealText}" stroke-width="0.9" stroke-dasharray="2.5 2.5" opacity="0.65"/>
  <text x="180" y="332" text-anchor="middle" fill="${p.sealText}" font-family="Georgia, serif" font-size="14" font-weight="700">${gInit}&amp;${bInit}</text>
  <text x="180" y="408" text-anchor="middle" fill="${muted}" font-family="'Montserrat', sans-serif" font-size="8.5" letter-spacing="1.8">${escXml(spec.dateText.toUpperCase())}</text>
  <text x="180" y="440" text-anchor="middle" fill="${ink}" font-family="'Montserrat', sans-serif" font-size="9" letter-spacing="3" font-weight="700">CLICK TO OPEN</text>
  <text x="180" y="576" text-anchor="middle" fill="${muted}" font-family="'Montserrat', sans-serif" font-size="8.5" letter-spacing="2">${escXml(spec.name.toUpperCase())}</text>
</svg>`;
}

async function main() {
  await fs.mkdir(COVERS_DIR, { recursive: true });

  // 1. Write 20 SVG cover thumbnails
  for (const spec of TACTILE_SPECS) {
    const svg = renderCoverSvg(spec);
    const outPath = path.join(COVERS_DIR, `${spec.id.toLowerCase()}.svg`);
    await fs.writeFile(outPath, svg, 'utf8');
  }

  // 2. Build template seed records
  const nowIso = new Date().toISOString();
  const newRecords = TACTILE_SPECS.map((spec, idx) => {
    const tpl = TACTILE_CARD_TEMPLATES[spec.id];
    const demo = buildTactileDemoWedding(spec);
    return {
      id: spec.id,
      slug: spec.slug,
      name: spec.name,
      category: spec.category,
      description: spec.description,
      coverImagePath: `/covers/${spec.id.toLowerCase()}.svg`,
      previewImagePath: `/covers/${spec.id.toLowerCase()}.svg`,
      designConfig: tpl.designConfig,
      animationConfig: tpl.animationConfig,
      demoData: demo,
      status: 'active',
      sortOrder: 81 + idx,
    };
  });

  // 3. Merge into server/templates-seed.json (keep WD021-WD080 intact)
  const existingRaw = await fs.readFile(SEED_PATH, 'utf8');
  const existing = JSON.parse(existingRaw);
  const newIds = new Set(newRecords.map((r) => r.id));
  const filtered = existing.filter((item) => !newIds.has(item.id));
  const merged = [...filtered, ...newRecords];
  await fs.writeFile(SEED_PATH, JSON.stringify(merged, null, 2), 'utf8');

  // 4. Write D1 SQL Migration 0010_add_20_tactile_wd081_wd100.sql
  const sqlLines = [
    '-- Add 20 Bespoke Tactile Luxury Stationery Wedding Templates (WD081 - WD100)',
    ...newRecords.map(
      (r) =>
        `INSERT OR REPLACE INTO wedding_templates (id, slug, name, category, description, cover_image_path, preview_image_path, design_config_json, animation_config_json, demo_data_json, status, sort_order, created_at, updated_at) VALUES ('${escSql(r.id)}','${escSql(r.slug)}','${escSql(r.name)}','${escSql(r.category)}','${escSql(r.description)}','${escSql(r.coverImagePath)}','${escSql(r.previewImagePath)}','${escSql(JSON.stringify(r.designConfig))}','${escSql(JSON.stringify(r.animationConfig))}','${escSql(JSON.stringify(r.demoData))}','active',${r.sortOrder},'${nowIso}','${nowIso}');`
    ),
  ];
  await fs.writeFile(MIGRATION_PATH, sqlLines.join('\n') + '\n', 'utf8');

  console.log(
    `Generated ${TACTILE_SPECS.length} SVG covers, updated server/templates-seed.json (total: ${merged.length}), and wrote migrations/0010_add_20_tactile_wd081_wd100.sql.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
