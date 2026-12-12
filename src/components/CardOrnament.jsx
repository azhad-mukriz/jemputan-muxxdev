import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { EXTRA_ORNAMENTS } from './ThemeOrnaments.jsx';
import DynamicTemplateOrnament from './DynamicTemplateOrnament.jsx';
import BoutiqueOrnaments, { BOUTIQUE_IDS } from './BoutiqueOrnaments.jsx';
import BoutiqueStationery61To80, { BOUTIQUE_61_80_MOTIFS } from './BoutiqueStationery61To80.jsx';
import TactileStationeryBackdrop from './TactileStationeryArt.jsx';
import { TACTILE_81_100_IDS, TACTILE_81_100_MOTIFS } from '../data/tactileTemplates81To100.js';

const FLOATING_ITEMS = [
  { id: 'f1', left: '7%', size: 16, delay: 0, dur: 10.5, drift: 22, rot: 45 },
  { id: 'f2', left: '19%', size: 13, delay: 2.2, dur: 12.2, drift: -18, rot: -55 },
  { id: 'f3', left: '34%', size: 17, delay: 4.1, dur: 11.0, drift: 26, rot: 65 },
  { id: 'f4', left: '51%', size: 14, delay: 1.1, dur: 12.8, drift: -22, rot: -48 },
  { id: 'f5', left: '66%', size: 16, delay: 3.3, dur: 10.2, drift: 20, rot: 58 },
  { id: 'f6', left: '81%', size: 13, delay: 5.0, dur: 11.6, drift: -20, rot: -62 },
  { id: 'f7', left: '91%', size: 15, delay: 6.5, dur: 12.5, drift: -16, rot: 42 },
  { id: 'f8', left: '28%', size: 12, delay: 7.4, dur: 13.0, drift: 18, rot: 72 },
  { id: 'f9', left: '74%', size: 14, delay: 8.3, dur: 11.4, drift: -15, rot: -40 },
];

const GOLD_SPARKLES = [
  { id: 'g1', left: '11%', top: '14%', size: 5, delay: 0, dur: 4.2 },
  { id: 'g2', left: '85%', top: '12%', size: 4, delay: 0.7, dur: 5.0 },
  { id: 'g3', left: '22%', top: '34%', size: 6, delay: 1.4, dur: 4.7 },
  { id: 'g4', left: '78%', top: '36%', size: 4.5, delay: 0.4, dur: 5.4 },
  { id: 'g5', left: '10%', top: '58%', size: 5, delay: 2.0, dur: 4.5 },
  { id: 'g6', left: '88%', top: '56%', size: 5.5, delay: 1.1, dur: 5.2 },
  { id: 'g7', left: '46%', top: '9%', size: 4, delay: 1.8, dur: 4.8 },
  { id: 'g8', left: '64%', top: '76%', size: 4.5, delay: 0.5, dur: 5.1 },
  { id: 'g9', left: '30%', top: '84%', size: 5, delay: 2.5, dur: 4.6 },
  { id: 'g10', left: '90%', top: '78%', size: 3.5, delay: 1.3, dur: 5.5 },
  { id: 'g11', left: '16%', top: '90%', size: 4, delay: 2.9, dur: 4.9 },
  { id: 'g12', left: '54%', top: '44%', size: 3.5, delay: 1.6, dur: 5.3 },
];

/**
 * Dimensional Multi-Petal Watercolor Blossom (Peony / Rose / Magnolia)
 */
function LushBlossom({
  cx,
  cy,
  scale = 1,
  outerFill,
  midFill,
  innerFill,
  centerFill = '#e9c77b',
  strokeColor,
  lineOnly = false,
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* Outer 5 lush rounded petals */}
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={`o-${deg}`}
          d="M 0 0 C -11 -8, -14 -24, 0 -27 C 14 -24, 11 -8, 0 0 Z"
          transform={`rotate(${deg})`}
          fill={lineOnly ? 'none' : outerFill}
          stroke={strokeColor}
          strokeWidth={lineOnly ? '0.95' : '0.45'}
          strokeOpacity={lineOnly ? '0.62' : '0.32'}
          opacity={lineOnly ? '0.78' : '0.88'}
        />
      ))}
      {/* Mid 5 offset cupped petals */}
      {[36, 108, 180, 252, 324].map((deg) => (
        <path
          key={`m-${deg}`}
          d="M 0 0 C -8 -6, -10 -18, 0 -20 C 10 -18, 8 -6, 0 0 Z"
          transform={`rotate(${deg})`}
          fill={lineOnly ? 'none' : midFill}
          stroke={strokeColor}
          strokeWidth={lineOnly ? '0.8' : '0.4'}
          strokeOpacity={lineOnly ? '0.52' : '0.35'}
          opacity={lineOnly ? '0.72' : '0.92'}
        />
      ))}
      {/* Inner spiral petals */}
      {[15, 135, 255].map((deg) => (
        <path
          key={`i-${deg}`}
          d="M 0 0 C -5 -4, -6 -11, 0 -12 C 6 -11, 5 -4, 0 0 Z"
          transform={`rotate(${deg})`}
          fill={lineOnly ? 'none' : innerFill}
          stroke={strokeColor}
          strokeWidth={lineOnly ? '0.7' : '0.35'}
          strokeOpacity="0.4"
        />
      ))}
      {/* Golden floral center stamens */}
      <circle cx="0" cy="0" r="3.4" fill={centerFill} opacity={lineOnly ? '0.65' : '0.95'} />
      <circle cx="-2.4" cy="-2.2" r="1.1" fill="#fff8e1" opacity="0.85" />
      <circle cx="2.6" cy="-1.6" r="1.1" fill="#fff8e1" opacity="0.85" />
      <circle cx="0.4" cy="2.6" r="1.1" fill="#fff8e1" opacity="0.85" />
    </g>
  );
}

