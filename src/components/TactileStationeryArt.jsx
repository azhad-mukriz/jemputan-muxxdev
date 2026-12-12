import React, { useId } from 'react';
import { motion } from 'framer-motion';

/**
 * Dual-offset 3D Blind-Deboss Wrapper
 * Simulates heavy cotton letterpress relief via top-left #FFFFFF highlight,
 * bottom-right warm drop-shadow, and raised tone-on-tone body stroke.
 */
function DebossGroup({
  children,
  highlight = 'rgba(255,255,255,0.88)',
  shadow = 'rgba(0,0,0,0.16)',
  baseStroke = 'rgba(255,255,255,0.22)',
  baseFill = 'none',
}) {
  return (
    <g>
      <g
        transform="translate(1.6, 1.8)"
        stroke={shadow}
        fill={baseFill !== 'none' ? shadow : 'none'}
        opacity="0.95"
      >
        {children}
      </g>
      <g
        transform="translate(-1.2, -1.2)"
        stroke={highlight}
        fill={baseFill !== 'none' ? highlight : 'none'}
        opacity="0.92"
      >
        {children}
      </g>
      <g stroke={baseStroke} fill={baseFill}>
        {children}
      </g>
    </g>
  );
}

/**
 * Tactile Fabric / Cotton / Washi Grain Overlay SVG
 */
export function TactileGrainOverlay({ texture = 'cotton', opacity = 0.06 }) {
  const uid = useId().replace(/:/g, '');
  const freq =
    texture === 'velvet' || texture === 'suede'
      ? '1.35'
      : texture === 'linen'
        ? '0.55 1.8'
        : texture === 'washi'
          ? '0.45'
          : '0.88';
  return (
    <svg className="tac-grain-svg" aria-hidden="true">
      <filter id={`tac-grain-${uid}`}>
        <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#tac-grain-${uid})`} opacity={opacity} />
    </svg>
  );
}

/**
 * 3D Blind-Debossed Relief Artwork for Style B (Bi-Fold Doors) & Style C (Cross-Fold Flaps)
 * Supports `side="full" | "left" | "right"` so bi-fold doors carry seamless split embossing.
 */
