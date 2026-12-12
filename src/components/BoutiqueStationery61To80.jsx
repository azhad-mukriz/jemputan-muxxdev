import React, { useId } from 'react';
import { motion } from 'framer-motion';

export const BOUTIQUE_61_80_MOTIFS = new Set([
  'bookplate',
  'alhambra-zellige',
  'melaka-courtyard',
  'star-observatory',
  'english-trellis',
  'amalfi-lemon',
  'sulam-kerawang',
  'ballet-ribbons',
  'alpine-castle',
  'tuscan-olive',
  'opera-playbill',
  'lotus-ripples',
  'wedgwood-cameo',
  'sahara-dunes',
  'kelantan-silver',
  'swiss-deboss',
  'bordeaux-vineyard',
  'delft-tulip',
  'crystal-prism',
  'kinabalu-mist',
]);

const SILK_EASE = [0.22, 1, 0.36, 1];

function LinenGrain({ uid }) {
  const id = `linen-grain-${uid}`;
  return (
    <svg className="orn-grain-svg" aria-hidden="true">
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} opacity="0.035" />
    </svg>
  );
}

export default function BoutiqueStationery61To80({
  motif,
  color = '#6b1d2f',
  softColor = '#b88b4a',
  isOpen = true,
  isDarkSurface = false,
}) {
  const uid = useId().replace(/:/g, '');
  const line = isDarkSurface ? softColor : color;
  const accent = softColor;

  return (
    <div className="orn-layer" aria-hidden="true">
      <LinenGrain uid={uid} />
      <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        {/* WD061: Antique Bookplate & Silk Bookmark Tassel */}
        {motif === 'bookplate' && (
          <g>
            <motion.rect
              x="22" y="22" width="316" height="596"
              fill="none" stroke={line} strokeWidth="1.5"
              initial={{ pathLength: 0 }} animate={{ pathLength: isOpen ? 1 : 0.85 }}
              transition={{ duration: 1.4, ease: SILK_EASE }}
            />
            <rect x="30" y="30" width="300" height="580" fill="none" stroke={accent} strokeWidth="0.7" opacity="0.7" />
            <line x1="50" y1="22" x2="50" y2="618" stroke={accent} strokeWidth="0.9" opacity="0.45" />
            <motion.path
              d="M 294 22 L 294 120 L 282 106 L 270 120 L 270 22 Z"
              fill={accent} opacity="0.82"
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </g>
        )}

        {/* WD062: Istana Alhambra Zellige & Terracotta Horseshoe Arch */}
        {motif === 'alhambra-zellige' && (
          <g>
            <motion.g
              transform="translate(180, 320)"
              animate={{ rotate: 360 }}
              transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
              opacity="0.11"
            >
              <rect x="-82" y="-82" width="164" height="164" fill="none" stroke={accent} strokeWidth="1.2" />
              <rect x="-82" y="-82" width="164" height="164" fill="none" stroke={accent} strokeWidth="1.2" transform="rotate(45)" />
            </motion.g>
            <motion.path
              d="M 24 612 L 24 210 C 24 166, 62 148, 52 114 C 46 84, 114 52, 180 22 C 246 52, 314 84, 308 114 C 298 148, 336 166, 336 210 L 336 612 Z"
              fill="none" stroke={accent} strokeWidth="1.5"
              initial={{ pathLength: 0 }} animate={{ pathLength: isOpen ? 1 : 0.85 }}
              transition={{ duration: 1.6, ease: SILK_EASE }}
            />
            <path
              d="M 34 602 L 34 214 C 34 174, 70 156, 62 122 C 58 94, 120 64, 180 34 C 240 64, 302 94, 298 122 C 290 156, 326 174, 326 214 L 326 602 Z"
              fill="none" stroke={line} strokeWidth="0.85" opacity="0.6"
            />
          </g>
        )}

        {/* WD063: Mutiara Melaka Courtyard & Swaying Silk Lanterns */}
        {motif === 'melaka-courtyard' && (
          <g>
            <rect x="20" y="20" width="320" height="600" rx="10" fill="none" stroke={accent} strokeWidth="1.3" opacity="0.7" />
            {[74, 286].map((cx, i) => (
              <motion.g
                key={cx}
                animate={{ rotate: [i === 0 ? -3 : 3, i === 0 ? 3 : -3, i === 0 ? -3 : 3] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ originX: `${cx}px`, originY: '20px' }}
              >
                <line x1={cx} y1="20" x2={cx} y2="66" stroke={accent} strokeWidth="1" />
                <ellipse cx={cx} cy="84" rx="13" ry="17" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1" />
                <line x1={cx} y1="101" x2={cx} y2="116" stroke={accent} strokeWidth="0.9" />
              </motion.g>
            ))}
            <path
              d="M 34 590 L 326 590 M 54 574 L 74 590 L 94 574 L 114 590 L 134 574 L 154 590 L 174 574 L 194 590 L 214 574 L 234 590 L 254 574 L 274 590 L 294 574"
              fill="none" stroke={line} strokeWidth="0.9" opacity="0.48"
            />
          </g>
        )}

        {/* WD064: Observatori Bintang Brass Meridian Rings */}
        {motif === 'star-observatory' && (
          <g>
            <motion.g
              transform="translate(180, 310)"
              animate={{ rotate: 360 }}
              transition={{ duration: 105, repeat: Infinity, ease: 'linear' }}
              opacity="0.26"
            >
              <circle r="146" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="2 5" />
              <circle r="122" fill="none" stroke={accent} strokeWidth="0.75" />
              <ellipse rx="146" ry="52" fill="none" stroke={accent} strokeWidth="0.7" transform="rotate(-24)" />
            </motion.g>
            <motion.g
              transform="translate(180, 310)"
              animate={{ rotate: -360 }}
              transition={{ duration: 84, repeat: Infinity, ease: 'linear' }}
              opacity="0.22"
            >
              <ellipse rx="146" ry="52" fill="none" stroke={accent} strokeWidth="0.7" transform="rotate(24)" />
            </motion.g>
            <rect x="20" y="20" width="320" height="600" rx="8" fill="none" stroke={accent} strokeWidth="0.9" opacity="0.52" />
          </g>
        )}

        {/* WD065: Taman Ros Inggeris Cottage Trellis */}
        {motif === 'english-trellis' && (
          <g>
            <motion.path
              d="M 26 610 L 26 176 C 26 84, 334 84, 334 176 L 334 610 Z"
              fill="none" stroke={line} strokeWidth="1.25" opacity="0.72"
              initial={{ pathLength: 0 }} animate={{ pathLength: isOpen ? 1 : 0.85 }}
              transition={{ duration: 1.5, ease: SILK_EASE }}
            />
            <path d="M 36 600 L 36 180 C 36 98, 324 98, 324 180 L 324 600 Z" fill="none" stroke={accent} strokeWidth="0.8" strokeDasharray="4 4" opacity="0.65" />
            <motion.g animate={{ rotate: [-1.8, 1.8, -1.8] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} style={{ originX: '180px', originY: '84px' }}>
              {[92, 180, 268].map((cx, i) => (
                <g key={cx} transform={`translate(${cx}, ${i === 1 ? 84 : 112})`}>
                  <circle r={i === 1 ? 14 : 11} fill={line} fillOpacity="0.22" stroke={line} strokeWidth="0.8" />
                  <circle r="4" fill={accent} opacity="0.7" />
                </g>
              ))}
            </motion.g>
          </g>
        )}

        {/* WD066: Pelabuhan Amalfi Majolica & Citrus */}
        {motif === 'amalfi-lemon' && (
          <g>
            <rect x="20" y="20" width="320" height="600" fill="none" stroke={line} strokeWidth="1.35" opacity="0.7" />
            <rect x="30" y="30" width="300" height="580" fill="none" stroke={accent} strokeWidth="0.9" strokeDasharray="6 4" opacity="0.75" />
            {[{ x: 64, y: 66 }, { x: 296, y: 66 }, { x: 64, y: 574 }, { x: 296, y: 574 }].map((pt, idx) => (
              <motion.g
                key={idx}
                transform={`translate(${pt.x}, ${pt.y})`}
                animate={{ rotate: [-2.2, 2.2, -2.2] }}
                transition={{ duration: 5.5, delay: idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ellipse rx="11" ry="7.5" fill={accent} fillOpacity="0.82" />
                <ellipse cx="12" cy="-6" rx="8" ry="3.2" transform="rotate(-24 12 -6)" fill="#5b7553" opacity="0.72" />
              </motion.g>
            ))}
          </g>
        )}

        {/* WD067: Sulaman Kerawang Scalloped Eyelet Lace */}
        {motif === 'sulam-kerawang' && (
          <g>
            <rect x="22" y="22" width="316" height="596" rx="18" fill="none" stroke={line} strokeWidth="1.2" opacity="0.72" />
            <path d="M 38 34 Q 58 48 78 34 Q 98 48 118 34 Q 138 48 158 34 Q 178 48 198 34 Q 218 48 238 34 Q 258 48 278 34 Q 298 48 318 34" fill="none" stroke={line} strokeWidth="1.05" opacity="0.78" />
            <path d="M 38 606 Q 58 592 78 606 Q 98 592 118 606 Q 138 592 158 606 Q 178 592 198 606 Q 218 592 238 606 Q 258 592 278 606 Q 298 592 318 606" fill="none" stroke={line} strokeWidth="1.05" opacity="0.78" />
          </g>
        )}

        {/* WD068: Balet & Reben Sutera */}
        {motif === 'ballet-ribbons' && (
          <g>
            <motion.ellipse
              cx="180" cy="320" rx="138" ry="244"
              fill="none" stroke={line} strokeWidth="1" opacity="0.45"
              initial={{ pathLength: 0 }} animate={{ pathLength: isOpen ? 1 : 0.85 }}
              transition={{ duration: 1.5, ease: SILK_EASE }}
            />
            <motion.g animate={{ y: [-2, 2, -2] }} transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}>
              <path d="M 180 78 C 146 54, 118 72, 142 88 C 156 98, 172 86, 180 78 C 188 86, 204 98, 218 88 C 242 72, 214 54, 180 78 Z" fill={accent} fillOpacity="0.42" stroke={line} strokeWidth="1" />
              <path d="M 180 78 Q 168 110 152 130 M 180 78 Q 192 110 208 130" fill="none" stroke={line} strokeWidth="0.95" />
            </motion.g>
          </g>
        )}

        {/* WD069: Kastil Neuschwanstein Alpine Cameo */}
        {motif === 'alpine-castle' && (
          <g>
            <ellipse cx="180" cy="320" rx="142" ry="256" fill="none" stroke={accent} strokeWidth="1.2" opacity="0.7" />
            <ellipse cx="180" cy="320" rx="134" ry="248" fill="none" stroke={line} strokeWidth="0.7" opacity="0.45" />
            <path d="M 128 118 L 136 82 L 144 118 M 158 118 L 168 68 L 178 118 M 182 118 L 192 58 L 202 118 M 210 118 L 220 80 L 230 118 M 118 118 L 242 118" fill="none" stroke={accent} strokeWidth="1.05" opacity="0.72" />
          </g>
        )}

        {/* WD070: Kebun Zaitun & Deckled Oat Linen */}
        {motif === 'tuscan-olive' && (
          <g>
            <path d="M 20 28 L 52 24 L 86 30 L 122 24 L 160 29 L 198 24 L 238 30 L 278 24 L 316 29 L 340 26" fill="none" stroke={line} strokeWidth="0.9" opacity="0.38" />
            <path d="M 20 612 L 56 616 L 94 610 L 136 616 L 178 611 L 222 616 L 264 610 L 306 616 L 340 612" fill="none" stroke={line} strokeWidth="0.9" opacity="0.38" />
            <motion.g animate={{ rotate: [-1.5, 1.5, -1.5] }} transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }} style={{ originX: '180px', originY: '82px' }}>
              <path d="M 114 96 Q 180 68 246 96" fill="none" stroke={line} strokeWidth="1.15" opacity="0.72" />
              <ellipse cx="144" cy="82" rx="11" ry="4" transform="rotate(-22 144 82)" fill={line} opacity="0.45" />
              <ellipse cx="216" cy="82" rx="11" ry="4" transform="rotate(22 216 82)" fill={line} opacity="0.45" />
            </motion.g>
          </g>
        )}

        {/* WD071: Teater Diraja Opera Proscenium */}
        {motif === 'opera-playbill' && (
          <g>
            <rect x="20" y="20" width="320" height="600" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.75" />
            <path d="M 34 104 Q 108 62 180 86 Q 252 62 326 104" fill="none" stroke={accent} strokeWidth="1.2" opacity="0.82" />
            <path d="M 34 576 Q 180 606 326 576" fill="none" stroke={accent} strokeWidth="1" opacity="0.75" />
            {[44, 88, 132, 180, 228, 272, 316].map((cx, i) => (
              <motion.circle
                key={cx} cx={cx} cy="34" r="2.2" fill={accent}
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 2.2, delay: i * 0.2, repeat: Infinity }}
              />
            ))}
          </g>
        )}

        {/* WD072: Taman Teratai Lotus & Water Ripples */}
        {motif === 'lotus-ripples' && (
          <g>
            <rect x="20" y="20" width="320" height="600" rx="16" fill="none" stroke={line} strokeWidth="0.9" opacity="0.4" />
            <motion.g
              transform="translate(180, 566)"
              fill="none" stroke={line}
              animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.28, 0.48, 0.28] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ellipse rx="118" ry="20" strokeWidth="0.85" />
              <ellipse rx="78" ry="13" strokeWidth="0.75" />
            </motion.g>
            <g transform="translate(180, 92)">
              <path d="M 0 10 C -11 -6, -13 -24, 0 -30 C 13 -24, 11 -6, 0 10 Z" fill={accent} fillOpacity="0.58" stroke={line} strokeWidth="0.75" />
              <path d="M 0 10 C -24 -2, -32 -16, -20 -24 C -9 -20, -4 -6, 0 10 Z" fill={accent} fillOpacity="0.42" stroke={line} strokeWidth="0.65" />
              <path d="M 0 10 C 24 -2, 32 -16, 20 -24 C 9 -20, 4 -6, 0 10 Z" fill={accent} fillOpacity="0.42" stroke={line} strokeWidth="0.65" />
            </g>
          </g>
        )}

        {/* WD073: Jamuan Teh Diraja Wedgwood Jasperware */}
        {motif === 'wedgwood-cameo' && (
          <g>
            <rect x="18" y="18" width="324" height="604" rx="12" fill="none" stroke="#ffffff" strokeWidth="2.4" opacity="0.88" />
            <ellipse cx="180" cy="320" rx="136" ry="228" fill="none" stroke={line} strokeWidth="1.15" opacity="0.55" />
            <ellipse cx="180" cy="320" rx="128" ry="220" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 3" opacity="0.85" />
          </g>
        )}

        {/* WD074: Senja Sahara Desert Dunes & Crescent */}
        {motif === 'sahara-dunes' && (
          <g>
            <path d="M 0 540 Q 94 494 196 536 T 360 522 L 360 640 L 0 640 Z" fill={line} opacity="0.22" />
            <path d="M 0 572 Q 112 538 228 572 T 360 562 L 360 640 L 0 640 Z" fill={accent} opacity="0.2" />
            <path d="M 184 54 A 18 18 0 1 0 200 78 A 14 14 0 1 1 184 54 Z" fill={accent} opacity="0.82" />
            <rect x="20" y="20" width="320" height="600" rx="8" fill="none" stroke={accent} strokeWidth="0.95" opacity="0.52" />
          </g>
        )}

        {/* WD075: Bunga Melur & Perak Kelantan Silver */}
        {motif === 'kelantan-silver' && (
          <g>
            <rect x="20" y="20" width="320" height="600" rx="14" fill="none" stroke={line} strokeWidth="1.35" opacity="0.72" />
            <rect x="30" y="30" width="300" height="580" rx="10" fill="none" stroke={line} strokeWidth="0.7" strokeDasharray="5 3" opacity="0.58" />
            <path d="M 92 86 Q 136 58 180 86 Q 224 58 268 86" fill="none" stroke={line} strokeWidth="1.1" opacity="0.72" />
            <path d="M 92 554 Q 136 582 180 554 Q 224 582 268 554" fill="none" stroke={line} strokeWidth="1.1" opacity="0.72" />
          </g>
        )}

        {/* WD076: Galeri Moden Minimalis Swiss Blind-Deboss */}
        {motif === 'swiss-deboss' && (
          <g>
            <motion.line
              x1="24" y1="42" x2="336" y2="42" stroke={line} strokeWidth="0.85" strokeOpacity="0.4"
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease: SILK_EASE }}
              style={{ originX: '180px' }}
            />
            <motion.line
              x1="24" y1="598" x2="336" y2="598" stroke={line} strokeWidth="0.85" strokeOpacity="0.4"
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: 0.1, ease: SILK_EASE }}
              style={{ originX: '180px' }}
            />
            <rect x="34" y="54" width="292" height="532" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.65" />
          </g>
        )}

        {/* WD077: Taman Anggur Bordeaux Copper Vineyard */}
        {motif === 'bordeaux-vineyard' && (
          <g>
            <motion.path
              d="M 26 610 L 26 168 C 26 76, 334 76, 334 168 L 334 610 Z"
              fill="none" stroke={accent} strokeWidth="1.35"
              initial={{ pathLength: 0 }} animate={{ pathLength: isOpen ? 1 : 0.85 }}
              transition={{ duration: 1.5, ease: SILK_EASE }}
            />
            <path d="M 118 96 Q 180 68 242 96" fill="none" stroke="#3b4d3b" strokeWidth="1.05" opacity="0.65" />
            <circle cx="180" cy="84" r="18" fill="none" stroke={accent} strokeWidth="0.85" strokeDasharray="3 3" opacity="0.72" />
          </g>
        )}

        {/* WD078: Kincir Angin Belanda Delft Blue & Tulip */}
        {motif === 'delft-tulip' && (
          <g>
            <rect x="22" y="22" width="316" height="596" rx="8" fill="none" stroke={line} strokeWidth="1.2" opacity="0.68" />
            <motion.g
              transform="translate(180, 566)" stroke={line} fill="none" strokeWidth="1.05" opacity="0.42"
            >
              <path d="M -14 26 L -8 -10 L 8 -10 L 14 26 Z" />
              <motion.g animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }} style={{ originX: '0px', originY: '-10px' }}>
                <line x1="-22" y1="-22" x2="22" y2="2" />
                <line x1="22" y1="-22" x2="-22" y2="2" />
              </motion.g>
            </motion.g>
          </g>
        )}

        {/* WD079: Cahaya Kristal Cascading Prism Drops */}
        {motif === 'crystal-prism' && (
          <g>
            <rect x="20" y="20" width="320" height="600" rx="12" fill="none" stroke={line} strokeWidth="0.95" opacity="0.62" />
            {[
              { x: 78, len: 74 }, { x: 128, len: 96 }, { x: 180, len: 112 },
              { x: 232, len: 96 }, { x: 282, len: 74 },
            ].map((d, i) => (
              <motion.g
                key={d.x}
                animate={{ opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <line x1={d.x} y1="20" x2={d.x} y2={20 + d.len} stroke={line} strokeWidth="0.8" />
                <polygon
                  points={`${d.x},${20 + d.len} ${d.x + 5},${30 + d.len} ${d.x},${40 + d.len} ${d.x - 5},${30 + d.len}`}
                  fill={accent} stroke={line} strokeWidth="0.6"
                />
              </motion.g>
            ))}
          </g>
        )}

        {/* WD080: Puncak Kinabalu Misty Ridges & Pine */}
        {motif === 'kinabalu-mist' && (
          <g>
            <path d="M 0 538 L 76 472 L 138 506 L 194 448 L 262 498 L 316 468 L 360 514 L 360 640 L 0 640 Z" fill={line} opacity="0.16" />
            <path d="M 0 568 L 96 516 L 178 552 L 258 506 L 360 558 L 360 640 L 0 640 Z" fill={line} opacity="0.22" />
            <circle cx="180" cy="68" r="15" fill={accent} opacity="0.65" />
            <rect x="20" y="20" width="320" height="600" rx="10" fill="none" stroke={accent} strokeWidth="0.95" opacity="0.52" />
          </g>
        )}
      </svg>
    </div>
  );
}