/**
 * Full-Corner Cascading Floral & Foliage Spray (Reusable across all 4 corners + sides)
 */
function CornerFloralCluster({
  flipX = false,
  flipY = false,
  leafPrimary,
  leafSecondary,
  stemColor,
  petalOuter,
  petalMid,
  petalInner,
  centerColor,
  lineOnly = false,
  delay = 0,
  compact = false,
}) {
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  const originX = flipX ? '360px' : '0px';
  const originY = flipY ? '640px' : '0px';
  const swayAngle = flipX ? [2.1, -2.3, 2.1] : [-2.3, 2.1, -2.3];

  return (
    <motion.g
      initial={{ rotate: 0 }}
      animate={{ rotate: swayAngle }}
      transition={{
        duration: 6.2,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{ transformOrigin: `${originX} ${originY}` }}
    >
      <g
        transform={`translate(${flipX ? 360 : 0}, ${flipY ? 640 : 0}) scale(${sx}, ${sy})`}
      >
        {/* Cascading vertical vine along side margin */}
        <path
          d="M -6 -4 Q 34 46 58 108 Q 74 156 54 224 Q 44 258 32 288"
          fill="none"
          stroke={stemColor}
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.65"
        />
        {/* Sweeping horizontal arch branch across top/bottom */}
        <path
          d="M 4 8 Q 62 24 118 46 Q 152 60 182 54"
          fill="none"
          stroke={stemColor}
          strokeWidth="1.25"
          strokeLinecap="round"
          opacity="0.6"
        />
        {/* Inner secondary foliage sprig */}
        <path
          d="M 18 20 Q 74 68 112 114"
          fill="none"
          stroke={stemColor}
          strokeWidth="1.05"
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* Lush leaves along horizontal arch */}
        <path
          d="M 52 22 C 62 4, 84 6, 86 24 C 72 30, 58 28, 52 22 Z"
          fill={lineOnly ? 'none' : leafSecondary}
          stroke={stemColor}
          strokeWidth={lineOnly ? '0.85' : '0.35'}
          opacity="0.78"
        />
        <path
          d="M 88 32 C 102 14, 122 18, 120 38 C 106 42, 94 40, 88 32 Z"
          fill={lineOnly ? 'none' : leafPrimary}
          stroke={stemColor}
          strokeWidth={lineOnly ? '0.85' : '0.35'}
          opacity="0.66"
        />
        <path
          d="M 126 44 C 142 28, 160 34, 154 50 C 142 54, 132 50, 126 44 Z"
          fill={lineOnly ? 'none' : leafSecondary}
          stroke={stemColor}
          strokeWidth={lineOnly ? '0.8' : '0.35'}
          opacity="0.72"
        />
        <ellipse
          cx="170"
          cy="52"
          rx="11"
          ry="5.5"
          transform="rotate(-10 170 52)"
          fill={lineOnly ? 'none' : leafPrimary}
          stroke={stemColor}
          strokeWidth={lineOnly ? '0.75' : '0.3'}
          opacity="0.58"
        />

        {/* Lush leaves cascading down side margin */}
        <path
          d="M 28 74 C 10 82, 8 102, 26 106 C 38 96, 38 82, 28 74 Z"
          fill={lineOnly ? 'none' : leafPrimary}
          stroke={stemColor}
          strokeWidth={lineOnly ? '0.85' : '0.35'}
          opacity="0.68"
        />
        <path
          d="M 54 112 C 74 102, 88 114, 78 132 C 64 134, 56 124, 54 112 Z"
          fill={lineOnly ? 'none' : leafSecondary}
          stroke={stemColor}
          strokeWidth={lineOnly ? '0.85' : '0.35'}
          opacity="0.76"
        />
        <path
          d="M 56 154 C 36 164, 36 184, 54 188 C 66 178, 66 164, 56 154 Z"
          fill={lineOnly ? 'none' : leafPrimary}
          stroke={stemColor}
          strokeWidth={lineOnly ? '0.85' : '0.35'}
          opacity="0.6"
        />
        {!compact && (
          <>
            <path
              d="M 48 202 C 66 198, 76 212, 66 226 C 54 226, 48 214, 48 202 Z"
              fill={lineOnly ? 'none' : leafSecondary}
              stroke={stemColor}
              strokeWidth={lineOnly ? '0.8' : '0.35'}
              opacity="0.68"
            />
            <path
              d="M 38 244 C 20 252, 20 268, 34 274 C 46 266, 46 254, 38 244 Z"
              fill={lineOnly ? 'none' : leafPrimary}
              stroke={stemColor}
              strokeWidth={lineOnly ? '0.8' : '0.35'}
              opacity="0.54"
            />
          </>
        )}

        {/* Decorative botanical berries & pearl buds */}
        <circle cx="96" cy="88" r="3" fill={centerColor} opacity="0.75" />
        <circle cx="106" cy="100" r="2.4" fill={petalMid} opacity="0.82" />
        <circle cx="114" cy="112" r="2" fill={centerColor} opacity="0.7" />
        <circle cx="44" cy="144" r="2.5" fill={centerColor} opacity="0.7" />

        {/* Main Hero Blossom + Companion Buds */}
        <LushBlossom
          cx={30}
          cy={34}
          scale={1.18}
          outerFill={petalOuter}
          midFill={petalMid}
          innerFill={petalInner}
          centerFill={centerColor}
          strokeColor={stemColor}
          lineOnly={lineOnly}
        />
        <LushBlossom
          cx={78}
          cy={64}
          scale={0.76}
          outerFill={petalMid}
          midFill={petalOuter}
          innerFill={petalInner}
          centerFill={centerColor}
          strokeColor={stemColor}
          lineOnly={lineOnly}
        />
        <LushBlossom
          cx={28}
          cy={124}
          scale={0.62}
          outerFill={petalOuter}
          midFill={petalInner}
          innerFill={petalMid}
          centerFill={centerColor}
          strokeColor={stemColor}
          lineOnly={lineOnly}
        />
        {!compact && (
          <LushBlossom
            cx={128}
            cy={34}
            scale={0.52}
            outerFill={petalOuter}
            midFill={petalMid}
            innerFill={petalInner}
            centerFill={centerColor}
            strokeColor={stemColor}
            lineOnly={lineOnly}
          />
        )}
      </g>
    </motion.g>
  );
}