export function DebossReliefArtwork({ motif, palette = {}, side = 'full' }) {
  const uid = useId().replace(/:/g, '');
  const isDark = Boolean(palette.coverText);
  const highlight =
    palette.debossHighlight || (isDark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.9)');
  const shadow = palette.debossShadow || (isDark ? 'rgba(0,0,0,0.42)' : 'rgba(0,0,0,0.15)');
  const baseStroke = isDark
    ? `${palette.accentLight || '#d4af37'}55`
    : 'rgba(120, 110, 96, 0.24)';
  const accentFoil = palette.accentLight || '#c8a45d';

  const viewBox = side === 'left' ? '0 0 180 640' : side === 'right' ? '180 0 180 640' : '0 0 360 640';

  const renderReliefPaths = () => {
    switch (motif) {
      case 'wd082-ivory-deboss':
        // Raised ivory botanical branches arching gracefully from corners
        return (
          <DebossGroup highlight={highlight} shadow={shadow} baseStroke={baseStroke}>
            <g strokeWidth="1.7" strokeLinecap="round" fill="none">
              <path d="M 14 24 C 66 58, 92 124, 152 178 C 118 192, 86 240, 62 296" />
              <path d="M 346 24 C 294 58, 268 124, 208 178 C 242 192, 274 240, 298 296" />
              <path d="M 16 618 C 72 566, 98 506, 158 456 C 122 430, 96 382, 74 344" />
              <path d="M 344 618 C 288 566, 262 506, 202 456 C 238 430, 264 382, 286 344" />
              {/* Embossed botanical leaves */}
              {[
                [56, 74, -28], [88, 118, 22], [116, 148, -18], [94, 214, 34],
                [304, 74, 28], [272, 118, -22], [244, 148, 18], [266, 214, -34],
                [62, 552, 28], [96, 512, -22], [126, 482, 20], [102, 412, -32],
                [298, 552, -28], [264, 512, 22], [234, 482, -20], [258, 412, 32],
              ].map(([x, y, r], i) => (
                <path
                  key={i}
                  d="M 0 0 C -8 -10, -7 -24, 0 -30 C 7 -24, 8 -10, 0 0 Z"
                  transform={`translate(${x},${y}) rotate(${r})`}
                />
              ))}
              {/* Subtle vertical embossed arch */}
              <path d="M 28 606 L 28 164 C 28 84, 332 84, 332 164 L 332 606" strokeWidth="1.2" />
            </g>
          </DebossGroup>
        );

      case 'wd083-castle-blue':
        // Fairytale castle turrets & cloud filigree embossed into powder-blue cardstock
        return (
          <DebossGroup highlight={highlight} shadow={shadow} baseStroke={baseStroke}>
            <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
              {/* Top Castle Turrets */}
              <path d="M 96 150 L 96 96 L 108 60 L 120 96 L 120 150" />
              <path d="M 140 150 L 140 78 L 158 32 L 176 78 L 176 150" />
              <path d="M 184 150 L 184 78 L 202 32 L 220 78 L 220 150" />
              <path d="M 240 150 L 240 96 L 252 60 L 264 96 L 264 150" />
              <path d="M 80 150 L 280 150" />
              {/* Embossed Cloud Filigree */}
              <path d="M 26 218 Q 52 198 78 214 Q 100 198 122 218 Q 140 218 148 228" />
              <path d="M 334 218 Q 308 198 282 214 Q 260 198 238 218 Q 220 218 212 228" />
              <path d="M 36 456 Q 68 432 104 452 Q 134 434 160 456" />
              <path d="M 324 456 Q 292 432 256 452 Q 226 434 200 456" />
              {/* Lower Castle Reflection & Starbursts */}
              <path d="M 118 548 L 118 504 L 134 476 L 150 504 L 150 548 M 164 548 L 164 492 L 180 458 L 196 492 L 196 548 M 210 548 L 210 504 L 226 476 L 242 504 L 242 548 M 96 548 L 264 548" />
              <circle cx="72" cy="112" r="4" />
              <circle cx="288" cy="112" r="4" />
              <circle cx="62" cy="518" r="3.5" />
              <circle cx="298" cy="518" r="3.5" />
            </g>
          </DebossGroup>
        );

      case 'wd084-songket-emerald':
        // Malay Pucuk Rebung (bamboo shoots) & Bunga Tanjung geometric weave
        return (
          <DebossGroup highlight={highlight} shadow={shadow} baseStroke={baseStroke}>
            <g strokeWidth="1.5" fill="none">
              {/* Top & bottom Pucuk Rebung chevron triangles */}
              {[36, 108, 180, 252, 324].map((cx) => (
                <g key={`pr-${cx}`}>
                  <polygon points={`${cx - 32},18 ${cx},86 ${cx + 32},18`} />
                  <polygon points={`${cx - 18},18 ${cx},62 ${cx + 18},18`} />
                  <polygon points={`${cx - 32},622 ${cx},554 ${cx + 32},622`} />
                  <polygon points={`${cx - 18},622 ${cx},578 ${cx + 18},622`} />
                </g>
              ))}
              {/* Bunga Tanjung 8-point diamonds across doors */}
              {[
                [76, 178], [284, 178], [76, 320], [284, 320], [76, 462], [284, 462],
                [140, 248], [220, 248], [140, 392], [220, 392],
              ].map(([cx, cy], idx) => (
                <g key={idx} transform={`translate(${cx},${cy})`}>
                  <rect x="-18" y="-18" width="36" height="36" />
                  <rect x="-18" y="-18" width="36" height="36" transform="rotate(45)" />
                  <circle r="7" />
                </g>
              ))}
              <rect x="20" y="96" width="320" height="448" strokeWidth="1.1" />
            </g>
          </DebossGroup>
        );

      case 'wd086-nyonya-celadon':
        // Peranakan Peony blossoms & sweeping Phoenix tail feathers
        return (
          <DebossGroup highlight={highlight} shadow={shadow} baseStroke={baseStroke}>
            <g strokeWidth="1.6" strokeLinecap="round" fill="none">
              {/* Phoenix tail sweeps */}
              <path d="M 28 92 C 88 64, 134 114, 152 174 C 122 146, 80 132, 36 146" />
              <path d="M 332 92 C 272 64, 226 114, 208 174 C 238 146, 280 132, 324 146" />
              <path d="M 34 542 C 92 568, 138 518, 156 462 C 122 490, 82 504, 40 490" />
              <path d="M 326 542 C 268 568, 222 518, 204 462 C 238 490, 278 504, 320 490" />
              {/* Embossed Peonies */}
              {[[92, 134], [268, 134], [92, 506], [268, 506]].map(([cx, cy], idx) => (
                <g key={idx} transform={`translate(${cx},${cy})`}>
                  {[0, 60, 120, 180, 240, 300].map((d) => (
                    <path
                      key={d}
                      d="M 0 0 C -10 -10, -12 -24, 0 -28 C 12 -24, 10 -10, 0 0 Z"
                      transform={`rotate(${d})`}
                    />
                  ))}
                  <circle r="7" />
                </g>
              ))}
              {/* Ceramic lattice corner scrolls */}
              <path d="M 22 250 Q 52 276 22 302 Q 52 328 22 354 Q 52 380 22 406" />
              <path d="M 338 250 Q 308 276 338 302 Q 308 328 338 354 Q 308 380 338 406" />
            </g>
          </DebossGroup>
        );

      case 'wd088-loire-olive':
        // Raised French olive branches & manor stonework arch
        return (
          <DebossGroup highlight={highlight} shadow={shadow} baseStroke={baseStroke}>
            <g strokeWidth="1.65" strokeLinecap="round" fill="none">
              <path d="M 26 604 L 26 178 C 26 82, 334 82, 334 178 L 334 604" />
              <path d="M 40 592 L 40 184 C 40 104, 320 104, 320 184 L 320 592" strokeWidth="1" />
              {/* Left & Right climbing olive boughs */}
              <path d="M 48 540 C 78 440, 56 330, 96 220 C 110 180, 136 146, 166 128" />
              <path d="M 312 540 C 282 440, 304 330, 264 220 C 250 180, 224 146, 194 128" />
              {[
                [66, 480, -35], [76, 420, 28], [68, 354, -26], [82, 286, 30], [104, 218, -28], [132, 162, 24],
                [294, 480, 35], [284, 420, -28], [292, 354, 26], [278, 286, -30], [256, 218, 28], [228, 162, -24],
              ].map(([x, y, r], i) => (
                <ellipse key={i} cx={x} cy={y} rx="14" ry="5.2" transform={`rotate(${r} ${x} ${y})`} />
              ))}
              {/* Small olives */}
              {[[88, 392], [116, 196], [272, 392], [244, 196]].map(([x, y], i) => (
                <circle key={`ol-${i}`} cx={x} cy={y} r="4.5" />
              ))}
            </g>
          </DebossGroup>
        );

      case 'wd090-cameron-cameo':
        // Victorian scrollwork & porcelain cameo frame
        return (
          <DebossGroup highlight={highlight} shadow={shadow} baseStroke={baseStroke}>
            <g strokeWidth="1.55" strokeLinecap="round" fill="none">
              <ellipse cx="180" cy="320" rx="138" ry="230" />
              <ellipse cx="180" cy="320" rx="126" ry="218" strokeDasharray="4 4" />
              {/* Victorian corner acanthus scrolls */}
              {[
                [1, 1, 0, 0],
                [-1, 1, 360, 0],
                [1, -1, 0, 640],
                [-1, -1, 360, 640],
              ].map(([sx, sy, tx, ty], idx) => (
                <g key={idx} transform={`translate(${tx},${ty}) scale(${sx},${sy})`}>
                  <path d="M 24 140 C 24 68, 66 26, 138 26" />
                  <path d="M 38 118 C 52 72, 74 52, 118 40 C 92 66, 70 88, 56 122" />
                  <circle cx="62" cy="62" r="10" />
                  <circle cx="88" cy="48" r="5" />
                  <circle cx="48" cy="88" r="5" />
                </g>
              ))}
            </g>
          </DebossGroup>
        );

      case 'wd091-kintsugi-kyoto':
        // Seigaiha wave embossing + golden Kintsugi fracture veins meeting center seal
        return (
          <>
            <DebossGroup highlight={highlight} shadow={shadow} baseStroke={baseStroke}>
              <g strokeWidth="1.4" fill="none">
                {[110, 178, 462, 530].map((y, row) =>
                  [36, 108, 180, 252, 324].map((x) => (
                    <g key={`${row}-${x}`} transform={`translate(${x + (row % 2 ? 18 : 0)}, ${y})`}>
                      <path d="M -32 0 A 32 32 0 0 1 32 0" />
                      <path d="M -22 0 A 22 22 0 0 1 22 0" />
                      <path d="M -12 0 A 12 12 0 0 1 12 0" />
                    </g>
                  ))
                )}
              </g>
            </DebossGroup>
            {/* Golden Kintsugi crack veins meeting the central seal */}
            <g fill="none" stroke={accentFoil} strokeLinecap="round" strokeLinejoin="round">
              <path
                d="M 18 42 L 62 118 L 88 156 L 128 228 L 154 274 L 180 320"
                strokeWidth="2.1"
                opacity="0.88"
              />
              <path
                d="M 88 156 L 44 206 L 16 244"
                strokeWidth="1.2"
                opacity="0.72"
              />
              <path
                d="M 344 74 L 296 142 L 266 196 L 222 260 L 180 320"
                strokeWidth="2"
                opacity="0.86"
              />
              <path
                d="M 180 320 L 214 388 L 258 436 L 288 518 L 336 594"
                strokeWidth="1.9"
                opacity="0.84"
              />
              <path
                d="M 180 320 L 136 392 L 92 454 L 58 552 L 22 612"
                strokeWidth="1.6"
                opacity="0.78"
              />
            </g>
          </>
        );

      case 'wd093-santorini-dome':
        // Whitewashed Greek archways & stepped Aegean domes
        return (
          <DebossGroup highlight={highlight} shadow={shadow} baseStroke={baseStroke}>
            <g strokeWidth="1.8" strokeLinecap="round" fill="none">
              <path d="M 34 600 L 34 210 C 34 114, 176 114, 176 210" />
              <path d="M 326 600 L 326 210 C 326 114, 184 114, 184 210" />
              <path d="M 62 580 L 62 232 C 62 154, 298 154, 298 232 L 298 580" />
              {/* Stepped Santorini skyline & dome */}
              <path d="M 122 128 A 58 58 0 0 1 238 128" />
              <path d="M 86 128 L 274 128" />
              <path d="M 68 510 L 114 510 L 114 532 L 154 532 M 292 510 L 246 510 L 246 532 L 206 532" />
              {/* Embossed wave motif */}
              <path d="M 38 564 Q 74 544 110 564 T 182 564 T 254 564 T 322 564" />
            </g>
          </DebossGroup>
        );

      case 'wd094-orchid-platinum':
        // Cascading Phalaenopsis orchids in pearl-grey relief
        return (
          <DebossGroup highlight={highlight} shadow={shadow} baseStroke={baseStroke}>
            <g strokeWidth="1.65" strokeLinecap="round" fill="none">
              {/* Cascading orchid stems */}
              <path d="M 18 52 C 74 92, 114 156, 134 236 C 146 286, 138 340, 116 392" />
              <path d="M 342 52 C 286 92, 246 156, 226 236 C 214 286, 222 340, 244 392" />
              <path d="M 24 584 C 80 544, 118 492, 144 434" />
              <path d="M 336 584 C 280 544, 242 492, 216 434" />
              {/* Phalaenopsis moth-orchid blooms */}
              {[
                [76, 108, 1.05], [116, 178, 0.92], [134, 258, 0.8],
                [284, 108, 1.05], [244, 178, 0.92], [226, 258, 0.8],
                [88, 526, 0.95], [272, 526, 0.95],
              ].map(([cx, cy, s], idx) => (
                <g key={idx} transform={`translate(${cx},${cy}) scale(${s})`}>
                  <path d="M 0 0 C -16 -14, -30 -4, -22 10 C -14 20, -4 12, 0 0 Z" />
                  <path d="M 0 0 C 16 -14, 30 -4, 22 10 C 14 20, 4 12, 0 0 Z" />
                  <path d="M 0 0 C -8 -18, 8 -18, 0 -24 C -6 -18, -6 -8, 0 0 Z" />
                  <path d="M 0 0 C -10 14, -4 24, 0 20 C 4 24, 10 14, 0 0 Z" />
                  <circle r="3.8" />
                </g>
              ))}
            </g>
          </DebossGroup>
        );

      case 'wd096-forest-fern':
        // Botanical fern fronds & eucalyptus embossed into deep pine doors
        return (
          <DebossGroup highlight={highlight} shadow={shadow} baseStroke={baseStroke}>
            <g strokeWidth="1.55" strokeLinecap="round" fill="none">
              {/* Sweeping fern fronds */}
              <path d="M 24 612 C 42 480, 82 374, 134 252 C 144 226, 152 198, 158 172" />
              <path d="M 336 612 C 318 480, 278 374, 226 252 C 216 226, 208 198, 202 172" />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                const y = 540 - i * 48;
                const xL = 38 + i * 15;
                const xR = 322 - i * 15;
                const len = 36 - i * 2.5;
                return (
                  <g key={i}>
                    <path d={`M ${xL} ${y} Q ${xL - len} ${y - 10} ${xL - len - 8} ${y - 24}`} />
                    <path d={`M ${xL} ${y} Q ${xL + len * 0.8} ${y - 16} ${xL + len} ${y - 30}`} />
                    <path d={`M ${xR} ${y} Q ${xR + len} ${y - 10} ${xR + len + 8} ${y - 24}`} />
                    <path d={`M ${xR} ${y} Q ${xR - len * 0.8} ${y - 16} ${xR - len} ${y - 30}`} />
                  </g>
                );
              })}
              {/* Upper eucalyptus wreath arc */}
              <path d="M 38 118 Q 108 62 172 96 M 322 118 Q 252 62 188 96" />
              {[72, 114, 146, 288, 246, 214].map((x, idx) => (
                <circle key={`euc-${idx}`} cx={x} cy={idx % 2 === 0 ? 86 : 102} r="9" />
              ))}
            </g>
          </DebossGroup>
        );

      case 'wd097-heirloom-letter':
        // Vintage postage stamps, airmail cancellation waves & script postmarks
        return (
          <DebossGroup highlight={highlight} shadow={shadow} baseStroke={baseStroke}>
            <g strokeWidth="1.4" strokeLinecap="round" fill="none">
              {/* Top-right postage stamp */}
              <rect x="242" y="42" width="76" height="92" strokeDasharray="4 3" />
              <rect x="252" y="52" width="56" height="72" />
              <path d="M 262 104 L 280 70 L 298 104 Z" />
              {/* Circular postmark & wavy cancellation lines */}
              <circle cx="198" cy="96" r="34" />
              <circle cx="198" cy="96" r="24" strokeDasharray="3 3" />
              <path d="M 48 84 Q 82 70 116 84 T 160 84" />
              <path d="M 48 98 Q 82 84 116 98 T 160 98" />
              <path d="M 48 112 Q 82 98 116 112 T 160 112" />
              {/* Bottom heirloom stamp & calligraphy flourishes */}
              <circle cx="96" cy="536" r="38" />
              <circle cx="96" cy="536" r="28" />
              <path d="M 150 526 Q 210 508 266 526 T 326 526" />
              <path d="M 150 546 Q 210 528 266 546 T 326 546" />
              <rect x="22" y="22" width="316" height="596" strokeWidth="1" />
            </g>
          </DebossGroup>
        );

      case 'wd099-autumn-ginkgo':
        // Raised ginkgo fan leaves & Japanese maple leaves
        return (
          <DebossGroup highlight={highlight} shadow={shadow} baseStroke={baseStroke}>
            <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
              {/* Branches */}
              <path d="M 16 144 C 74 128, 126 156, 166 204" />
              <path d="M 344 144 C 286 128, 234 156, 194 204" />
              <path d="M 16 510 C 82 486, 124 446, 168 412" />
              <path d="M 344 510 C 278 486, 236 446, 192 412" />
              {/* Ginkgo fan leaves */}
              {[
                [72, 108, -18], [132, 164, 24], [288, 108, 18], [228, 164, -24],
                [84, 488, -28], [276, 488, 28], [126, 434, 16], [234, 434, -16],
              ].map(([x, y, r], i) => (
                <g key={`gk-${i}`} transform={`translate(${x},${y}) rotate(${r})`}>
                  <path d="M 0 18 L 0 0 C -22 -4, -30 -24, -14 -32 C -6 -28, -2 -22, 0 -16 C 2 -22, 6 -28, 14 -32 C 30 -24, 22 -4, 0 0 Z" />
                  <path d="M 0 0 L -10 -20 M 0 0 L 0 -16 M 0 0 L 10 -20" strokeWidth="0.9" />
                </g>
              ))}
              {/* Maple stars */}
              {[[66, 260], [294, 260], [66, 386], [294, 386]].map(([x, y], i) => (
                <g key={`mp-${i}`} transform={`translate(${x},${y})`}>
                  <path d="M 0 16 L 0 -22 M 0 -2 L -18 -14 M 0 -2 L 18 -14 M 0 4 L -16 6 M 0 4 L 16 6" />
                </g>
              ))}
            </g>
          </DebossGroup>
        );

      case 'wd100-white-gallery':
        // Sculptural white-on-white architectural geometry + signature red silk thread
        return (
          <>
            <DebossGroup highlight={highlight} shadow={shadow} baseStroke={baseStroke}>
              <g strokeWidth="1.9" fill="none">
                <rect x="28" y="28" width="304" height="584" />
                <circle cx="180" cy="180" r="96" />
                <circle cx="180" cy="460" r="96" />
                <line x1="28" y1="320" x2="332" y2="320" />
                <line x1="180" y1="28" x2="180" y2="612" />
                <polygon points="180,84 276,320 180,556 84,320" />
              </g>
            </DebossGroup>
            {/* Fine red silk thread tied across the architectural envelope */}
            <g fill="none" stroke="#B91C1C" strokeLinecap="round">
              <path d="M 0 318 Q 90 326 180 320 Q 270 314 360 322" strokeWidth="1.5" opacity="0.88" />
              <path d="M 180 320 C 166 362, 152 396, 136 426" strokeWidth="1.25" opacity="0.85" />
              <path d="M 180 320 C 194 358, 212 392, 224 416" strokeWidth="1.25" opacity="0.85" />
            </g>
          </>
        );

      default:
        return (
          <DebossGroup highlight={highlight} shadow={shadow} baseStroke={baseStroke}>
            <g strokeWidth="1.5" fill="none">
              <rect x="24" y="24" width="312" height="592" />
              <ellipse cx="180" cy="320" rx="126" ry="214" />
            </g>
          </DebossGroup>
        );
    }
  };

  return (
    <svg
      className="tac-deboss-svg"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <filter id={`deboss-spec-${uid}`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.1" result="blur" />
          <feSpecularLighting
            in="blur"
            surfaceScale="2.4"
            specularConstant="0.55"
            specularExponent="18"
            lightingColor="#ffffff"
            result="specOut"
          >
            <fePointLight x="-120" y="-160" z="180" />
          </feSpecularLighting>
          <feComposite in="specOut" in2="SourceAlpha" operator="in" result="specMask" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="specMask" />
          </feMerge>
        </filter>
      </defs>
      <g filter={`url(#deboss-spec-${uid})`}>{renderReliefPaths()}</g>
    </svg>
  );
}

