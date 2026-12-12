import React, { useId } from 'react';
import { motion } from 'framer-motion';

const RISING_MOTES = [
  { id: 'm1', left: '12%', size: 4, delay: 0, dur: 8.5, drift: 14 },
  { id: 'm2', left: '26%', size: 5.5, delay: 1.6, dur: 9.8, drift: -12 },
  { id: 'm3', left: '41%', size: 3.5, delay: 3.2, dur: 7.9, drift: 16 },
  { id: 'm4', left: '58%', size: 5, delay: 0.8, dur: 9.2, drift: -14 },
  { id: 'm5', left: '74%', size: 4, delay: 2.5, dur: 8.4, drift: 12 },
  { id: 'm6', left: '87%', size: 4.5, delay: 4.1, dur: 10.1, drift: -16 },
];

const DRIFTING_PETALS = [
  { id: 'p1', left: '9%', size: 14, delay: 0, dur: 10.5, drift: 26, rx: 140, ry: 220 },
  { id: 'p2', left: '24%', size: 12, delay: 2.1, dur: 11.8, drift: -20, rx: -160, ry: 180 },
  { id: 'p3', left: '42%', size: 15, delay: 3.9, dur: 10.2, drift: 24, rx: 180, ry: -200 },
  { id: 'p4', left: '61%', size: 13, delay: 1.1, dur: 12.1, drift: -22, rx: -120, ry: 240 },
  { id: 'p5', left: '79%', size: 14, delay: 2.9, dur: 10.9, drift: 18, rx: 150, ry: -180 },
  { id: 'p6', left: '90%', size: 11, delay: 4.8, dur: 11.4, drift: -18, rx: -180, ry: 160 },
];

const STAR_POINTS = [
  { id: 's1', left: '12%', top: '13%', size: 10, delay: 0, dur: 3.8 },
  { id: 's2', left: '84%', top: '11%', size: 12, delay: 0.7, dur: 4.4 },
  { id: 's3', left: '22%', top: '34%', size: 8, delay: 1.4, dur: 3.6 },
  { id: 's4', left: '88%', top: '38%', size: 10, delay: 0.4, dur: 4.9 },
  { id: 's5', left: '10%', top: '62%', size: 11, delay: 2.1, dur: 4.1 },
  { id: 's6', left: '82%', top: '68%', size: 9, delay: 1.2, dur: 4.6 },
  { id: 's7', left: '48%', top: '8%', size: 11, delay: 1.8, dur: 3.9 },
  { id: 's8', left: '34%', top: '86%', size: 9, delay: 2.5, dur: 4.3 },
  { id: 's9', left: '72%', top: '88%', size: 12, delay: 0.9, dur: 4.7 },
];

/** Subtle cotton paper grain via SVG feTurbulence filter (opacity 0.04) */
function CottonGrainOverlay({ uid }) {
  const filterId = `cotton-grain-${uid}`;
  return (
    <svg className="orn-grain-svg" aria-hidden="true">
      <filter id={filterId}>
        <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} opacity="0.04" />
    </svg>
  );
}

/** Phalaenopsis Orchid Blossom (WD002) */
function OrchidBlossom({ cx, cy, scale = 1, rot = 0, stroke = '#26382e', gold = '#d4af37' }) {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rot}) scale(${scale})`}>
      {/* Upper dorsal sepal + lateral sepals */}
      <path d="M 0 0 C -8 -12, -10 -24, 0 -28 C 10 -24, 8 -12, 0 0 Z" fill="#ffffff" fillOpacity="0.92" stroke={stroke} strokeWidth="0.7" />
      <path d="M 0 0 C -18 -14, -30 -8, -28 4 C -24 14, -10 10, 0 0 Z" fill="#ffffff" fillOpacity="0.9" stroke={stroke} strokeWidth="0.7" />
      <path d="M 0 0 C 18 -14, 30 -8, 28 4 C 24 14, 10 10, 0 0 Z" fill="#ffffff" fillOpacity="0.9" stroke={stroke} strokeWidth="0.7" />
      <path d="M 0 0 C -12 8, -16 20, -6 24 C 2 24, 4 12, 0 0 Z" fill="#f7faf7" fillOpacity="0.88" stroke={stroke} strokeWidth="0.65" />
      <path d="M 0 0 C 12 8, 16 20, 6 24 C -2 24, -4 12, 0 0 Z" fill="#f7faf7" fillOpacity="0.88" stroke={stroke} strokeWidth="0.65" />
      {/* Champagne lip */}
      <path d="M 0 -2 C -4 4, -5 10, 0 13 C 5 10, 4 4, 0 -2 Z" fill={gold} fillOpacity="0.85" />
      <circle cx="0" cy="0" r="2.2" fill={stroke} opacity="0.75" />
    </g>
  );
}

/** Cherry Blossom Flower (WD009) */
function SakuraFlower({ cx, cy, scale = 1, rot = 0 }) {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rot}) scale(${scale})`}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d="M 0 0 C -7 -6, -9 -18, -2 -21 L 0 -17 L 2 -21 C 9 -18, 7 -6, 0 0 Z"
          transform={`rotate(${deg})`}
          fill="#f9d8df"
          fillOpacity="0.92"
          stroke="#b76e79"
          strokeWidth="0.55"
        />
      ))}
      <circle cx="0" cy="0" r="2.6" fill="#b76e79" opacity="0.82" />
      <circle cx="-2.4" cy="-2" r="0.9" fill="#f5e1a4" />
      <circle cx="2.5" cy="-1.5" r="0.9" fill="#f5e1a4" />
      <circle cx="0.5" cy="2.6" r="0.9" fill="#f5e1a4" />
    </g>
  );
}