/**
 * Mid-Side Hanging Botanical Sprigs so the ENTIRE vertical background blooms with life
 */
function MidSideVine({ side = 'left', leafPrimary, leafSecondary, stemColor, petalMid, centerColor, lineOnly = false }) {
  const isRight = side === 'right';
  return (
    <motion.g
      animate={{ rotate: isRight ? [2, -2, 2] : [-2, 2, -2] }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: isRight ? 1.4 : 0.3 }}
      style={{ transformOrigin: isRight ? '360px 320px' : '0px 320px' }}
    >
      <g transform={`translate(${isRight ? 360 : 0}, 320) scale(${isRight ? -1 : 1}, 1)`}>
        <path
          d="M -4 -30 Q 22 -8 34 18 Q 22 44 -4 62"
          fill="none"
          stroke={stemColor}
          strokeWidth="1.1"
          opacity="0.48"
        />
        <ellipse
          cx="18"
          cy="-8"
          rx="12"
          ry="5.5"
          transform="rotate(28 18 -8)"
          fill={lineOnly ? 'none' : leafSecondary}
          stroke={stemColor}
          strokeWidth={lineOnly ? '0.75' : '0.3'}
          opacity="0.64"
        />
        <ellipse
          cx="26"
          cy="18"
          rx="13"
          ry="6"
          transform="rotate(-14 26 18)"
          fill={lineOnly ? 'none' : leafPrimary}
          stroke={stemColor}
          strokeWidth={lineOnly ? '0.75' : '0.3'}
          opacity="0.55"
        />
        <ellipse
          cx="16"
          cy="44"
          rx="11"
          ry="5"
          transform="rotate(-32 16 44)"
          fill={lineOnly ? 'none' : leafSecondary}
          stroke={stemColor}
          strokeWidth={lineOnly ? '0.75' : '0.3'}
          opacity="0.6"
        />
        <LushBlossom
          cx={12}
          cy={18}
          scale={0.5}
          outerFill={petalMid}
          midFill="#ffffff"
          innerFill={petalMid}
          centerFill={centerColor}
          strokeColor={stemColor}
          lineOnly={lineOnly}
        />
      </g>
    </motion.g>
  );
}

/**
 * Full-Background Drifting Petals / Leaves (GPU transform-only 60fps)
 */