/**
 * Style A Pocket Envelope Flanking Botanical / Theme Edge Clusters
 * Tucked behind the left and right edges of the textured pocket envelope.
 */
export function PocketEdgeClusters({ motif, palette = {} }) {
  const c1 = palette.clusterPrimary || palette.accent || '#6F1729';
  const c2 = palette.clusterSecondary || palette.bg || '#FAF7F2';
  const leaf = palette.clusterLeaf || '#485945';
  const gold = palette.accentLight || '#C8A45D';

  const renderSide = (flipX = false) => {
    const transform = flipX ? 'translate(360, 0) scale(-1, 1)' : undefined;

    if (motif === 'wd092-gatsby-deco') {
      // Art Deco metallic gold sunburst fans tucked behind edges
      return (
        <g transform={transform}>
          <g transform="translate(18, 280)" stroke={gold} fill="none">
            {[0, 18, 36, 54, 72, 90, 108, 126, 144, 162].map((deg) => (
              <line
                key={deg}
                x1="0"
                y1="0"
                x2={Math.sin((deg * Math.PI) / 180) * 92}
                y2={-Math.cos((deg * Math.PI) / 180) * 92}
                strokeWidth="1.2"
                opacity="0.72"
              />
            ))}
            <path d="M 0 -74 A 74 74 0 0 1 0 74" strokeWidth="1.5" opacity="0.85" />
            <path d="M 0 -52 A 52 52 0 0 1 0 52" strokeWidth="1" opacity="0.7" />
          </g>
        </g>
      );
    }

    if (motif === 'wd087-midnight-astrolabe') {
      // Gold eucalyptus branches & celestial star sprigs
      return (
        <g transform={transform}>
          <path d="M -6 376 Q 38 308 58 214 Q 68 168 48 118" fill="none" stroke={gold} strokeWidth="1.4" opacity="0.85" />
          {[
            [24, 330, -28], [46, 288, 22], [52, 236, -24], [58, 188, 26], [48, 144, -18],
          ].map(([x, y, r], i) => (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx="13"
              ry="7.5"
              transform={`rotate(${r} ${x} ${y})`}
              fill={i % 2 === 0 ? gold : leaf}
              fillOpacity="0.82"
              stroke={gold}
              strokeWidth="0.7"
            />
          ))}
          {[[68, 152], [38, 198], [72, 268]].map(([x, y], i) => (
            <path
              key={`st-${i}`}
              d={`M ${x} ${y - 8} L ${x + 2} ${y - 2} L ${x + 8} ${y} L ${x + 2} ${y + 2} L ${x} ${y + 8} L ${x - 2} ${y + 2} L ${x - 8} ${y} L ${x - 2} ${y - 2} Z`}
              fill={c2}
              opacity="0.92"
            />
          ))}
        </g>
      );
    }

    if (motif === 'wd089-amalfi-riviera') {
      // Coastal Amalfi lemons & magenta bougainvillea clusters
      return (
        <g transform={transform}>
          <path d="M -8 370 Q 40 296 54 190 Q 60 144 38 110" fill="none" stroke={leaf} strokeWidth="1.8" />
          {[[26, 316, -26], [52, 260, 24], [48, 196, -22], [40, 146, 20]].map(([x, y, r], i) => (
            <ellipse key={i} cx={x} cy={y} rx="18" ry="8" transform={`rotate(${r} ${x} ${y})`} fill={leaf} opacity="0.9" />
          ))}
          {/* Sunlit lemons */}
          {[[38, 232, -16], [28, 168, 18]].map(([x, y, r], i) => (
            <g key={`lem-${i}`} transform={`translate(${x},${y}) rotate(${r})`}>
              <ellipse rx="16" ry="11" fill={c1} stroke="#f7e29c" strokeWidth="1" />
              <circle cx="-15" cy="0" r="2.6" fill={c1} />
              <circle cx="15" cy="0" r="2.6" fill={c1} />
            </g>
          ))}
          {/* Bougainvillea blossoms */}
          {[[54, 294], [18, 268], [56, 140]].map(([x, y], i) => (
            <g key={`bg-${i}`} transform={`translate(${x},${y})`}>
              {[0, 120, 240].map((d) => (
                <ellipse key={d} cx="0" cy="-7" rx="6" ry="9" transform={`rotate(${d})`} fill={c2} opacity="0.92" />
              ))}
              <circle r="2.4" fill="#fff7d6" />
            </g>
          ))}
        </g>
      );
    }

    if (motif === 'wd095-desert-copper') {
      // Pampas grass plumes & dried desert palm fan
      return (
        <g transform={transform}>
          {/* Dried palm fan */}
          <g transform="translate(10, 286)" stroke={c1} fill={c2} fillOpacity="0.65">
            {[-54, -36, -18, 0, 18, 36, 54].map((deg) => (
              <path
                key={deg}
                d="M 0 0 L -7 -72 L 0 -86 L 7 -72 Z"
                transform={`rotate(${deg + 42})`}
                strokeWidth="0.9"
              />
            ))}
          </g>
          {/* Pampas grass plume */}
          <path d="M 4 388 Q 36 286 58 148" fill="none" stroke={leaf} strokeWidth="1.6" />
          {Array.from({ length: 14 }).map((_, i) => {
            const y = 266 - i * 9;
            const x = 36 + i * 1.4;
            return (
              <g key={`pm-${i}`} stroke={c2} strokeWidth="1.1" opacity="0.88">
                <line x1={x} y1={y} x2={x - 16} y2={y - 14} />
                <line x1={x} y1={y} x2={x + 16} y2={y - 12} />
              </g>
            );
          })}
        </g>
      );
    }

    // Default lush layered floral & foliage cluster (WD081 Burgundy/Ivory Roses, WD085 Cordoba Olive/Brass, WD098 Taj Mahal Jasmine/Rose)
    return (
      <g transform={transform}>
        <path d="M -6 382 Q 38 308 56 218 Q 64 166 42 114" fill="none" stroke={leaf} strokeWidth="1.6" opacity="0.9" />
        {/* Foliage leaves */}
        {[
          [24, 336, -34], [52, 294, 24], [58, 242, -26], [56, 186, 28], [40, 138, -22], [22, 206, -42],
        ].map(([x, y, r], i) => (
          <path
            key={i}
            d="M 0 0 C -9 -10, -10 -24, 0 -32 C 10 -24, 9 -10, 0 0 Z"
            transform={`translate(${x},${y}) rotate(${r})`}
            fill={i % 2 === 0 ? leaf : gold}
            fillOpacity={i % 2 === 0 ? '0.88' : '0.52'}
            stroke={gold}
            strokeWidth="0.6"
          />
        ))}
        {/* Layered Hero Rose / Jasmine Blossoms */}
        {[
          [32, 274, 1.15, c1, c2],
          [46, 212, 0.92, c2, c1],
          [26, 158, 0.78, c1, gold],
        ].map(([cx, cy, s, fOuter, fInner], idx) => (
          <g key={`fl-${idx}`} transform={`translate(${cx},${cy}) scale(${s})`}>
            {[0, 60, 120, 180, 240, 300].map((d) => (
              <path
                key={d}
                d="M 0 0 C -11 -8, -13 -22, 0 -24 C 13 -22, 11 -8, 0 0 Z"
                transform={`rotate(${d})`}
                fill={fOuter}
                stroke={gold}
                strokeWidth="0.65"
                opacity="0.95"
              />
            ))}
            {[30, 150, 270].map((d) => (
              <path
                key={d}
                d="M 0 0 C -6 -5, -7 -13, 0 -15 C 7 -13, 6 -5, 0 0 Z"
                transform={`rotate(${d})`}
                fill={fInner}
                opacity="0.92"
              />
            ))}
            <circle r="3.6" fill={gold} />
          </g>
        ))}
      </g>
    );
  };

  return (
    <svg
      className="tac-pocket-clusters-svg"
      viewBox="0 0 360 520"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      {renderSide(false)}
      {renderSide(true)}
    </svg>
  );
}