export const BOUTIQUE_IDS = new Set([
  'WD001', 'WD002', 'WD003', 'WD004', 'WD005',
  'WD006', 'WD007', 'WD008', 'WD009', 'WD010',
]);

export default function BoutiqueOrnaments({
  templateId,
  palette = {},
  isOpen = true,
  isDarkSurface = false,
  dateStamp = '12 • 12 • 2026',
}) {
  const uid = useId().replace(/:/g, '');
  const shimmerId = `btq-shimmer-${uid}`;
  const orbId = `btq-orb-${uid}`;
  const drawEase = [0.22, 1, 0.36, 1];

  // 1. WD001 — Nusantara Songket & Emas (Royal Heritage)
  if (templateId === 'WD001') {
    const gold = '#c5a059';
    const burgundy = isDarkSurface ? '#f2dfb3' : '#5e1224';
    return (
      <div className="orn-layer" aria-hidden="true">
        <CottonGrainOverlay uid={uid} />
        <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={shimmerId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={gold} stopOpacity="0" />
              <stop offset="50%" stopColor="#fff4d1" stopOpacity="0.95" />
              <stop offset="100%" stopColor={gold} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Songket Pucuk Rebung (Bamboo Shoot) Top Geometric Border */}
          <g fill="none" stroke={gold} strokeWidth="0.95" opacity={isDarkSurface ? '0.68' : '0.52'}>
            <line x1="16" y1="22" x2="344" y2="22" strokeWidth="1.2" />
            <line x1="16" y1="26" x2="344" y2="26" strokeWidth="0.6" />
            {[28, 60, 92, 124, 156, 188, 220, 252, 284, 316].map((x) => (
              <g key={`pt-${x}`}>
                <polygon points={`${x},26 ${x + 16},58 ${x + 32},26`} fill={gold} fillOpacity="0.1" />
                <polygon points={`${x + 6},26 ${x + 16},46 ${x + 26},26`} />
                <circle cx={x + 16} cy="34" r="1.6" fill={gold} />
              </g>
            ))}
          </g>

          {/* Songket Pucuk Rebung Bottom Geometric Border */}
          <g fill="none" stroke={gold} strokeWidth="0.95" opacity={isDarkSurface ? '0.68' : '0.52'}>
            <line x1="16" y1="618" x2="344" y2="618" strokeWidth="1.2" />
            <line x1="16" y1="614" x2="344" y2="614" strokeWidth="0.6" />
            {[28, 60, 92, 124, 156, 188, 220, 252, 284, 316].map((x) => (
              <g key={`pb-${x}`}>
                <polygon points={`${x},614 ${x + 16},582 ${x + 32},614`} fill={gold} fillOpacity="0.1" />
                <polygon points={`${x + 6},614 ${x + 16},594 ${x + 26},614`} />
                <circle cx={x + 16} cy="606" r="1.6" fill={gold} />
              </g>
            ))}
          </g>

          {/* Central Octagonal Bunga Pecah Lapan Watermark Medallion */}
          <motion.g
            transform="translate(180, 320)"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 140, repeat: Infinity, ease: 'linear' }}
            opacity={isDarkSurface ? '0.16' : '0.12'}
          >
            <rect x="-78" y="-78" width="156" height="156" fill="none" stroke={gold} strokeWidth="1.2" />
            <rect x="-78" y="-78" width="156" height="156" fill="none" stroke={gold} strokeWidth="1.2" transform="rotate(45)" />
            <circle cx="0" cy="0" r="108" fill="none" stroke={burgundy} strokeWidth="0.8" strokeDasharray="3 5" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <path
                key={deg}
                d="M 0 -18 C -10 -34, -10 -56, 0 -70 C 10 -56, 10 -34, 0 -18 Z"
                transform={`rotate(${deg})`}
                fill={gold}
                fillOpacity="0.35"
                stroke={gold}
                strokeWidth="0.7"
              />
            ))}
          </motion.g>

          {/* Embossed Double Perimeter Border */}
          <motion.rect
            x="16"
            y="16"
            width="328"
            height="608"
            rx="10"
            fill="none"
            stroke={gold}
            strokeWidth="1.3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isOpen ? 1 : 0.85 }}
            transition={{ duration: 1.5, ease: drawEase }}
          />
          <motion.rect
            x="16"
            y="16"
            width="328"
            height="608"
            rx="10"
            fill="none"
            stroke={`url(#${shimmerId})`}
            strokeWidth="2.2"
            animate={{ opacity: [0, 0.85, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>

        {/* Rising 24k Gold Dust Motes */}
        <div className="orn-particles" aria-hidden="true">
          {RISING_MOTES.map((m) => (
            <motion.span
              key={m.id}
              className="orn-gold-mote"
              style={{ left: m.left, width: m.size, height: m.size, background: gold }}
              initial={{ y: '104%', x: 0, opacity: 0 }}
              animate={{ y: ['104%', '-6%'], x: [0, m.drift, -m.drift * 0.5], opacity: [0, 0.85, 0.75, 0] }}
              transition={{ duration: m.dur, delay: m.delay, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </div>
      </div>
    );
  }

  // 2. WD002 — Taman Orkid Putih (Botanical Vellum & Glass)
  if (templateId === 'WD002') {
    const olive = '#26382e';
    const gold = '#d4af37';
    return (
      <div className="orn-layer" aria-hidden="true">
        <CottonGrainOverlay uid={uid} />
        <div
          className="orn-ambient-wash"
          style={{
            background:
              'radial-gradient(circle at 18% 12%, rgba(255,255,255,0.72) 0%, transparent 48%), radial-gradient(circle at 86% 86%, rgba(212,175,55,0.14) 0%, transparent 50%)',
          }}
        />
        <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
          {/* Top-Left Swaying Phalaenopsis Orchid Branch (6s sinusoidal loop) */}
          <motion.g
            animate={{ rotate: [-2.4, 2.4, -2.4] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '14px', originY: '18px' }}
          >
            <path d="M 8 10 C 48 48, 92 78, 138 118" fill="none" stroke={olive} strokeWidth="1.4" opacity="0.65" />
            <ellipse cx="42" cy="48" rx="14" ry="6" transform="rotate(-24 42 48)" fill="#9cb5a4" fillOpacity="0.55" />
            <ellipse cx="64" cy="72" rx="12" ry="5" transform="rotate(28 64 72)" fill="#7d9a86" fillOpacity="0.5" />
            <OrchidBlossom cx={68} cy={52} scale={0.95} rot={-14} stroke={olive} gold={gold} />
            <OrchidBlossom cx={108} cy={84} scale={0.82} rot={12} stroke={olive} gold={gold} />
            <OrchidBlossom cx={34} cy={92} scale={0.68} rot={-28} stroke={olive} gold={gold} />
          </motion.g>

          {/* Bottom-Right Swaying Eucalyptus & Orchid Spray */}
          <motion.g
            animate={{ rotate: [2.2, -2.2, 2.2] }}
            transition={{ duration: 6, delay: 0.9, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '346px', originY: '622px' }}
          >
            <path d="M 352 630 C 308 588, 268 556, 224 522" fill="none" stroke={olive} strokeWidth="1.4" opacity="0.65" />
            <ellipse cx="312" cy="588" rx="13" ry="5.5" transform="rotate(26 312 588)" fill="#9cb5a4" fillOpacity="0.55" />
            <ellipse cx="288" cy="560" rx="11" ry="4.5" transform="rotate(-24 288 560)" fill="#7d9a86" fillOpacity="0.5" />
            <OrchidBlossom cx={294} cy={578} scale={0.92} rot={16} stroke={olive} gold={gold} />
            <OrchidBlossom cx={254} cy={546} scale={0.78} rot={-12} stroke={olive} gold={gold} />
          </motion.g>

          {/* Delicate Champagne Pill Frame */}
          <motion.rect
            x="22"
            y="22"
            width="316"
            height="596"
            rx="158"
            fill="none"
            stroke={gold}
            strokeWidth="1"
            opacity="0.52"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isOpen ? 1 : 0.85 }}
            transition={{ duration: 1.6, ease: drawEase }}
          />
        </svg>
      </div>
    );
  }

  // 3. WD003 — Istana Maghribi (Modern Islamic Arabesque)
  if (templateId === 'WD003') {
    const brass = '#b8860b';
    const emerald = isDarkSurface ? '#e6cf99' : '#0f3d3e';
    const keyholeOuter =
      'M 24 614 L 24 210 C 24 166, 62 146, 52 114 C 46 86, 114 54, 180 22 C 246 54, 314 86, 308 114 C 298 146, 336 166, 336 210 L 336 614 Z';
    const keyholeInner =
      'M 34 604 L 34 214 C 34 174, 70 156, 62 122 C 58 96, 120 66, 180 34 C 240 66, 302 96, 298 122 C 290 156, 326 174, 326 214 L 326 604 Z';
    return (
      <div className="orn-layer" aria-hidden="true">
        <CottonGrainOverlay uid={uid} />
        {/* Rotating 8-Pointed Islamic Khatam Watermark */}
        <div className="orn-islamic-center" style={{ opacity: isDarkSurface ? 0.14 : 0.1 }}>
          <motion.svg
            viewBox="0 0 260 260"
            className="orn-islamic-star"
            animate={{ rotate: 360 }}
            transition={{ duration: 110, repeat: Infinity, ease: 'linear' }}
          >
            <rect x="44" y="44" width="172" height="172" fill="none" stroke={brass} strokeWidth="1.2" />
            <rect x="44" y="44" width="172" height="172" fill="none" stroke={brass} strokeWidth="1.2" transform="rotate(45 130 130)" />
            <circle cx="130" cy="130" r="116" fill="none" stroke={emerald} strokeWidth="0.9" strokeDasharray="3 4" />
            <polygon
              points="130,72 146,114 188,130 146,146 130,188 114,146 72,130 114,114"
              fill="none"
              stroke={brass}
              strokeWidth="1.1"
            />
          </motion.svg>
        </div>

        <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
          <motion.path
            d={keyholeOuter}
            fill="none"
            stroke={brass}
            strokeWidth="1.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isOpen ? 1 : 0.85 }}
            transition={{ duration: 1.8, ease: drawEase }}
          />
          <motion.path
            d={keyholeInner}
            fill="none"
            stroke={emerald}
            strokeWidth="0.9"
            strokeOpacity="0.65"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isOpen ? 1 : 0.8 }}
            transition={{ duration: 1.8, delay: 0.18, ease: drawEase }}
          />
          {/* Moorish Apex Finial */}
          <polygon points="180,10 185,22 180,30 175,22" fill={brass} opacity="0.9" />
        </svg>
      </div>
    );
  }

  // 4. WD004 — Vogue Editorial Noir & Ivory (High-Fashion Magazine)
  if (templateId === 'WD004') {
    const ink = isDarkSurface ? '#ffffff' : '#111111';
    const crimson = '#881337';
    return (
      <div className="orn-layer" aria-hidden="true">
        <CottonGrainOverlay uid={uid} />
        <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
          {/* Hairline horizontal rules expanding from center */}
          <motion.line
            x1="24"
            y1="38"
            x2="336"
            y2="38"
            stroke={ink}
            strokeWidth="0.9"
            strokeOpacity="0.35"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isOpen ? 1 : 0.8 }}
            transition={{ duration: 0.9, ease: drawEase }}
            style={{ originX: '180px' }}
          />
          <motion.line
            x1="24"
            y1="602"
            x2="336"
            y2="602"
            stroke={ink}
            strokeWidth="0.9"
            strokeOpacity="0.35"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isOpen ? 1 : 0.8 }}
            transition={{ duration: 0.9, delay: 0.1, ease: drawEase }}
            style={{ originX: '180px' }}
          />
          {/* Asymmetric Left Editorial Margin Rule */}
          <line x1="42" y1="38" x2="42" y2="602" stroke={ink} strokeWidth="0.65" strokeOpacity="0.22" />
          {/* Crimson Editorial Accent Bar */}
          <motion.rect
            x="24"
            y="38"
            width="56"
            height="2.5"
            fill={crimson}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.25, ease: drawEase }}
            style={{ originX: '24px' }}
          />
          {/* Vertical Rotated Date Stamp on Left Margin */}
          <text
            x="28"
            y="320"
            textAnchor="middle"
            fill={ink}
            fillOpacity="0.48"
            fontFamily="Montserrat, sans-serif"
            fontSize="7.5"
            fontWeight="500"
            letterSpacing="3.4"
            transform="rotate(-90 28 320)"
          >
            {dateStamp} &middot; EDITION NO. 04
          </text>
        </svg>
      </div>
    );
  }

  // 5. WD005 — Senja di Pantai (Terracotta & Coastal Sunset)
  if (templateId === 'WD005') {
    const terra = '#b85d43';
    const peach = '#e6b8a2';
    return (
      <div className="orn-layer" aria-hidden="true">
        <CottonGrainOverlay uid={uid} />
        <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id={orbId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#d97a58" stopOpacity="0.52" />
              <stop offset="60%" stopColor={peach} stopOpacity="0.32" />
              <stop offset="100%" stopColor={peach} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Rising Watercolor Sunset Disc */}
          <motion.circle
            cx="180"
            cy="228"
            r="96"
            fill={`url(#${orbId})`}
            initial={{ cy: 268, opacity: 0.2 }}
            animate={{ cy: isOpen ? 220 : 254, opacity: 0.9 }}
            transition={{ duration: 1.5, ease: drawEase }}
          />

          {/* Organic Coastal Arch */}
          <motion.path
            d="M 24 612 L 24 192 C 24 88, 336 88, 336 192 L 336 612 Z"
            fill="none"
            stroke={terra}
            strokeWidth="1.25"
            strokeOpacity="0.52"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isOpen ? 1 : 0.85 }}
            transition={{ duration: 1.4, ease: drawEase }}
          />

          {/* Line-Art Pampas Grass & Dried Palm Fronds (Parting Left & Right) */}
          <motion.g
            stroke={terra}
            fill="none"
            strokeWidth="1"
            opacity="0.55"
            animate={{ x: isOpen ? -4 : 0, rotate: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '28px', originY: '600px' }}
          >
            <path d="M 24 610 Q 52 520 74 446" strokeWidth="1.25" />
            <path d="M 52 522 Q 36 502 24 494 M 58 500 Q 42 478 30 468 M 66 474 Q 52 454 42 444" />
            <path d="M 56 510 Q 78 492 92 486 M 64 486 Q 84 470 96 464" />
          </motion.g>
          <motion.g
            stroke={terra}
            fill="none"
            strokeWidth="1"
            opacity="0.55"
            animate={{ x: isOpen ? 4 : 0, rotate: [1.5, -1.5, 1.5] }}
            transition={{ duration: 6.5, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '332px', originY: '600px' }}
          >
            <path d="M 336 610 Q 308 520 286 446" strokeWidth="1.25" />
            <path d="M 308 522 Q 324 502 336 494 M 302 500 Q 318 478 330 468 M 294 474 Q 308 454 318 444" />
            <path d="M 304 510 Q 282 492 268 486 M 296 486 Q 276 470 264 464" />
          </motion.g>
        </svg>
      </div>
    );
  }

  // 6. WD006 — Seri Kebaya Nyonya (Peranakan Porcelain & Pastel)
  if (templateId === 'WD006') {
    const peony = '#d98a9c';
    const periwinkle = '#4a6b82';
    const gold = '#c69c6d';
    return (
      <div className="orn-layer" aria-hidden="true">
        <CottonGrainOverlay uid={uid} />
        <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
          {/* Scalloped Kebaya Sulam Lace Perimeter */}
          <g fill="none" stroke={gold} strokeWidth="1.05" opacity="0.62">
            <rect x="20" y="20" width="320" height="600" rx="16" strokeDasharray="6 4" />
            <rect x="28" y="28" width="304" height="584" rx="12" stroke={periwinkle} strokeOpacity="0.35" />
          </g>
          {/* Scalloped Lace Arcs Top & Bottom */}
          <g fill="none" stroke={peony} strokeWidth="1.15" opacity="0.68">
            {[40, 80, 120, 160, 200, 240, 280].map((x) => (
              <path key={`lt-${x}`} d={`M ${x} 28 Q ${x + 20} 44 ${x + 40} 28`} />
            ))}
            {[40, 80, 120, 160, 200, 240, 280].map((x) => (
              <path key={`lb-${x}`} d={`M ${x} 612 Q ${x + 20} 596 ${x + 40} 612`} />
            ))}
          </g>
          {/* Corner Kamcheng Peony Blossoms & Phoenix Flourishes */}
          <motion.g
            initial={{ scale: 0.85, opacity: 0.5 }}
            animate={{ scale: isOpen ? 1 : 0.9, opacity: 0.9 }}
            transition={{ duration: 1.1, ease: drawEase }}
          >
            {[
              { cx: 48, cy: 52, rot: 0 },
              { cx: 312, cy: 52, rot: 90 },
              { cx: 48, cy: 588, rot: -90 },
              { cx: 312, cy: 588, rot: 180 },
            ].map((c, idx) => (
              <g key={idx} transform={`translate(${c.cx}, ${c.cy}) rotate(${c.rot})`}>
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <path
                    key={deg}
                    d="M 0 0 C -7 -5, -9 -15, 0 -17 C 9 -15, 7 -5, 0 0 Z"
                    transform={`rotate(${deg})`}
                    fill={peony}
                    fillOpacity="0.62"
                    stroke={periwinkle}
                    strokeWidth="0.45"
                  />
                ))}
                <circle cx="0" cy="0" r="3" fill={gold} />
                <path d="M 18 4 Q 32 -4 44 6" fill="none" stroke={periwinkle} strokeWidth="0.9" opacity="0.6" />
              </g>
            ))}
          </motion.g>
        </svg>

        {/* 3D Rotating Peony Petals */}
        <div className="orn-particles" aria-hidden="true">
          {DRIFTING_PETALS.map((p) => (
            <motion.svg
              key={p.id}
              viewBox="0 0 24 24"
              className="orn-petal"
              style={{ left: p.left, width: p.size, height: p.size }}
              initial={{ y: '-8%', x: 0, rotateX: 0, rotateY: 0, opacity: 0 }}
              animate={{
                y: ['-8%', '108%'],
                x: [0, p.drift, p.drift * 1.4],
                rotateX: [0, p.rx],
                rotateY: [0, p.ry],
                opacity: [0, 0.78, 0.65, 0],
              }}
              transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'linear' }}
            >
              <path d="M12 2 C18 6, 20 13, 15 19 C12 22, 8 21, 6 16 C4 10, 7 5, 12 2 Z" fill={peony} fillOpacity="0.82" />
            </motion.svg>
          ))}
        </div>
      </div>
    );
  }

  // 7. WD007 — Malam Seribu Bintang (Midnight Velvet & Celestial Gold)
  if (templateId === 'WD007') {
    const gold = '#d4af37';
    const starlight = '#f3e5ab';
    return (
      <div className="orn-layer" aria-hidden="true">
        <CottonGrainOverlay uid={uid} />
        <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
          {/* Dual Counter-Rotating Gold Astrolabe Rings */}
          <motion.g
            transform="translate(180, 290)"
            animate={{ rotate: 360 }}
            transition={{ duration: 96, repeat: Infinity, ease: 'linear' }}
            opacity="0.28"
          >
            <circle cx="0" cy="0" r="144" fill="none" stroke={gold} strokeWidth="0.9" strokeDasharray="2 6" />
            <circle cx="0" cy="0" r="128" fill="none" stroke={starlight} strokeWidth="0.6" />
            <line x1="-144" y1="0" x2="144" y2="0" stroke={gold} strokeWidth="0.5" opacity="0.6" />
            <line x1="0" y1="-144" x2="0" y2="144" stroke={gold} strokeWidth="0.5" opacity="0.6" />
          </motion.g>
          <motion.g
            transform="translate(180, 290)"
            animate={{ rotate: -360 }}
            transition={{ duration: 72, repeat: Infinity, ease: 'linear' }}
            opacity="0.24"
          >
            <circle cx="0" cy="0" r="106" fill="none" stroke={gold} strokeWidth="1" strokeDasharray="8 6" />
            <polygon points="0,-106 8,-92 -8,-92" fill={gold} />
            <polygon points="0,106 8,92 -8,92" fill={gold} />
          </motion.g>

          {/* Crescent Moon Phases Crest at Top */}
          <g fill={starlight} opacity="0.72">
            <path d="M 180 42 A 14 14 0 1 0 192 60 A 11 11 0 1 1 180 42 Z" fill={gold} />
            <circle cx="146" cy="52" r="4" fill="none" stroke={starlight} strokeWidth="0.9" />
            <circle cx="214" cy="52" r="4" fill="none" stroke={starlight} strokeWidth="0.9" />
          </g>

          {/* Hairline Celestial Frame */}
          <rect x="20" y="20" width="320" height="600" rx="14" fill="none" stroke={gold} strokeWidth="0.9" opacity="0.45" />
        </svg>

        {/* Twinkling Four-Point Starfield */}
        <div className="orn-particles" aria-hidden="true">
          {STAR_POINTS.map((s) => (
            <motion.span
              key={s.id}
              className="orn-twinkle"
              style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
              animate={{ opacity: [0.15, 1, 0.2], scale: [0.6, 1.18, 0.65] }}
              transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg viewBox="0 0 20 20" width="100%" height="100%">
                <path d="M10 0 L11.8 8.2 L20 10 L11.8 11.8 L10 20 L8.2 11.8 L0 10 L8.2 8.2 Z" fill={starlight} />
              </svg>
            </motion.span>
          ))}
        </div>
      </div>
    );
  }

  // 8. WD008 — Klasik Surat Cinta (Vintage Wax Seal & Pressed Cotton)
  if (templateId === 'WD008') {
    const sepia = '#3d322c';
    const wax = '#7a1c24';
    const sage = '#7d8471';
    return (
      <div className="orn-layer" aria-hidden="true">
        <CottonGrainOverlay uid={uid} />
        <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
          {/* Deckled / Torn Paper Top & Bottom Silhouette */}
          <path
            d="M 14 26 L 34 22 L 58 27 L 84 21 L 112 26 L 144 22 L 180 26 L 214 21 L 248 27 L 280 22 L 312 26 L 346 23"
            fill="none"
            stroke={sepia}
            strokeWidth="0.9"
            strokeOpacity="0.28"
          />
          <path
            d="M 14 614 L 40 618 L 72 612 L 106 617 L 140 613 L 180 618 L 220 613 L 258 617 L 296 612 L 326 618 L 346 614"
            fill="none"
            stroke={sepia}
            strokeWidth="0.9"
            strokeOpacity="0.28"
          />
          {/* Subtle Fountain-Pen Ruled Letter Lines */}
          <g stroke={sepia} strokeWidth="0.45" strokeOpacity="0.09">
            {[120, 160, 200, 240, 280, 320, 360, 400, 440, 480, 520].map((y) => (
              <line key={y} x1="34" y1={y} x2="326" y2={y} />
            ))}
          </g>
          {/* Vintage Postage Stamp Corner Badge (Top-Right) */}
          <g transform="translate(274, 42)" opacity="0.72">
            <rect x="0" y="0" width="54" height="62" rx="2" fill="#fbf7ef" stroke={sage} strokeWidth="1" strokeDasharray="3 2" />
            <rect x="5" y="5" width="44" height="52" fill="none" stroke={wax} strokeWidth="0.7" />
            <text x="27" y="23" textAnchor="middle" fill={wax} fontFamily="Montserrat, sans-serif" fontSize="6" fontWeight="700" letterSpacing="1.2">
              POSTAGE
            </text>
            <circle cx="27" cy="36" r="7" fill="none" stroke={sage} strokeWidth="0.8" />
            <text x="27" y="51" textAnchor="middle" fill={sepia} fontFamily="Montserrat, sans-serif" fontSize="5.5" letterSpacing="0.8">
              LOVE MAIL
            </text>
          </g>
        </svg>
      </div>
    );
  }

  // 9. WD009 — Taman Bunga Sakura (Soft Blush Watercolor & Silk)
  if (templateId === 'WD009') {
    const roseGold = '#b76e79';
    const blush = '#e8aeb7';
    return (
      <div className="orn-layer" aria-hidden="true">
        <CottonGrainOverlay uid={uid} />
        <div
          className="orn-ambient-wash"
          style={{
            background:
              'radial-gradient(circle at 50% 44%, rgba(232,174,183,0.28) 0%, transparent 52%), radial-gradient(circle at 15% 15%, rgba(183,110,121,0.16) 0%, transparent 45%)',
          }}
        />
        <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
          {/* Oval Cameo Frame */}
          <motion.ellipse
            cx="180"
            cy="320"
            rx="142"
            ry="248"
            fill="none"
            stroke={roseGold}
            strokeWidth="1.1"
            strokeOpacity="0.45"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isOpen ? 1 : 0.85 }}
            transition={{ duration: 1.5, ease: drawEase }}
          />
          <ellipse cx="180" cy="320" rx="134" ry="240" fill="none" stroke={blush} strokeWidth="0.8" strokeOpacity="0.6" />

          {/* Corner Sakura Branches */}
          <motion.g
            animate={{ rotate: [-1.8, 1.8, -1.8] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '10px', originY: '24px' }}
          >
            <path d="M 0 18 Q 62 46 116 96" fill="none" stroke="#855a60" strokeWidth="1.5" opacity="0.65" />
            <SakuraFlower cx={48} cy={44} scale={0.95} rot={12} />
            <SakuraFlower cx={88} cy={74} scale={0.78} rot={-18} />
            <SakuraFlower cx={34} cy={82} scale={0.65} rot={24} />
          </motion.g>
          <motion.g
            animate={{ rotate: [1.8, -1.8, 1.8] }}
            transition={{ duration: 6.2, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '350px', originY: '616px' }}
          >
            <path d="M 360 622 Q 298 594 244 544" fill="none" stroke="#855a60" strokeWidth="1.5" opacity="0.65" />
            <SakuraFlower cx={312} cy={596} scale={0.92} rot={-14} />
            <SakuraFlower cx={272} cy={566} scale={0.76} rot={22} />
          </motion.g>
        </svg>

        {/* Drifting Sakura Blossoms */}
        <div className="orn-particles" aria-hidden="true">
          {DRIFTING_PETALS.map((p) => (
            <motion.svg
              key={p.id}
              viewBox="0 0 24 24"
              className="orn-petal"
              style={{ left: p.left, width: p.size, height: p.size }}
              initial={{ y: '-8%', x: 0, rotate: 0, opacity: 0 }}
              animate={{
                y: ['-8%', '108%'],
                x: [0, p.drift, -p.drift * 0.4],
                rotate: [0, 140],
                opacity: [0, 0.78, 0.65, 0],
              }}
              transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'linear' }}
            >
              <path d="M12 2 C17 5, 19 12, 14 18 L12 15 L10 18 C5 12, 7 5, 12 2 Z" fill={blush} stroke={roseGold} strokeWidth="0.5" />
            </motion.svg>
          ))}
        </div>
      </div>
    );
  }

  // 10. WD010 — Minimalis Jepun (Wabi-Sabi) (Zen Linen & Stone)
  if (templateId === 'WD010') {
    const bronze = '#8c7355';
    const stone = '#d6d1c7';
    return (
      <div className="orn-layer" aria-hidden="true">
        <CottonGrainOverlay uid={uid} />
        <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
          {/* Hand-Brushed Tapered Sumi Ink Ensō (Zen Circle) */}
          <motion.path
            d="M 194 176 C 254 184, 286 244, 272 308 C 258 370, 196 408, 134 392 C 74 376, 46 312, 64 252 C 78 204, 120 176, 166 174"
            fill="none"
            stroke={bronze}
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeOpacity="0.18"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isOpen ? 1 : 0.92 }}
            transition={{ duration: 2.0, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.path
            d="M 192 178 C 250 188, 282 246, 268 306 C 254 366, 194 402, 136 388 C 80 374, 52 312, 68 254"
            fill="none"
            stroke={bronze}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeOpacity="0.28"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isOpen ? 1 : 0.88 }}
            transition={{ duration: 2.1, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          />
          {/* Razor-Thin Asymmetric Washi Hairline Dividers */}
          <line x1="32" y1="36" x2="328" y2="36" stroke={stone} strokeWidth="0.9" />
          <line x1="32" y1="604" x2="328" y2="604" stroke={stone} strokeWidth="0.9" />
          <line x1="320" y1="74" x2="320" y2="210" stroke={bronze} strokeWidth="0.7" strokeOpacity="0.4" />
          <text
            x="311"
            y="142"
            textAnchor="middle"
            fill={bronze}
            fillOpacity="0.58"
            fontFamily="Montserrat, sans-serif"
            fontSize="7"
            fontWeight="400"
            letterSpacing="3.8"
            transform="rotate(90 311 142)"
          >
            WABI &middot; SABI
          </text>
        </svg>
      </div>
    );
  }

  return null;
}