function DriftingBotanicals({ mode = 'petal', fill, stroke }) {
  return (
    <div className="orn-particles" aria-hidden="true">
      {FLOATING_ITEMS.map((item) => (
        <motion.svg
          key={item.id}
          viewBox="0 0 24 24"
          className="orn-petal"
          style={{
            left: item.left,
            width: item.size,
            height: item.size,
          }}
          initial={{ y: '-8%', x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ['-8%', '108%'],
            x: [0, item.drift, -item.drift * 0.6, item.drift * 0.45],
            rotate: [0, item.rot, item.rot * 1.9],
            opacity: [0, 0.72, 0.65, 0],
          }}
          transition={{
            duration: item.dur,
            delay: item.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {mode === 'leaf' ? (
            <path
              d="M4 20 C6 9, 13 4, 21 3 C20 12, 15 19, 4 20 Z M5 19 Q12 12 19 5"
              fill={fill}
              stroke={stroke}
              strokeWidth="0.7"
              strokeOpacity="0.45"
            />
          ) : mode === 'outline' ? (
            <path
              d="M12 2 C17 5, 20 11, 16 17 C13 21, 9 21, 7 17 C4 12, 7 5, 12 2 Z"
              fill="none"
              stroke={stroke}
              strokeWidth="1"
              strokeOpacity="0.5"
            />
          ) : (
            <path
              d="M12 2 C17 5, 20 11, 16 17 C13 21, 9 21, 7 17 C4 12, 7 5, 12 2 Z"
              fill={fill}
              stroke={stroke}
              strokeWidth="0.6"
              strokeOpacity="0.35"
            />
          )}
        </motion.svg>
      ))}
    </div>
  );
}

/**
 * Floating Luminous Gold Dust Particles
 */
function FloatingGoldDust({ color, softColor }) {
  return (
    <div className="orn-particles" aria-hidden="true">
      {GOLD_SPARKLES.map((p) => (
        <motion.span
          key={p.id}
          className="orn-gold-dot"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: `radial-gradient(circle, #fffbe6 0%, ${softColor} 55%, ${color} 100%)`,
          }}
          initial={{ opacity: 0, y: 10, scale: 0.6 }}
          animate={{
            opacity: [0, 0.9, 0.3, 0.95, 0],
            y: [10, -16, -34],
            scale: [0.6, 1.2, 0.7],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/**
 * WD001 — Elegant Beige: Lush Champagne Peonies, Dried Pampas & Classic Double-Line PathLength Frame
 */
function ElegantBeigeOrnament({ color, softColor, isOpen }) {
  const outerPath =
    'M 36 16 L 324 16 Q 324 36 344 36 L 344 604 Q 324 604 324 624 L 36 624 Q 36 604 16 604 L 16 36 Q 36 36 36 16 Z';
  const innerPath =
    'M 44 25 L 316 25 Q 316 44 335 44 L 335 596 Q 316 596 316 615 L 44 615 Q 44 596 25 596 L 25 44 Q 44 44 44 25 Z';

  return (
    <div className="orn-layer" aria-hidden="true">
      <div
        className="orn-ambient-wash"
        style={{
          background:
            'radial-gradient(circle at 12% 10%, rgba(216,186,142,0.28) 0%, transparent 45%), radial-gradient(circle at 88% 88%, rgba(201,168,120,0.26) 0%, transparent 48%)',
        }}
      />

      <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        {/* Classic Double-Line Curved Frame (pathLength self-draw) */}
        <motion.path
          d={outerPath}
          fill="none"
          stroke={color}
          strokeWidth="1.35"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.25 }}
          animate={{ pathLength: isOpen ? 1 : 0.78, opacity: 0.78 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d={innerPath}
          fill="none"
          stroke={softColor}
          strokeWidth="0.95"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: isOpen ? 1 : 0.7, opacity: 0.82 }}
          transition={{ duration: 1.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Full-Background Champagne Peony & Golden Foliage Clusters */}
        <CornerFloralCluster
          leafPrimary="#bfa47c"
          leafSecondary="#dfd0b4"
          stemColor="#8f6b3e"
          petalOuter="#f7ebd8"
          petalMid="#ebd4b2"
          petalInner="#d7b484"
          centerColor="#b78a47"
          delay={0}
        />
        <CornerFloralCluster
          flipX
          leafPrimary="#bfa47c"
          leafSecondary="#dfd0b4"
          stemColor="#8f6b3e"
          petalOuter="#f7ebd8"
          petalMid="#ebd4b2"
          petalInner="#d7b484"
          centerColor="#b78a47"
          delay={0.9}
        />
        <CornerFloralCluster
          flipY
          leafPrimary="#bfa47c"
          leafSecondary="#dfd0b4"
          stemColor="#8f6b3e"
          petalOuter="#f7ebd8"
          petalMid="#ebd4b2"
          petalInner="#d7b484"
          centerColor="#b78a47"
          delay={1.5}
        />
        <CornerFloralCluster
          flipX
          flipY
          leafPrimary="#bfa47c"
          leafSecondary="#dfd0b4"
          stemColor="#8f6b3e"
          petalOuter="#f7ebd8"
          petalMid="#ebd4b2"
          petalInner="#d7b484"
          centerColor="#b78a47"
          delay={2.2}
        />
        <MidSideVine
          side="left"
          leafPrimary="#bfa47c"
          leafSecondary="#e2d4ba"
          stemColor="#8f6b3e"
          petalMid="#ebd4b2"
          centerColor="#b78a47"
        />
        <MidSideVine
          side="right"
          leafPrimary="#bfa47c"
          leafSecondary="#e2d4ba"
          stemColor="#8f6b3e"
          petalMid="#ebd4b2"
          centerColor="#b78a47"
        />
      </svg>

      <DriftingBotanicals mode="petal" fill="#ecd8ba" stroke="#9f7b4b" />
    </div>
  );
}

/**
 * WD002 — Sage Green: Lush Cascading Olive, Eucalyptus & Ivory Garden Roses Across Whole Background
 */
function SageGreenOrnament({ color, softColor }) {
  return (
    <div className="orn-layer" aria-hidden="true">
      <div
        className="orn-ambient-wash"
        style={{
          background:
            'radial-gradient(circle at 14% 12%, rgba(143,174,140,0.28) 0%, transparent 46%), radial-gradient(circle at 86% 86%, rgba(124,158,122,0.26) 0%, transparent 48%)',
        }}
      />

      <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <rect
          x="16"
          y="16"
          width="328"
          height="608"
          rx="16"
          fill="none"
          stroke={softColor}
          strokeWidth="1"
          opacity="0.65"
        />

        <CornerFloralCluster
          leafPrimary="#6f8c70"
          leafSecondary="#b6cab2"
          stemColor="#48634a"
          petalOuter="#ffffff"
          petalMid="#edf3ea"
          petalInner="#d6e2d2"
          centerColor="#c8a85e"
          delay={0}
        />
        <CornerFloralCluster
          flipX
          leafPrimary="#6f8c70"
          leafSecondary="#b6cab2"
          stemColor="#48634a"
          petalOuter="#ffffff"
          petalMid="#edf3ea"
          petalInner="#d6e2d2"
          centerColor="#c8a85e"
          delay={0.8}
        />
        <CornerFloralCluster
          flipY
          leafPrimary="#6f8c70"
          leafSecondary="#b6cab2"
          stemColor="#48634a"
          petalOuter="#ffffff"
          petalMid="#edf3ea"
          petalInner="#d6e2d2"
          centerColor="#c8a85e"
          delay={1.5}
        />
        <CornerFloralCluster
          flipX
          flipY
          leafPrimary="#6f8c70"
          leafSecondary="#b6cab2"
          stemColor="#48634a"
          petalOuter="#ffffff"
          petalMid="#edf3ea"
          petalInner="#d6e2d2"
          centerColor="#c8a85e"
          delay={2.3}
        />
        <MidSideVine
          side="left"
          leafPrimary="#6f8c70"
          leafSecondary="#b8ccb4"
          stemColor="#48634a"
          petalMid="#f1f6ee"
          centerColor="#c8a85e"
        />
        <MidSideVine
          side="right"
          leafPrimary="#6f8c70"
          leafSecondary="#b8ccb4"
          stemColor="#48634a"
          petalMid="#f1f6ee"
          centerColor="#c8a85e"
        />
      </svg>

      <DriftingBotanicals mode="leaf" fill="#aec4aa" stroke={color} />
    </div>
  );
}

/**
 * WD003 — Royal Gold: Ornate Royal Arch, Shimmering Gold Sweep, Golden Magnolias & Stardust
 */
function RoyalGoldOrnament({ color, softColor, isOpen, isDarkSurface = false }) {
  const uid = useId().replace(/:/g, '');
  const maskId = `royal-arch-mask-${uid}`;
  const gradId = `royal-shimmer-grad-${uid}`;

  const outerArch =
    'M 20 622 L 20 148 C 20 74, 118 42, 180 18 C 242 42, 340 74, 340 148 L 340 622 Z';
  const innerArch =
    'M 30 612 L 30 154 C 30 88, 122 56, 180 32 C 238 56, 330 88, 330 154 L 330 612 Z';

  return (
    <div className="orn-layer" aria-hidden="true">
      <div
        className="orn-ambient-wash"
        style={{
          background: isDarkSurface
            ? 'radial-gradient(circle at 50% 18%, rgba(230,200,115,0.2) 0%, transparent 55%)'
            : 'radial-gradient(circle at 50% 12%, rgba(230,200,115,0.3) 0%, transparent 50%), radial-gradient(circle at 85% 90%, rgba(196,154,60,0.22) 0%, transparent 45%)',
        }}
      />

      <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="35%">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="40%" stopColor={softColor} stopOpacity="0.95" />
            <stop offset="50%" stopColor="#fffbe0" stopOpacity="1" />
            <stop offset="60%" stopColor={softColor} stopOpacity="0.95" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
          <mask id={maskId}>
            <path d={outerArch} fill="none" stroke="#ffffff" strokeWidth="4" />
            <path d={innerArch} fill="none" stroke="#ffffff" strokeWidth="2.5" />
            <path d="M 180 8 L 188 18 L 180 28 L 172 18 Z" fill="#ffffff" />
          </mask>
        </defs>

        {/* Lush Golden Magnolias & Laurel Leaves Flanking the Royal Arch */}
        <CornerFloralCluster
          leafPrimary={isDarkSurface ? '#9d7c34' : '#c9a653'}
          leafSecondary={isDarkSurface ? '#c9aa5c' : '#ebd59b'}
          stemColor={color}
          petalOuter={isDarkSurface ? '#3e3322' : '#fff8e7'}
          petalMid={isDarkSurface ? '#6b552c' : '#f4e0ad'}
          petalInner={softColor}
          centerColor="#e6b94c"
          delay={0}
          compact
        />
        <CornerFloralCluster
          flipX
          leafPrimary={isDarkSurface ? '#9d7c34' : '#c9a653'}
          leafSecondary={isDarkSurface ? '#c9aa5c' : '#ebd59b'}
          stemColor={color}
          petalOuter={isDarkSurface ? '#3e3322' : '#fff8e7'}
          petalMid={isDarkSurface ? '#6b552c' : '#f4e0ad'}
          petalInner={softColor}
          centerColor="#e6b94c"
          delay={0.8}
          compact
        />
        <CornerFloralCluster
          flipY
          leafPrimary={isDarkSurface ? '#9d7c34' : '#c9a653'}
          leafSecondary={isDarkSurface ? '#c9aa5c' : '#ebd59b'}
          stemColor={color}
          petalOuter={isDarkSurface ? '#3e3322' : '#fff8e7'}
          petalMid={isDarkSurface ? '#6b552c' : '#f4e0ad'}
          petalInner={softColor}
          centerColor="#e6b94c"
          delay={1.4}
        />
        <CornerFloralCluster
          flipX
          flipY
          leafPrimary={isDarkSurface ? '#9d7c34' : '#c9a653'}
          leafSecondary={isDarkSurface ? '#c9aa5c' : '#ebd59b'}
          stemColor={color}
          petalOuter={isDarkSurface ? '#3e3322' : '#fff8e7'}
          petalMid={isDarkSurface ? '#6b552c' : '#f4e0ad'}
          petalInner={softColor}
          centerColor="#e6b94c"
          delay={2.1}
        />

        {/* Royal Palace Arch Lines */}
        <motion.path
          d={outerArch}
          fill="none"
          stroke={color}
          strokeWidth="1.7"
          initial={{ pathLength: 0, opacity: 0.25 }}
          animate={{ pathLength: isOpen ? 1 : 0.88, opacity: 0.88 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d={innerArch}
          fill="none"
          stroke={softColor}
          strokeWidth="1.05"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: isOpen ? 1 : 0.84, opacity: 0.85 }}
          transition={{ duration: 1.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Crown Finial */}
        <path d="M 180 9 L 187 18 L 180 27 L 173 18 Z" fill={color} opacity="0.92" />
        <circle cx="163" cy="24" r="2.2" fill={softColor} />
        <circle cx="197" cy="24" r="2.2" fill={softColor} />

        {/* Continuous Shimmering Gold Sweep Masked to Arch */}
        <g mask={`url(#${maskId})`}>
          <motion.rect
            x="-180"
            y="0"
            width="180"
            height="640"
            fill={`url(#${gradId})`}
            initial={{ x: -160 }}
            animate={{ x: 540 }}
            transition={{
              duration: 3.3,
              repeat: Infinity,
              repeatDelay: 1.4,
              ease: 'easeInOut',
            }}
          />
        </g>
      </svg>

      <FloatingGoldDust color={color} softColor={softColor} />
    </div>
  );
}

/**
 * WD004 — Romantic Pink: Full-Background Lush Rose Bouquets & Falling Rose Petals
 */
function RomanticPinkOrnament({ color, softColor }) {
  return (
    <div className="orn-layer" aria-hidden="true">
      <div
        className="orn-ambient-wash"
        style={{
          background:
            'radial-gradient(circle at 12% 10%, rgba(236,166,186,0.34) 0%, transparent 48%), radial-gradient(circle at 88% 88%, rgba(224,142,168,0.3) 0%, transparent 48%)',
        }}
      />

      <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <rect
          x="16"
          y="16"
          width="328"
          height="608"
          rx="20"
          fill="none"
          stroke={softColor}
          strokeWidth="1.1"
          opacity="0.75"
        />

        {/* Abundant Blush & Dusty-Rose Garden Clusters All Around Background */}
        <CornerFloralCluster
          leafPrimary="#7a9a80"
          leafSecondary="#b8ceb9"
          stemColor="#7c4a58"
          petalOuter="#fbd7e1"
          petalMid="#f0a8bc"
          petalInner="#d57390"
          centerColor="#f2cb84"
          delay={0}
        />
        <CornerFloralCluster
          flipX
          leafPrimary="#7a9a80"
          leafSecondary="#b8ceb9"
          stemColor="#7c4a58"
          petalOuter="#fbd7e1"
          petalMid="#f0a8bc"
          petalInner="#d57390"
          centerColor="#f2cb84"
          delay={0.9}
        />
        <CornerFloralCluster
          flipY
          leafPrimary="#7a9a80"
          leafSecondary="#b8ceb9"
          stemColor="#7c4a58"
          petalOuter="#fbd7e1"
          petalMid="#f0a8bc"
          petalInner="#d57390"
          centerColor="#f2cb84"
          delay={1.6}
        />
        <CornerFloralCluster
          flipX
          flipY
          leafPrimary="#7a9a80"
          leafSecondary="#b8ceb9"
          stemColor="#7c4a58"
          petalOuter="#fbd7e1"
          petalMid="#f0a8bc"
          petalInner="#d57390"
          centerColor="#f2cb84"
          delay={2.3}
        />
        <MidSideVine
          side="left"
          leafPrimary="#7a9a80"
          leafSecondary="#c0d5c1"
          stemColor="#7c4a58"
          petalMid="#f5b8c9"
          centerColor="#f2cb84"
        />
        <MidSideVine
          side="right"
          leafPrimary="#7a9a80"
          leafSecondary="#c0d5c1"
          stemColor="#7c4a58"
          petalMid="#f5b8c9"
          centerColor="#f2cb84"
        />
      </svg>

      <DriftingBotanicals mode="petal" fill="#f3b2c4" stroke={color} />
    </div>
  );
}

/**
 * WD005 — Minimalist: Refined Botanical Line-Art Florals + Center-Out scaleX Editorial Rules
 */
function MinimalistOrnament({ color, softColor, isOpen }) {
  return (
    <div className="orn-layer" aria-hidden="true">
      <div
        className="orn-ambient-wash"
        style={{
          background:
            'radial-gradient(circle at 12% 14%, rgba(124,10,33,0.08) 0%, transparent 42%), radial-gradient(circle at 88% 86%, rgba(124,10,33,0.08) 0%, transparent 44%)',
        }}
      />

      {/* Top & bottom center-expanding architectural rules */}
      <motion.div
        className="orn-min-rule orn-min-rule-top"
        style={{ background: color }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: isOpen ? 1 : 0.72, opacity: 0.75 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="orn-min-rule orn-min-rule-bottom"
        style={{ background: color }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: isOpen ? 1 : 0.72, opacity: 0.75 }}
        transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Fine-line botanical ink florals draping across corners & sides */}
      <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <CornerFloralCluster
          leafPrimary={softColor}
          leafSecondary={softColor}
          stemColor={color}
          petalOuter="none"
          petalMid="none"
          petalInner="none"
          centerColor={color}
          lineOnly
          delay={0}
        />
        <CornerFloralCluster
          flipX
          flipY
          leafPrimary={softColor}
          leafSecondary={softColor}
          stemColor={color}
          petalOuter="none"
          petalMid="none"
          petalInner="none"
          centerColor={color}
          lineOnly
          delay={1.2}
        />
        <MidSideVine
          side="right"
          leafPrimary={softColor}
          leafSecondary={softColor}
          stemColor={color}
          petalMid="none"
          centerColor={color}
          lineOnly
        />
        <MidSideVine
          side="left"
          leafPrimary={softColor}
          leafSecondary={softColor}
          stemColor={color}
          petalMid="none"
          centerColor={color}
          lineOnly
        />
      </svg>

      <DriftingBotanicals mode="outline" fill="none" stroke={color} />
    </div>
  );
}

/**
 * WD006 — Modern Islamic: Vector Bismillah Calligraphy Fade-In
 */
export function BismillahCalligraphy({ color = '#1f5446', accent = '#c29b4d' }) {
  return (
    <motion.div
      className="orn-bismillah-wrap"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg
        viewBox="0 0 320 68"
        className="orn-bismillah-svg"
        role="img"
        aria-label="Bismillahirrahmanirrahim"
      >
        <motion.path
          d="M 42 54 Q 160 66 278 54"
          fill="none"
          stroke={accent}
          strokeWidth="1.1"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.8 }}
          transition={{ duration: 1.2, delay: 0.35, ease: 'easeOut' }}
        />
        <text
          x="160"
          y="39"
          textAnchor="middle"
          fill={color}
          fontFamily="'Amiri', 'Scheherazade New', 'Times New Roman', serif"
          fontSize="26"
          letterSpacing="0.5"
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </text>
        <path
          d="M 160 54 L 162.5 57.5 L 166 60 L 162.5 62.5 L 160 66 L 157.5 62.5 L 154 60 L 157.5 57.5 Z"
          fill={accent}
          opacity="0.9"
        />
      </svg>
    </motion.div>
  );
}

/**
 * WD006 — Modern Islamic: Rotating 8-Pointed Star Mandala + Lush Emerald-Gold Florals & Golden Dust
 */
function ModernIslamicOrnament({ color, softColor, isDarkSurface = false }) {
  return (
    <div className="orn-layer" aria-hidden="true">
      <div
        className="orn-ambient-wash"
        style={{
          background: isDarkSurface
            ? 'radial-gradient(circle at 50% 20%, rgba(194,155,77,0.2) 0%, transparent 55%)'
            : 'radial-gradient(circle at 14% 12%, rgba(31,84,70,0.16) 0%, transparent 46%), radial-gradient(circle at 86% 86%, rgba(194,155,77,0.22) 0%, transparent 48%)',
        }}
      />

      {/* Slow-Rotating 8-Pointed Islamic Star Mandala Watermark */}
      <div className="orn-islamic-center">
        <motion.svg
          viewBox="0 0 260 260"
          className="orn-islamic-star"
          animate={{ rotate: 360 }}
          transition={{ duration: 96, repeat: Infinity, ease: 'linear' }}
        >
          <rect x="46" y="46" width="168" height="168" fill="none" stroke={color} strokeWidth="1.2" />
          <rect
            x="46"
            y="46"
            width="168"
            height="168"
            fill="none"
            stroke={color}
            strokeWidth="1.2"
            transform="rotate(45 130 130)"
          />
          <rect x="70" y="70" width="120" height="120" fill="none" stroke={softColor} strokeWidth="1.15" />
          <rect
            x="70"
            y="70"
            width="120"
            height="120"
            fill="none"
            stroke={softColor}
            strokeWidth="1.15"
            transform="rotate(45 130 130)"
          />
          <circle cx="130" cy="130" r="118" fill="none" stroke={softColor} strokeWidth="0.85" strokeDasharray="3 4" />
          <circle cx="130" cy="130" r="52" fill="none" stroke={color} strokeWidth="0.95" />
          <polygon
            points="130,82 142,118 178,130 142,142 130,178 118,142 82,130 118,118"
            fill="none"
            stroke={color}
            strokeWidth="1.05"
          />
        </motion.svg>
      </div>

      {/* Emerald & Gold Jasmine Botanical Vines + Geometric Frame */}
      <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <rect
          x="14"
          y="14"
          width="332"
          height="612"
          fill="none"
          stroke={softColor}
          strokeWidth="1.1"
          opacity="0.6"
        />
        <rect
          x="21"
          y="21"
          width="318"
          height="598"
          fill="none"
          stroke={color}
          strokeWidth="0.75"
          strokeDasharray="4 4"
          opacity="0.38"
        />

        <CornerFloralCluster
          leafPrimary={isDarkSurface ? '#2c6e5b' : '#2d6a58'}
          leafSecondary={isDarkSurface ? '#4f9681' : '#8db8a8'}
          stemColor={softColor}
          petalOuter={isDarkSurface ? '#21473c' : '#fffdf6'}
          petalMid={isDarkSurface ? '#336757' : '#f3e5c2'}
          petalInner={softColor}
          centerColor="#d7b058"
          delay={0}
        />
        <CornerFloralCluster
          flipX
          leafPrimary={isDarkSurface ? '#2c6e5b' : '#2d6a58'}
          leafSecondary={isDarkSurface ? '#4f9681' : '#8db8a8'}
          stemColor={softColor}
          petalOuter={isDarkSurface ? '#21473c' : '#fffdf6'}
          petalMid={isDarkSurface ? '#336757' : '#f3e5c2'}
          petalInner={softColor}
          centerColor="#d7b058"
          delay={0.9}
        />
        <CornerFloralCluster
          flipY
          leafPrimary={isDarkSurface ? '#2c6e5b' : '#2d6a58'}
          leafSecondary={isDarkSurface ? '#4f9681' : '#8db8a8'}
          stemColor={softColor}
          petalOuter={isDarkSurface ? '#21473c' : '#fffdf6'}
          petalMid={isDarkSurface ? '#336757' : '#f3e5c2'}
          petalInner={softColor}
          centerColor="#d7b058"
          delay={1.6}
        />
        <CornerFloralCluster
          flipX
          flipY
          leafPrimary={isDarkSurface ? '#2c6e5b' : '#2d6a58'}
          leafSecondary={isDarkSurface ? '#4f9681' : '#8db8a8'}
          stemColor={softColor}
          petalOuter={isDarkSurface ? '#21473c' : '#fffdf6'}
          petalMid={isDarkSurface ? '#336757' : '#f3e5c2'}
          petalInner={softColor}
          centerColor="#d7b058"
          delay={2.3}
        />
        <MidSideVine
          side="left"
          leafPrimary={isDarkSurface ? '#2c6e5b' : '#2d6a58'}
          leafSecondary={isDarkSurface ? '#4f9681' : '#9ac2b3'}
          stemColor={softColor}
          petalMid="#f3e5c2"
          centerColor="#d7b058"
        />
        <MidSideVine
          side="right"
          leafPrimary={isDarkSurface ? '#2c6e5b' : '#2d6a58'}
          leafSecondary={isDarkSurface ? '#4f9681' : '#9ac2b3'}
          stemColor={softColor}
          petalMid="#f3e5c2"
          centerColor="#d7b058"
        />
      </svg>

      <FloatingGoldDust color={softColor} softColor="#f2dc9b" />
    </div>
  );
}

/**
 * Reusable Animated Section Divider that adapts to each template
 */
export function CardDivider({ templateId = 'WD001', palette, viewport, immediate = false }) {
  const accent = palette?.accent || '#9f7b4b';
  const accentLight = palette?.accentLight || '#d8c2a0';

  if (templateId === 'WD005') {
    return (
      <div className="orn-divider-wrap" aria-hidden="true">
        <motion.div
          className="orn-divider-line-full"
          style={{ background: accent }}
          initial={immediate ? false : { scaleX: 0, opacity: 0 }}
          animate={immediate ? { scaleX: 1, opacity: 0.7 } : undefined}
          whileInView={immediate ? undefined : { scaleX: 1, opacity: 0.7 }}
          viewport={immediate ? undefined : viewport || { once: true, amount: 0.5 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    );
  }

  return (
    <motion.div
      className="orn-divider-wrap"
      initial={immediate ? false : { opacity: 0, scaleX: 0.7 }}
      animate={immediate ? { opacity: 1, scaleX: 1 } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, scaleX: 1 }}
      viewport={immediate ? undefined : viewport || { once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <span className="orn-divider-bar" style={{ background: accentLight }} />
      <svg width="34" height="16" viewBox="0 0 34 16">
        {templateId === 'WD006' ? (
          <g transform="translate(17, 8)">
            <rect x="-4.5" y="-4.5" width="9" height="9" fill="none" stroke={accent} strokeWidth="1" />
            <rect
              x="-4.5"
              y="-4.5"
              width="9"
              height="9"
              fill="none"
              stroke={accentLight}
              strokeWidth="1"
              transform="rotate(45)"
            />
          </g>
        ) : templateId === 'WD002' ? (
          <g stroke={accent} fill={accentLight} strokeWidth="0.9">
            <path d="M 3 8 Q 17 2 31 8" fill="none" />
            <ellipse cx="12" cy="7" rx="3.8" ry="2" transform="rotate(-22 12 7)" />
            <ellipse cx="22" cy="7" rx="3.8" ry="2" transform="rotate(22 22 7)" />
            <circle cx="17" cy="6" r="1.8" fill={accent} />
          </g>
        ) : templateId === 'WD004' ? (
          <g fill={accentLight} stroke={accent} strokeWidth="0.7">
            <circle cx="17" cy="8" r="3.4" />
            <circle cx="11" cy="8" r="2.1" opacity="0.75" />
            <circle cx="23" cy="8" r="2.1" opacity="0.75" />
          </g>
        ) : (
          <g>
            <path
              d="M 17 2 L 22 8 L 17 14 L 12 8 Z"
              fill={templateId === 'WD003' ? accent : 'none'}
              stroke={accent}
              strokeWidth="1.1"
            />
            <circle cx="7" cy="8" r="1.5" fill={accentLight} />
            <circle cx="27" cy="8" r="1.5" fill={accentLight} />
          </g>
        )}
      </svg>
      <span className="orn-divider-bar" style={{ background: accentLight }} />
    </motion.div>
  );
}

/**
 * Main Export: CardOrnament
 * Lush full-background SVG florals, foliage & Framer Motion animations per template (WD001 - WD006)
 */
export default function CardOrnament({
  templateId = 'WD001',
  palette,
  designConfig,
  animationConfig,
  isOpen = true,
  isDarkSurface = false,
}) {
  const color = isDarkSurface
    ? palette?.accentLight || '#e6c873'
    : palette?.accent || '#9f7b4b';
  const softColor = isDarkSurface
    ? 'rgba(245, 231, 196, 0.72)'
    : palette?.accentLight || '#d8c2a0';

  if (BOUTIQUE_IDS.has(templateId)) {
    return (
      <BoutiqueOrnaments
        templateId={templateId}
        palette={palette}
        isOpen={isOpen}
        isDarkSurface={isDarkSurface}
      />
    );
  }

  const ExtraOrnament = EXTRA_ORNAMENTS[templateId];
  if (ExtraOrnament) {
    return (
      <ExtraOrnament
        color={color}
        softColor={softColor}
        isOpen={isOpen}
        isDarkSurface={isDarkSurface}
      />
    );
  }

  if (
    TACTILE_81_100_IDS.has(templateId) ||
    designConfig?.layout === 'tactile-editorial' ||
    (designConfig?.motif && TACTILE_81_100_MOTIFS.has(designConfig.motif))
  ) {
    return (
      <TactileStationeryBackdrop
        palette={palette}
        designConfig={designConfig}
      />
    );
  }

  if (designConfig?.motif && BOUTIQUE_61_80_MOTIFS.has(designConfig.motif)) {
    return (
      <BoutiqueStationery61To80
        motif={designConfig.motif}
        color={color}
        softColor={softColor}
        isOpen={isOpen}
        isDarkSurface={isDarkSurface}
      />
    );
  }

  if (designConfig && Object.keys(designConfig).length > 0) {
    return (
      <DynamicTemplateOrnament
        designConfig={designConfig}
        animationConfig={animationConfig}
        color={color}
        softColor={softColor}
        isOpen={isOpen}
      />
    );
  }

  switch (templateId) {
    case 'WD001':
      return <ElegantBeigeOrnament color={color} softColor={softColor} isOpen={isOpen} />;
    case 'WD002':
      return <SageGreenOrnament color={color} softColor={softColor} />;
    case 'WD003':
      return (
        <RoyalGoldOrnament
          color={color}
          softColor={softColor}
          isOpen={isOpen}
          isDarkSurface={isDarkSurface}
        />
      );
    case 'WD004':
      return <RomanticPinkOrnament color={color} softColor={softColor} />;
    case 'WD005':
      return <MinimalistOrnament color={color} softColor={softColor} isOpen={isOpen} />;
    case 'WD006':
      return (
        <ModernIslamicOrnament
          color={color}
          softColor={softColor}
          isDarkSurface={isDarkSurface}
        />
      );
    default:
      return <ElegantBeigeOrnament color={color} softColor={softColor} isOpen={isOpen} />;
  }
}