/**
 * 3D-Shaded Metallic Wax Seal with Custom Engraved Emblem per Template
 */
export function CustomWaxSealSvg({
  sealMotif = 'rose-relief',
  palette = {},
  groomInitial = 'A',
  brideInitial = 'N',
  size = 86,
}) {
  const uid = useId().replace(/:/g, '');
  const sealBg = palette.sealBg || '#C8A45D';
  const sealRing = palette.sealRing || '#EFE0B6';
  const sealText = palette.sealText || '#3E0B15';

  const renderEmblem = () => {
    switch (sealMotif) {
      case 'rose-relief':
        return (
          <g fill="none" stroke={sealText} strokeWidth="1.5" strokeLinecap="round">
            <path d="M 50 38 C 42 38, 38 46, 44 52 C 50 58, 60 54, 58 44 C 56 36, 44 32, 36 42 C 30 50, 36 64, 50 64 C 64 64, 68 50, 62 39" />
            <circle cx="50" cy="48" r="4" />
            <path d="M 38 66 Q 50 72 62 66" strokeWidth="1.2" />
          </g>
        );
      case 'botanical-leaf':
        return (
          <g fill="none" stroke={sealText} strokeWidth="1.5" strokeLinecap="round">
            <path d="M 50 68 C 50 54, 50 42, 50 31" />
            <path d="M 50 60 C 38 56, 36 44, 46 42 C 48 48, 49 54, 50 60 Z" />
            <path d="M 50 52 C 62 48, 64 36, 54 34 C 52 40, 51 46, 50 52 Z" />
            <path d="M 50 42 C 42 36, 42 29, 50 28 C 58 29, 58 36, 50 42 Z" />
          </g>
        );
      case 'royal-crown':
        return (
          <g fill="none" stroke={sealText} strokeWidth="1.5" strokeLinejoin="round">
            <path d="M 34 60 L 32 42 L 42 50 L 50 34 L 58 50 L 68 42 L 66 60 Z" />
            <line x1="34" y1="64" x2="66" y2="64" />
            <circle cx="50" cy="31" r="2" fill={sealText} />
            <circle cx="32" cy="39" r="1.6" fill={sealText} />
            <circle cx="68" cy="39" r="1.6" fill={sealText} />
          </g>
        );
      case 'kerongsang-medallion':
        return (
          <g fill="none" stroke={sealText} strokeWidth="1.45">
            <polygon points="50,30 56,44 70,50 56,56 50,70 44,56 30,50 44,44" />
            <polygon points="50,37 54,46 63,50 54,54 50,63 46,54 37,50 46,46" />
            <circle cx="50" cy="50" r="3.5" fill={sealText} />
          </g>
        );
      case 'girih-star':
        return (
          <g transform="translate(50,50)" fill="none" stroke={sealText} strokeWidth="1.4">
            <rect x="-13" y="-13" width="26" height="26" />
            <rect x="-13" y="-13" width="26" height="26" transform="rotate(45)" />
            <circle r="5" />
          </g>
        );
      case 'phoenix-peony':
        return (
          <g fill="none" stroke={sealText} strokeWidth="1.45" strokeLinecap="round">
            <path d="M 34 62 C 36 44, 52 34, 66 36 C 58 44, 52 46, 56 56 C 48 54, 42 56, 34 62 Z" />
            <path d="M 46 44 C 48 36, 56 32, 62 30" />
            <circle cx="48" cy="48" r="3" />
          </g>
        );
      case 'crescent-compass':
        return (
          <g fill="none" stroke={sealText} strokeWidth="1.45">
            <path d="M 52 34 A 14 14 0 1 0 64 56 A 11 11 0 1 1 52 34 Z" fill={sealText} fillOpacity="0.22" />
            <path d="M 56 36 L 58 42 L 64 44 L 58 46 L 56 52 L 54 46 L 48 44 L 54 42 Z" fill={sealText} />
            <line x1="50" y1="29" x2="50" y2="71" strokeDasharray="2 3" strokeWidth="0.9" />
            <line x1="29" y1="50" x2="71" y2="50" strokeDasharray="2 3" strokeWidth="0.9" />
          </g>
        );
      case 'olive-wreath':
        return (
          <g fill="none" stroke={sealText} strokeWidth="1.45" strokeLinecap="round">
            <path d="M 44 66 C 30 58, 30 38, 46 32" />
            <path d="M 56 66 C 70 58, 70 38, 54 32" />
            {[38, 48, 58].map((y) => (
              <g key={y}>
                <ellipse cx="35" cy={y} rx="4" ry="2" transform={`rotate(-25 35 ${y})`} />
                <ellipse cx="65" cy={y} rx="4" ry="2" transform={`rotate(25 65 ${y})`} />
              </g>
            ))}
            <text x="50" y="54" textAnchor="middle" fill={sealText} stroke="none" fontSize="13" fontFamily="Georgia, serif" fontWeight="700">
              {groomInitial}{brideInitial}
            </text>
          </g>
        );
      case 'majolica-tile':
        return (
          <g transform="translate(50,50)" fill="none" stroke={sealText} strokeWidth="1.4">
            <circle r="16" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
              <path key={d} d="M 0 0 Q 4 -8 0 -15 Q -4 -8 0 0 Z" transform={`rotate(${d})`} />
            ))}
          </g>
        );
      case 'oval-cameo':
        return (
          <g fill="none" stroke={sealText} strokeWidth="1.4">
            <ellipse cx="50" cy="50" rx="14" ry="19" />
            <ellipse cx="50" cy="50" rx="10" ry="15" strokeDasharray="2 2" />
            <text x="50" y="54" textAnchor="middle" fill={sealText} stroke="none" fontSize="12" fontFamily="Georgia, serif" fontStyle="italic">
              {groomInitial}&amp;{brideInitial}
            </text>
          </g>
        );
      case 'origami-crane':
        return (
          <g fill="none" stroke={sealText} strokeWidth="1.45" strokeLinejoin="round">
            <polygon points="50,34 68,46 54,54 62,64 50,58 38,64 46,54 32,46" />
            <line x1="50" y1="34" x2="50" y2="58" />
          </g>
        );
      case 'deco-diamond':
        return (
          <g fill="none" stroke={sealText} strokeWidth="1.45">
            <polygon points="50,29 70,50 50,71 30,50" />
            <polygon points="50,36 63,50 50,64 37,50" />
            <line x1="50" y1="29" x2="50" y2="36" />
            <line x1="50" y1="64" x2="50" y2="71" />
            <text x="50" y="54" textAnchor="middle" fill={sealText} stroke="none" fontSize="11" fontFamily="Georgia, serif" fontWeight="700">
              {groomInitial}{brideInitial}
            </text>
          </g>
        );
      case 'aegean-wave':
        return (
          <g fill="none" stroke={sealText} strokeWidth="1.6" strokeLinecap="round">
            <path d="M 32 44 Q 41 36 50 44 T 68 44" />
            <path d="M 32 52 Q 41 44 50 52 T 68 52" />
            <path d="M 32 60 Q 41 52 50 60 T 68 60" />
          </g>
        );
      case 'orchid-blossom':
        return (
          <g transform="translate(50,50)" fill="none" stroke={sealText} strokeWidth="1.45">
            <path d="M 0 0 C -12 -10, -20 -2, -14 8 C -8 14, -2 8, 0 0 Z" />
            <path d="M 0 0 C 12 -10, 20 -2, 14 8 C 8 14, 2 8, 0 0 Z" />
            <path d="M 0 0 C -6 -14, 6 -14, 0 -18 C -4 -14, -4 -6, 0 0 Z" />
            <path d="M 0 0 C -6 10, -2 16, 0 13 C 2 16, 6 10, 0 0 Z" />
            <circle r="2.6" fill={sealText} />
          </g>
        );
      case 'desert-sunburst':
        return (
          <g transform="translate(50,50)" fill="none" stroke={sealText} strokeWidth="1.45">
            <circle r="7" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((d) => (
              <line
                key={d}
                x1="0"
                y1="-10"
                x2="0"
                y2={d % 60 === 0 ? '-18' : '-14'}
                transform={`rotate(${d})`}
              />
            ))}
          </g>
        );
      case 'stag-fern':
        return (
          <g fill="none" stroke={sealText} strokeWidth="1.45" strokeLinecap="round">
            <path d="M 50 66 L 50 38" />
            <path d="M 50 48 C 42 44, 38 36, 40 31 M 42 40 L 36 40" />
            <path d="M 50 48 C 58 44, 62 36, 60 31 M 58 40 L 64 40" />
            <path d="M 42 60 L 50 54 L 58 60" />
          </g>
        );
      case 'mughal-mehrab':
        return (
          <g fill="none" stroke={sealText} strokeWidth="1.45">
            <path d="M 38 64 L 38 48 C 38 40, 44 36, 50 31 C 56 36, 62 40, 62 48 L 62 64 Z" />
            <circle cx="50" cy="49" r="4" />
          </g>
        );
      case 'ginkgo-maple':
        return (
          <g fill="none" stroke={sealText} strokeWidth="1.45" strokeLinecap="round">
            <path d="M 50 66 L 50 50 C 34 48, 30 34, 42 30 C 46 34, 48 38, 50 42 C 52 38, 54 34, 58 30 C 70 34, 66 48, 50 50 Z" />
            <path d="M 50 50 L 44 38 M 50 50 L 56 38" strokeWidth="1" />
          </g>
        );
      case 'crimson-monogram':
      case 'red-thread-seal':
      default:
        return (
          <text
            x="50"
            y="55"
            textAnchor="middle"
            fill={sealText}
            fontSize="16"
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontWeight="700"
            letterSpacing="1"
          >
            {groomInitial}&amp;{brideInitial}
          </text>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="tac-wax-svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`wax-grad-${uid}`} cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor={sealRing} />
          <stop offset="52%" stopColor={sealBg} />
          <stop offset="100%" stopColor={sealBg} stopOpacity="0.82" />
        </radialGradient>
        <filter id={`wax-shadow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000000" floodOpacity="0.34" />
        </filter>
      </defs>
      {/* Organic hand-pressed scalloped wax perimeter */}
      <path
        d="M 50 4 C 60 3, 68 8, 76 11 C 84 15, 90 22, 93 31 C 96 40, 95 49, 94 58 C 93 67, 89 77, 81 84 C 73 91, 62 94, 52 95 C 41 96, 30 93, 21 86 C 12 79, 7 69, 6 58 C 4 47, 6 36, 11 26 C 16 17, 25 11, 35 7 C 40 5, 45 4, 50 4 Z"
        fill={`url(#wax-grad-${uid})`}
        filter={`url(#wax-shadow-${uid})`}
      />
      {/* Raised metallic wax lip */}
      <circle cx="50" cy="50" r="36" fill="none" stroke={sealRing} strokeWidth="2.8" opacity="0.68" />
      <circle cx="50" cy="50" r="32" fill="none" stroke={sealText} strokeWidth="0.9" opacity="0.38" />
      <circle
        cx="50"
        cy="50"
        r="28.5"
        fill="none"
        stroke={sealRing}
        strokeWidth="0.9"
        strokeDasharray="2.5 2.5"
        opacity="0.72"
      />
      {/* Custom Engraved Emblem */}
      <g opacity="0.9">{renderEmblem()}</g>
    </svg>
  );
}

/**
 * Custom Line-Art Venue Vignette (20 bespoke minimalist architectural SVGs)
 */
export function VenueLineArtVignette({ venueArt, color = '#580F1E', accent = '#C8A45D' }) {
  const renderArt = () => {
    switch (venueArt) {
      case 'fairytale-castle':
        return (
          <g stroke={color} fill="none" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 38 78 L 202 78" stroke={accent} />
            <path d="M 64 78 L 64 46 L 72 26 L 80 46 L 80 78" />
            <path d="M 92 78 L 92 38 L 104 16 L 116 38 L 116 78" />
            <path d="M 124 78 L 124 38 L 136 16 L 148 38 L 148 78" />
            <path d="M 160 78 L 160 46 L 168 26 L 176 46 L 176 78" />
            <path d="M 110 78 L 110 60 C 110 53, 130 53, 130 60 L 130 78" stroke={accent} />
            <path d="M 80 56 L 92 56 M 148 56 L 160 56" />
          </g>
        );
      case 'malay-palace-pavilion':
        return (
          <g stroke={color} fill="none" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 34 78 L 206 78" stroke={accent} />
            <path d="M 48 48 Q 120 12 192 48" />
            <path d="M 66 36 Q 120 16 174 36" stroke={accent} />
            <path d="M 64 48 L 64 78 M 96 42 L 96 78 M 144 42 L 144 78 M 176 48 L 176 78" />
            <path d="M 106 78 L 106 58 C 106 49, 134 49, 134 58 L 134 78" stroke={accent} />
            <line x1="120" y1="12" x2="120" y2="24" stroke={accent} />
          </g>
        );
      case 'cordoba-dome':
        return (
          <g stroke={color} fill="none" strokeWidth="1.2" strokeLinecap="round">
            <path d="M 36 78 L 204 78" stroke={accent} />
            <path d="M 78 44 C 78 20, 162 20, 162 44" />
            <path d="M 62 78 L 62 44 L 178 44 L 178 78" />
            <path d="M 98 78 L 98 62 C 92 54, 102 44, 120 44 C 138 44, 148 54, 142 62 L 142 78" stroke={accent} />
            <path d="M 72 78 L 72 58 C 72 52, 86 52, 86 58 L 86 78" />
            <path d="M 154 78 L 154 58 C 154 52, 168 52, 168 58 L 168 78" />
            <path d="M 120 14 L 120 22" stroke={accent} />
          </g>
        );
      case 'melaka-courtyard-arch':
        return (
          <g stroke={color} fill="none" strokeWidth="1.2" strokeLinecap="round">
            <path d="M 34 78 L 206 78" stroke={accent} />
            <path d="M 52 36 Q 120 18 188 36 L 182 78 L 58 78 Z" />
            <path d="M 96 78 L 96 52 C 96 42, 144 42, 144 52 L 144 78" stroke={accent} />
            <rect x="68" y="48" width="18" height="22" />
            <rect x="154" y="48" width="18" height="22" />
            <ellipse cx="120" cy="48" rx="6" ry="8" stroke={accent} />
          </g>
        );
      case 'celestial-observatory':
        return (
          <g stroke={color} fill="none" strokeWidth="1.2" strokeLinecap="round">
            <path d="M 36 78 L 204 78" stroke={accent} />
            <path d="M 72 54 A 48 44 0 0 1 168 54 Z" />
            <path d="M 64 54 L 176 54 L 176 78 L 64 78 Z" />
            <path d="M 120 10 L 138 54" stroke={accent} />
            <circle cx="58" cy="24" r="2" fill={accent} stroke="none" />
            <circle cx="182" cy="20" r="2.2" fill={accent} stroke="none" />
            <circle cx="164" cy="30" r="1.4" fill={accent} stroke="none" />
            <path d="M 106 78 L 106 60 C 106 54, 134 54, 134 60 L 134 78" stroke={accent} />
          </g>
        );
      case 'french-chateau':
        return (
          <g stroke={color} fill="none" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 30 78 L 210 78" stroke={accent} />
            <polygon points="56,36 70,18 84,36" />
            <rect x="58" y="36" width="24" height="42" />
            <polygon points="156,36 170,18 184,36" />
            <rect x="158" y="36" width="24" height="42" />
            <rect x="82" y="42" width="76" height="36" />
            <polygon points="80,42 120,26 160,42" />
            <path d="M 108 78 L 108 58 C 108 50, 132 50, 132 58 L 132 78" stroke={accent} />
          </g>
        );
      case 'amalfi-coastal-arch':
        return (
          <g stroke={color} fill="none" strokeWidth="1.2" strokeLinecap="round">
            <path d="M 36 78 Q 78 68 120 76 T 204 74" stroke={accent} />
            <path d="M 62 72 L 62 32 C 62 16, 178 16, 178 32 L 178 72" />
            <path d="M 78 72 L 78 38 C 78 24, 162 24, 162 38 L 162 72" stroke={accent} />
            <circle cx="120" cy="48" r="10" stroke={accent} />
            <path d="M 92 64 Q 120 58 148 64" />
          </g>
        );
      case 'garden-gate-teacup':
        return (
          <g stroke={color} fill="none" strokeWidth="1.2" strokeLinecap="round">
            <path d="M 42 78 L 198 78" stroke={accent} />
            {/* Wrought iron garden gate arch */}
            <path d="M 68 78 L 68 34 C 68 14, 172 14, 172 34 L 172 78" />
            <line x1="88" y1="30" x2="88" y2="78" strokeOpacity="0.45" />
            <line x1="152" y1="30" x2="152" y2="78" strokeOpacity="0.45" />
            {/* Bone-china teacup silhouette centered */}
            <path d="M 102 56 L 138 56 C 138 68, 130 74, 120 74 C 110 74, 102 68, 102 56 Z" stroke={accent} />
            <path d="M 138 59 C 146 59, 146 67, 137 67" stroke={accent} />
            <path d="M 96 74 L 144 74" stroke={accent} />
          </g>
        );
      case 'kyoto-pavilion':
        return (
          <g stroke={color} fill="none" strokeWidth="1.25" strokeLinecap="round">
            <path d="M 38 78 L 202 78" stroke={accent} />
            {/* Torii / Kyoto pavilion roof */}
            <path d="M 54 28 Q 120 38 186 28" />
            <path d="M 62 38 L 178 38" stroke={accent} />
            <line x1="84" y1="34" x2="80" y2="78" />
            <line x1="156" y1="34" x2="160" y2="78" />
            <line x1="120" y1="32" x2="120" y2="38" stroke={accent} />
            <path d="M 96 78 Q 120 66 144 78" stroke={accent} />
          </g>
        );
      case 'art-deco-ballroom':
        return (
          <g stroke={color} fill="none" strokeWidth="1.2">
            <path d="M 34 78 L 206 78" stroke={accent} />
            <path d="M 56 78 L 56 44 L 78 44 L 78 30 L 100 30 L 100 16 L 140 16 L 140 30 L 162 30 L 162 44 L 184 44 L 184 78" />
            <path d="M 104 78 L 104 46 L 136 46 L 136 78" stroke={accent} />
            <line x1="120" y1="16" x2="120" y2="78" stroke={accent} strokeOpacity="0.6" />
          </g>
        );
      case 'santorini-blue-dome':
        return (
          <g stroke={color} fill="none" strokeWidth="1.25" strokeLinecap="round">
            <path d="M 36 78 L 204 78" stroke={accent} />
            <path d="M 88 46 A 32 28 0 0 1 152 46 Z" fill={color} fillOpacity="0.14" />
            <rect x="78" y="46" width="84" height="32" />
            <path d="M 52 78 L 52 54 L 78 54 M 162 54 L 188 54 L 188 78" />
            <path d="M 110 78 L 110 60 C 110 54, 130 54, 130 60 L 130 78" stroke={accent} />
            <line x1="120" y1="10" x2="120" y2="18" />
          </g>
        );
      case 'glass-orchid-house':
        return (
          <g stroke={color} fill="none" strokeWidth="1.15" strokeLinecap="round">
            <path d="M 34 78 L 206 78" stroke={accent} />
            <path d="M 56 78 L 56 46 C 56 18, 184 18, 184 46 L 184 78" />
            <path d="M 88 78 L 88 44 C 88 26, 152 26, 152 44 L 152 78" stroke={accent} />
            <line x1="120" y1="22" x2="120" y2="78" />
            <line x1="56" y1="48" x2="184" y2="48" strokeOpacity="0.5" />
          </g>
        );
      case 'desert-arch-pavilion':
        return (
          <g stroke={color} fill="none" strokeWidth="1.2" strokeLinecap="round">
            <path d="M 28 76 Q 78 66 130 74 T 212 72" stroke={accent} />
            <path d="M 76 74 L 76 34 C 76 18, 164 18, 164 34 L 164 74" />
            <circle cx="120" cy="40" r="11" stroke={accent} />
            <path d="M 94 74 L 94 56 C 94 46, 146 46, 146 56 L 146 74" />
          </g>
        );
      case 'forest-lodge-arch':
        return (
          <g stroke={color} fill="none" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 32 78 L 208 78" stroke={accent} />
            <polygon points="74,78 120,20 166,78" />
            <polygon points="94,78 120,42 146,78" stroke={accent} />
            {/* Pine silhouettes */}
            <path d="M 54 78 L 54 44 M 44 66 L 54 52 L 64 66 M 46 56 L 54 44 L 62 56" />
            <path d="M 186 78 L 186 44 M 176 66 L 186 52 L 196 66 M 178 56 L 186 44 L 194 56" />
          </g>
        );
      case 'heritage-manor-stamp':
        return (
          <g stroke={color} fill="none" strokeWidth="1.2" strokeLinecap="round">
            <rect x="64" y="18" width="112" height="60" strokeDasharray="3 3" stroke={accent} />
            <rect x="72" y="26" width="96" height="44" />
            <path d="M 84 62 L 84 42 L 120 30 L 156 42 L 156 62" />
            <path d="M 110 62 L 110 48 C 110 43, 130 43, 130 48 L 130 62" stroke={accent} />
          </g>
        );
      case 'taj-mahal-dome':
        return (
          <g stroke={color} fill="none" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 32 78 L 208 78" stroke={accent} />
            {/* Onion dome */}
            <path d="M 96 44 C 90 32, 106 20, 120 14 C 134 20, 150 32, 144 44 Z" />
            <rect x="76" y="44" width="88" height="34" />
            <path d="M 106 78 L 106 58 C 106 49, 134 49, 134 58 L 134 78" stroke={accent} />
            {/* Twin minarets */}
            <path d="M 52 78 L 54 34 L 60 34 L 62 78 M 178 78 L 180 34 L 186 34 L 188 78" />
          </g>
        );
      case 'autumn-garden-bridge':
        return (
          <g stroke={color} fill="none" strokeWidth="1.2" strokeLinecap="round">
            <path d="M 34 74 Q 120 42 206 74" />
            <path d="M 46 66 Q 120 32 194 66" stroke={accent} />
            <line x1="76" y1="54" x2="76" y2="66" />
            <line x1="120" y1="45" x2="120" y2="57" />
            <line x1="164" y1="54" x2="164" y2="66" />
            <path d="M 56 78 Q 88 72 120 78 T 184 78" stroke={accent} strokeOpacity="0.65" />
          </g>
        );
      case 'minimalist-gallery-atrium':
        return (
          <g stroke={color} fill="none" strokeWidth="1.15">
            <rect x="52" y="20" width="136" height="58" />
            <line x1="98" y1="20" x2="98" y2="78" />
            <line x1="142" y1="20" x2="142" y2="78" />
            <path d="M 98 78 L 98 46 C 98 34, 142 34, 142 46 L 142 78" stroke={accent} />
          </g>
        );
      case 'botanical-estate':
      case 'grand-arch-conservatory':
      default:
        return (
          <g stroke={color} fill="none" strokeWidth="1.2" strokeLinecap="round">
            <path d="M 34 78 L 206 78" stroke={accent} />
            <path d="M 62 78 L 62 42 C 62 20, 178 20, 178 42 L 178 78" />
            <path d="M 84 78 L 84 46 C 84 30, 156 30, 156 46 L 156 78" stroke={accent} />
            <line x1="120" y1="24" x2="120" y2="78" strokeOpacity="0.55" />
            <path d="M 62 56 L 178 56" strokeOpacity="0.45" />
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 240 88"
      className="tac-venue-vignette-svg"
      aria-hidden="true"
    >
      {renderArt()}
    </svg>
  );
}

/**
 * Editorial Asymmetric Inner Card Framing (Inspired by Reference Image 1)
 */
export function EditorialCardFrameSvg({ frameStyle = 'asymmetric-gold-arch', palette = {} }) {
  const accent = palette.accent || '#580F1E';
  const foil = palette.accentLight || '#C8A45D';

  if (frameStyle === 'deco-stepped') {
    return (
      <svg className="tac-card-frame-svg" viewBox="0 0 360 640" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M 18 42 L 42 18 L 318 18 L 342 42 L 342 598 L 318 622 L 42 622 L 18 598 Z"
          fill="none"
          stroke={foil}
          strokeWidth="1.5"
        />
        <path
          d="M 26 48 L 48 26 L 312 26 L 334 48 L 334 592 L 312 614 L 48 614 L 26 592 Z"
          fill="none"
          stroke={accent}
          strokeWidth="0.8"
          opacity="0.5"
        />
      </svg>
    );
  }

  if (frameStyle === 'moorish-double-arch') {
    return (
      <svg className="tac-card-frame-svg" viewBox="0 0 360 640" preserveAspectRatio="none" aria-hidden="true">
        <rect x="14" y="14" width="332" height="612" fill="none" stroke={foil} strokeWidth="1" opacity="0.65" />
        <path
          d="M 24 616 L 24 140 C 24 94, 88 54, 180 26 C 272 54, 336 94, 336 140 L 336 616 Z"
          fill="none"
          stroke={foil}
          strokeWidth="1.35"
        />
        <path
          d="M 32 608 L 32 146 C 32 104, 92 66, 180 40 C 268 66, 328 104, 328 146 L 328 608 Z"
          fill="none"
          stroke={accent}
          strokeWidth="0.8"
          strokeDasharray="4 3"
          opacity="0.55"
        />
      </svg>
    );
  }

  if (frameStyle === 'deckled-heirloom') {
    return (
      <svg className="tac-card-frame-svg" viewBox="0 0 360 640" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M 16 20 L 68 17 L 122 21 L 180 17 L 242 21 L 298 17 L 344 20 L 346 140 L 342 290 L 346 460 L 344 620 L 288 623 L 222 619 L 154 623 L 86 619 L 16 620 L 14 480 L 18 320 L 14 160 Z"
          fill="none"
          stroke={accent}
          strokeWidth="1.2"
          opacity="0.45"
        />
        <rect x="26" y="28" width="308" height="584" fill="none" stroke={foil} strokeWidth="0.85" opacity="0.7" />
      </svg>
    );
  }

  if (frameStyle === 'kintsugi-frame') {
    return (
      <svg className="tac-card-frame-svg" viewBox="0 0 360 640" preserveAspectRatio="none" aria-hidden="true">
        <rect x="16" y="16" width="328" height="608" fill="none" stroke={foil} strokeWidth="1.15" opacity="0.8" />
        <path
          d="M 16 116 L 44 134 L 30 166 M 344 488 L 312 512 L 328 548"
          fill="none"
          stroke={foil}
          strokeWidth="1.6"
        />
      </svg>
    );
  }

  if (frameStyle === 'sculptural-gallery') {
    return (
      <svg className="tac-card-frame-svg" viewBox="0 0 360 640" preserveAspectRatio="none" aria-hidden="true">
        <rect x="16" y="16" width="328" height="608" fill="none" stroke="#111111" strokeWidth="0.9" opacity="0.22" />
        <path d="M 24 24 L 336 24 L 336 616 L 24 616 Z" fill="none" stroke="#111111" strokeWidth="0.6" opacity="0.14" />
        <line x1="16" y1="54" x2="86" y2="54" stroke="#B91C1C" strokeWidth="1.4" />
      </svg>
    );
  }

  // Signature Asymmetric Arch Double-Hairline Framing (Ref Image 1)
  return (
    <svg className="tac-card-frame-svg" viewBox="0 0 360 640" preserveAspectRatio="none" aria-hidden="true">
      {/* Outer hairline rectangle */}
      <rect x="14" y="14" width="332" height="612" fill="none" stroke={foil} strokeWidth="1" opacity="0.62" />
      {/* Asymmetric curved arch on left & clean architectural vertical on right */}
      <path
        d="M 24 616 L 24 148 C 24 54, 152 24, 336 24 L 336 616 Z"
        fill="none"
        stroke={foil}
        strokeWidth="1.35"
        opacity="0.85"
      />
      <path
        d="M 30 610 L 30 152 C 30 66, 156 32, 330 32 L 330 610 Z"
        fill="none"
        stroke={accent}
        strokeWidth="0.7"
        opacity="0.34"
      />
    </svg>
  );
}

/**
 * Bespoke Interlocking Couple Monogram Crest (Top of Editorial Card)
 */
export function CoupleMonogramCrest({
  groomInitial = 'A',
  brideInitial = 'N',
  accent = '#580F1E',
  foil = '#C8A45D',
}) {
  return (
    <div className="tac-monogram-crest" aria-hidden="true">
      <svg viewBox="0 0 110 72" width="104" height="68">
        <path
          d="M 16 36 C 16 14, 42 6, 55 18 C 68 6, 94 14, 94 36 C 94 58, 68 66, 55 54 C 42 66, 16 58, 16 36 Z"
          fill="none"
          stroke={foil}
          strokeWidth="1"
          opacity="0.72"
        />
        <circle cx="44" cy="36" r="21" fill="none" stroke={accent} strokeWidth="0.85" opacity="0.45" />
        <circle cx="66" cy="36" r="21" fill="none" stroke={foil} strokeWidth="0.95" opacity="0.7" />
        <text
          x="42"
          y="42"
          textAnchor="middle"
          fill={accent}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="21"
          fontWeight="600"
        >
          {groomInitial}
        </text>
        <text
          x="55"
          y="40"
          textAnchor="middle"
          fill={foil}
          fontFamily="'Great Vibes', cursive"
          fontSize="14"
        >
          &amp;
        </text>
        <text
          x="68"
          y="42"
          textAnchor="middle"
          fill={accent}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="21"
          fontWeight="600"
        >
          {brideInitial}
        </text>
      </svg>
    </div>
  );
}

/**
 * 3-Column Itinerary Crisp Outline Icons
 */
export function ItineraryMilestoneIcon({ type = 'rings', color = '#580F1E', accent = '#C8A45D', porcelain = false }) {
  const strokeColor = porcelain ? color : color;
  const decoColor = accent;
  return (
    <svg viewBox="0 0 42 42" width="32" height="32" className="tac-itin-icon" aria-hidden="true">
      {porcelain && (
        <circle cx="21" cy="21" r="19" fill="none" stroke={decoColor} strokeWidth="0.8" strokeDasharray="2 2" opacity="0.7" />
      )}
      {type === 'rings' && (
        <g fill="none" stroke={strokeColor} strokeWidth="1.35" strokeLinecap="round">
          <circle cx="16.5" cy="23" r="7.5" />
          <circle cx="25.5" cy="23" r="7.5" stroke={decoColor} />
          <path d="M 21 10 L 23.5 13 L 21 16 L 18.5 13 Z" stroke={decoColor} />
        </g>
      )}
      {type === 'teacup' && (
        <g fill="none" stroke={strokeColor} strokeWidth="1.35" strokeLinecap="round">
          <path d="M 10 18 L 30 18 C 30 26, 25 30, 20 30 C 15 30, 10 26, 10 18 Z" />
          <path d="M 30 20 C 35 20, 35 26, 29 26" />
          <line x1="8" y1="32" x2="32" y2="32" stroke={decoColor} />
          <path d="M 17 14 Q 18 11 17 9 M 23 14 Q 24 11 23 9" stroke={decoColor} strokeWidth="1" />
        </g>
      )}
      {type === 'banquet' && (
        <g fill="none" stroke={strokeColor} strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 8 27 A 13 11 0 0 1 34 27 Z" />
          <line x1="6" y1="30" x2="36" y2="30" stroke={decoColor} />
          <circle cx="21" cy="14" r="2" stroke={decoColor} />
        </g>
      )}
      {type === 'camera' && (
        <g fill="none" stroke={strokeColor} strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
          <rect x="8" y="15" width="26" height="17" rx="3" />
          <path d="M 15 15 L 17 11 L 25 11 L 27 15" />
          <circle cx="21" cy="23.5" r="4.8" stroke={decoColor} />
        </g>
      )}
    </svg>
  );
}

/**
 * Tactile Background Ornament Adapter for CardOrnament.jsx
 */
export default function TactileStationeryBackdrop({ palette = {}, designConfig = {} }) {
  return (
    <div className="orn-layer tac-backdrop-layer" aria-hidden="true">
      <TactileGrainOverlay texture={designConfig.fabricTexture || 'cotton'} opacity={0.04} />
      <motion.div
        className="tac-backdrop-frame"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <EditorialCardFrameSvg
          frameStyle={designConfig.frameStyle || 'asymmetric-gold-arch'}
          palette={palette}
        />
      </motion.div>
    </div>
  );
}
