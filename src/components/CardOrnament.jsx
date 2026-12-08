import React, { useId } from 'react';
import { motion } from 'framer-motion';

const GOLD_PARTICLES = [
  { id: 'g1', left: '14%', top: '18%', size: 4, delay: 0, dur: 4.4 },
  { id: 'g2', left: '82%', top: '15%', size: 3, delay: 0.8, dur: 5.1 },
  { id: 'g3', left: '24%', top: '42%', size: 5, delay: 1.5, dur: 4.8 },
  { id: 'g4', left: '76%', top: '38%', size: 3.5, delay: 0.4, dur: 5.5 },
  { id: 'g5', left: '12%', top: '68%', size: 4, delay: 2.1, dur: 4.6 },
  { id: 'g6', left: '86%', top: '64%', size: 4.5, delay: 1.1, dur: 5.3 },
  { id: 'g7', left: '48%', top: '10%', size: 3, delay: 1.9, dur: 4.9 },
  { id: 'g8', left: '62%', top: '78%', size: 3.5, delay: 0.6, dur: 5.2 },
  { id: 'g9', left: '34%', top: '84%', size: 4, delay: 2.6, dur: 4.7 },
  { id: 'g10', left: '90%', top: '30%', size: 2.8, delay: 1.4, dur: 5.6 },
];

const ROSE_PETALS = [
  { id: 'p1', left: '8%', size: 15, delay: 0, dur: 9.5, drift: 22, rot: 40 },
  { id: 'p2', left: '22%', size: 12, delay: 2.1, dur: 11, drift: -18, rot: -55 },
  { id: 'p3', left: '38%', size: 16, delay: 4.2, dur: 10.2, drift: 26, rot: 65 },
  { id: 'p4', left: '56%', size: 13, delay: 1.2, dur: 11.8, drift: -24, rot: -45 },
  { id: 'p5', left: '72%', size: 15, delay: 3.4, dur: 9.8, drift: 18, rot: 50 },
  { id: 'p6', left: '86%', size: 12, delay: 5.1, dur: 10.8, drift: -20, rot: -60 },
  { id: 'p7', left: '15%', size: 11, delay: 6.4, dur: 12.2, drift: 15, rot: 35 },
  { id: 'p8', left: '64%', size: 14, delay: 7.2, dur: 10.5, drift: -16, rot: 70 },
];

/**
 * WD001 — Elegant Beige: Classic Double-Line Frame with Curved Corners (pathLength reveal)
 */
function ElegantBeigeOrnament({ color, softColor, isOpen }) {
  const outerPath =
    'M 36 16 L 324 16 Q 324 36 344 36 L 344 504 Q 324 504 324 524 L 36 524 Q 36 504 16 504 L 16 36 Q 36 36 36 16 Z';
  const innerPath =
    'M 44 25 L 316 25 Q 316 44 335 44 L 335 496 Q 316 496 316 515 L 44 515 Q 44 496 25 496 L 25 44 Q 44 44 44 25 Z';

  return (
    <motion.svg
      className="orn-svg-frame"
      viewBox="0 0 360 540"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d={outerPath}
        fill="none"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.25 }}
        animate={{ pathLength: isOpen ? 1 : 0.75, opacity: 0.85 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d={innerPath}
        fill="none"
        stroke={softColor}
        strokeWidth="0.95"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.2 }}
        animate={{ pathLength: isOpen ? 1 : 0.65, opacity: 0.9 }}
        transition={{ duration: 1.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Curved filigree corner flourishes */}
      {[
        { d: 'M 22 46 Q 32 32 46 22', delay: 0.45 },
        { d: 'M 338 46 Q 328 32 314 22', delay: 0.55 },
        { d: 'M 22 494 Q 32 508 46 518', delay: 0.65 },
        { d: 'M 338 494 Q 328 508 314 518', delay: 0.75 },
      ].map((arc, idx) => (
        <motion.path
          key={idx}
          d={arc.d}
          fill="none"
          stroke={color}
          strokeWidth="1.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: isOpen ? 1 : 0.8, opacity: 0.75 }}
          transition={{ duration: 0.8, delay: arc.delay, ease: 'easeOut' }}
        />
      ))}

      {/* Top & bottom classic diamonds */}
      <motion.path
        d="M 180 11 L 185 16 L 180 21 L 175 16 Z M 180 519 L 185 524 L 180 529 L 175 524 Z"
        fill={color}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.85 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        style={{ transformOrigin: '180px 16px' }}
      />
    </motion.svg>
  );
}

/**
 * WD002 — Sage Green: Olive & Eucalyptus Vector Leaves at Top & Bottom with Gentle Sway Loop
 */
function OliveBranch({ flipX = false, flipY = false, color, softColor, delay = 0 }) {
  const scaleX = flipX ? -1 : 1;
  const scaleY = flipY ? -1 : 1;
  return (
    <motion.g
      initial={{ rotate: 0 }}
      animate={{ rotate: flipX ? [1.8, -2.2, 1.8] : [-2.2, 1.8, -2.2] }}
      transition={{
        duration: 5.6,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{
        transformOrigin: flipX ? (flipY ? '342px 522px' : '342px 18px') : flipY ? '18px 522px' : '18px 18px',
      }}
    >
      <g
        transform={`translate(${flipX ? 360 : 0}, ${flipY ? 540 : 0}) scale(${scaleX}, ${scaleY})`}
      >
        {/* Main arching olive stem */}
        <path
          d="M 10 12 Q 48 42 78 96 Q 94 126 106 164"
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.72"
        />
        {/* Secondary eucalyptus twig */}
        <path
          d="M 28 24 Q 78 24 128 38"
          fill="none"
          stroke={color}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.62"
        />
        {/* Olive leaves along primary stem */}
        <path d="M 30 34 C 14 40, 12 58, 28 60 C 38 52, 38 40, 30 34 Z" fill={softColor} opacity="0.68" />
        <path d="M 46 50 C 60 40, 74 48, 68 62 C 56 64, 48 58, 46 50 Z" fill={color} opacity="0.52" />
        <path d="M 58 72 C 40 78, 38 96, 54 98 C 66 90, 66 78, 58 72 Z" fill={color} opacity="0.45" />
        <path d="M 74 92 C 92 84, 104 94, 96 108 C 84 110, 76 102, 74 92 Z" fill={softColor} opacity="0.75" />
        <path d="M 86 122 C 68 128, 68 144, 82 146 C 94 138, 94 128, 86 122 Z" fill={softColor} opacity="0.6" />
        <path d="M 100 148 C 110 156, 114 172, 104 178 C 94 170, 94 156, 100 148 Z" fill={color} opacity="0.5" />

        {/* Rounded eucalyptus leaves along top twig */}
        <ellipse cx="64" cy="20" rx="11" ry="7" transform="rotate(-14 64 20)" fill={softColor} opacity="0.72" />
        <ellipse cx="92" cy="24" rx="10" ry="6.5" transform="rotate(10 92 24)" fill={color} opacity="0.44" />
        <ellipse cx="116" cy="34" rx="9" ry="5.5" transform="rotate(24 116 34)" fill={softColor} opacity="0.64" />
        <ellipse cx="136" cy="40" rx="7" ry="4.5" transform="rotate(14 136 40)" fill={color} opacity="0.48" />

        {/* Tiny olive berries */}
        <circle cx="52" cy="64" r="2.6" fill={color} opacity="0.58" />
        <circle cx="80" cy="112" r="2.3" fill={color} opacity="0.52" />
        <circle cx="76" cy="30" r="2.2" fill={color} opacity="0.55" />
      </g>
    </motion.g>
  );
}

function SageGreenOrnament({ color, softColor }) {
  return (
    <motion.svg
      className="orn-svg-frame"
      viewBox="0 0 360 540"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* Subtle botanical inner frame */}
      <rect
        x="16"
        y="16"
        width="328"
        height="508"
        rx="12"
        fill="none"
        stroke={softColor}
        strokeWidth="0.9"
        opacity="0.55"
      />
      <OliveBranch color={color} softColor={softColor} delay={0} />
      <OliveBranch flipX color={color} softColor={softColor} delay={0.9} />
      <OliveBranch flipY color={color} softColor={softColor} delay={1.6} />
      <OliveBranch flipX flipY color={color} softColor={softColor} delay={2.3} />
    </motion.svg>
  );
}

/**
 * WD003 — Royal Gold: Royal Arch with Shimmer Gradient Sweep & Floating Gold Dust Particles
 */
function RoyalGoldOrnament({ color, softColor, isOpen }) {
  const uid = useId().replace(/:/g, '');
  const maskId = `royal-arch-mask-${uid}`;
  const gradId = `royal-shimmer-grad-${uid}`;

  const outerArch =
    'M 22 522 L 22 142 C 22 72, 118 42, 180 18 C 242 42, 338 72, 338 142 L 338 522 Z';
  const innerArch =
    'M 32 512 L 32 148 C 32 86, 122 56, 180 32 C 238 56, 328 86, 328 148 L 328 512 Z';

  return (
    <div className="orn-layer" aria-hidden="true">
      <svg className="orn-svg-frame" viewBox="0 0 360 540" preserveAspectRatio="none">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="35%">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="42%" stopColor={softColor} stopOpacity="0.95" />
            <stop offset="50%" stopColor="#fff8dc" stopOpacity="1" />
            <stop offset="58%" stopColor={softColor} stopOpacity="0.95" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
          <mask id={maskId}>
            <path d={outerArch} fill="none" stroke="#ffffff" strokeWidth="3.5" />
            <path d={innerArch} fill="none" stroke="#ffffff" strokeWidth="2.4" />
            <path
              d="M 180 8 L 187 18 L 180 28 L 173 18 Z"
              fill="#ffffff"
            />
          </mask>
        </defs>

        {/* Base Royal Arch Lines */}
        <motion.path
          d={outerArch}
          fill="none"
          stroke={color}
          strokeWidth="1.6"
          initial={{ pathLength: 0, opacity: 0.25 }}
          animate={{ pathLength: isOpen ? 1 : 0.85, opacity: 0.85 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d={innerArch}
          fill="none"
          stroke={softColor}
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: isOpen ? 1 : 0.8, opacity: 0.8 }}
          transition={{ duration: 1.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Crown diamond finial */}
        <path d="M 180 10 L 186 18 L 180 26 L 174 18 Z" fill={color} opacity="0.85" />
        <circle cx="164" cy="24" r="2" fill={softColor} />
        <circle cx="196" cy="24" r="2" fill={softColor} />

        {/* Animated Shimmer Sweep Masked Exactly to the Arch */}
        <g mask={`url(#${maskId})`}>
          <motion.rect
            x="-180"
            y="0"
            width="180"
            height="540"
            fill={`url(#${gradId})`}
            initial={{ x: -160 }}
            animate={{ x: 540 }}
            transition={{
              duration: 3.4,
              repeat: Infinity,
              repeatDelay: 1.6,
              ease: 'easeInOut',
            }}
          />
        </g>
      </svg>

      {/* Lightweight GPU Floating Gold Dust Particles */}
      <div className="orn-particles">
        {GOLD_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="orn-gold-dot"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              background: `radial-gradient(circle, #fff8d6 0%, ${softColor} 55%, ${color} 100%)`,
            }}
            initial={{ opacity: 0, y: 8, scale: 0.6 }}
            animate={{
              opacity: [0, 0.85, 0.25, 0.9, 0],
              y: [8, -14, -28],
              scale: [0.6, 1.15, 0.7],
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
    </div>
  );
}

/**
 * WD004 — Romantic Pink: Delicate Floral Petals & Soft Floating Falling Rose Petals
 */
function RomanticPinkOrnament({ color, softColor }) {
  return (
    <div className="orn-layer" aria-hidden="true">
      {/* Soft curved petal crest corners */}
      <svg className="orn-svg-frame" viewBox="0 0 360 540" preserveAspectRatio="none">
        <rect
          x="16"
          y="16"
          width="328"
          height="508"
          rx="18"
          fill="none"
          stroke={softColor}
          strokeWidth="1"
          opacity="0.7"
        />
        {/* Delicate rose silhouette at top center */}
        <g transform="translate(180, 26)" opacity="0.65">
          <path d="M 0 -10 C 8 -8, 10 2, 0 8 C -10 2, -8 -8, 0 -10 Z" fill={softColor} />
          <path d="M -14 -4 C -6 -10, 0 -2, -6 6 C -14 4, -18 0, -14 -4 Z" fill={color} opacity="0.45" />
          <path d="M 14 -4 C 6 -10, 0 -2, 6 6 C 14 4, 18 0, 14 -4 Z" fill={color} opacity="0.45" />
          <path d="M -28 2 Q -16 8 -6 4 M 28 2 Q 16 8 6 4" fill="none" stroke={color} strokeWidth="0.9" />
        </g>
        {/* Delicate petal bow at bottom center */}
        <g transform="translate(180, 514) scale(1, -1)" opacity="0.55">
          <path d="M 0 -8 C 7 -6, 8 2, 0 6 C -8 2, -7 -6, 0 -8 Z" fill={softColor} />
          <path d="M -24 2 Q -12 6 -4 2 M 24 2 Q 12 6 4 2" fill="none" stroke={color} strokeWidth="0.9" />
        </g>
      </svg>

      {/* Soft Floating Falling Rose Petals */}
      <div className="orn-particles">
        {ROSE_PETALS.map((petal) => (
          <motion.svg
            key={petal.id}
            viewBox="0 0 24 24"
            className="orn-petal"
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size,
            }}
            initial={{ y: '-8%', x: 0, rotate: 0, opacity: 0 }}
            animate={{
              y: ['-8%', '108%'],
              x: [0, petal.drift, -petal.drift * 0.6, petal.drift * 0.4],
              rotate: [0, petal.rot, petal.rot * 1.8],
              opacity: [0, 0.72, 0.68, 0],
            }}
            transition={{
              duration: petal.dur,
              delay: petal.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <path
              d="M12 2 C17 5, 20 11, 16 17 C13 21, 9 21, 7 17 C4 12, 7 5, 12 2 Z"
              fill={softColor}
              stroke={color}
              strokeWidth="0.6"
              strokeOpacity="0.35"
            />
          </motion.svg>
        ))}
      </div>
    </div>
  );
}

/**
 * WD005 — Minimalist: Editorial Hairline Frame & Center-Out scaleX Reveal
 */
function MinimalistOrnament({ color, isOpen }) {
  return (
    <div className="orn-layer" aria-hidden="true">
      {/* Top & bottom center-expanding architectural hairlines */}
      <motion.div
        className="orn-min-rule orn-min-rule-top"
        style={{ background: color }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: isOpen ? 1 : 0.6, opacity: 0.75 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="orn-min-rule orn-min-rule-bottom"
        style={{ background: color }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: isOpen ? 1 : 0.6, opacity: 0.75 }}
        transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Crisp minimal corner registration marks */}
      <svg className="orn-svg-frame" viewBox="0 0 360 540" preserveAspectRatio="none">
        <g stroke={color} strokeWidth="1" opacity="0.35">
          <path d="M 18 32 L 18 18 L 32 18" fill="none" />
          <path d="M 328 18 L 342 18 L 342 32" fill="none" />
          <path d="M 18 508 L 18 522 L 32 522" fill="none" />
          <path d="M 328 522 L 342 522 L 342 508" fill="none" />
        </g>
      </svg>
    </div>
  );
}

/**
 * WD006 — Modern Islamic: Slow-Rotating 8-Pointed Geometric Star Watermark + Bismillah Calligraphy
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
        {/* Decorative calligraphic frame arc */}
        <motion.path
          d="M 42 54 Q 160 66 278 54"
          fill="none"
          stroke={accent}
          strokeWidth="1"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.75 }}
          transition={{ duration: 1.2, delay: 0.35, ease: 'easeOut' }}
        />
        {/* Stylized vector Bismillah calligraphy */}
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
        {/* Subtle 8-point miniature star accent */}
        <path
          d="M 160 54 L 162.5 57.5 L 166 60 L 162.5 62.5 L 160 66 L 157.5 62.5 L 154 60 L 157.5 57.5 Z"
          fill={accent}
          opacity="0.85"
        />
      </svg>
    </motion.div>
  );
}

function ModernIslamicOrnament({ color, softColor }) {
  return (
    <div className="orn-layer" aria-hidden="true">
      {/* Subtle geometric double border */}
      <svg className="orn-svg-frame" viewBox="0 0 360 540" preserveAspectRatio="none">
        <rect
          x="14"
          y="14"
          width="332"
          height="512"
          fill="none"
          stroke={softColor}
          strokeWidth="1"
          opacity="0.55"
        />
        <rect
          x="21"
          y="21"
          width="318"
          height="498"
          fill="none"
          stroke={color}
          strokeWidth="0.7"
          strokeDasharray="4 4"
          opacity="0.35"
        />
      </svg>

      {/* Ultra-Slow Rotating 8-Pointed Islamic Star Watermark */}
      <div className="orn-islamic-center">
        <motion.svg
          viewBox="0 0 240 240"
          className="orn-islamic-star"
          animate={{ rotate: 360 }}
          transition={{ duration: 96, repeat: Infinity, ease: 'linear' }}
        >
          {/* Outer Rub el Hizb (two overlapping squares at 0° & 45°) */}
          <rect
            x="45"
            y="45"
            width="150"
            height="150"
            fill="none"
            stroke={color}
            strokeWidth="1.2"
          />
          <rect
            x="45"
            y="45"
            width="150"
            height="150"
            fill="none"
            stroke={color}
            strokeWidth="1.2"
            transform="rotate(45 120 120)"
          />
          {/* Inner interlaced octagram */}
          <rect
            x="66"
            y="66"
            width="108"
            height="108"
            fill="none"
            stroke={softColor}
            strokeWidth="1.1"
          />
          <rect
            x="66"
            y="66"
            width="108"
            height="108"
            fill="none"
            stroke={softColor}
            strokeWidth="1.1"
            transform="rotate(45 120 120)"
          />
          {/* Concentric harmonic circles */}
          <circle cx="120" cy="120" r="106" fill="none" stroke={softColor} strokeWidth="0.8" strokeDasharray="3 4" />
          <circle cx="120" cy="120" r="46" fill="none" stroke={color} strokeWidth="0.9" />
          <circle cx="120" cy="120" r="18" fill="none" stroke={softColor} strokeWidth="1" />
          {/* 8-point central star */}
          <polygon
            points="120,76 131,109 164,120 131,131 120,164 109,131 76,120 109,109"
            fill="none"
            stroke={color}
            strokeWidth="1"
          />
        </motion.svg>
      </div>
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
      <svg width="26" height="14" viewBox="0 0 26 14">
        {templateId === 'WD006' ? (
          <g transform="translate(13, 7)">
            <rect x="-4" y="-4" width="8" height="8" fill="none" stroke={accent} strokeWidth="1" />
            <rect
              x="-4"
              y="-4"
              width="8"
              height="8"
              fill="none"
              stroke={accentLight}
              strokeWidth="1"
              transform="rotate(45)"
            />
          </g>
        ) : templateId === 'WD002' ? (
          <g stroke={accent} fill={accentLight} strokeWidth="0.9">
            <path d="M 3 7 Q 13 2 23 7" fill="none" />
            <ellipse cx="10" cy="6" rx="3.2" ry="1.8" transform="rotate(-22 10 6)" />
            <ellipse cx="16" cy="6" rx="3.2" ry="1.8" transform="rotate(22 16 6)" />
          </g>
        ) : templateId === 'WD004' ? (
          <g fill={accentLight} stroke={accent} strokeWidth="0.7">
            <circle cx="13" cy="7" r="3" />
            <circle cx="8" cy="7" r="1.8" opacity="0.7" />
            <circle cx="18" cy="7" r="1.8" opacity="0.7" />
          </g>
        ) : (
          <path
            d="M 13 2 L 18 7 L 13 12 L 8 7 Z"
            fill={templateId === 'WD003' ? accent : 'none'}
            stroke={accent}
            strokeWidth="1.1"
          />
        )}
      </svg>
      <span className="orn-divider-bar" style={{ background: accentLight }} />
    </motion.div>
  );
}

/**
 * Main Export: CardOrnament
 * Pure SVG + Framer Motion ornament layer switching automatically by templateId (WD001 - WD006)
 */
export default function CardOrnament({
  templateId = 'WD001',
  palette,
  isOpen = true,
  isDarkSurface = false,
}) {
  const color = isDarkSurface
    ? palette?.accentLight || '#e6c873'
    : palette?.accent || '#9f7b4b';
  const softColor = isDarkSurface
    ? 'rgba(245, 231, 196, 0.55)'
    : palette?.accentLight || '#d8c2a0';

  switch (templateId) {
    case 'WD001':
      return <ElegantBeigeOrnament color={color} softColor={softColor} isOpen={isOpen} />;
    case 'WD002':
      return <SageGreenOrnament color={color} softColor={softColor} />;
    case 'WD003':
      return <RoyalGoldOrnament color={color} softColor={softColor} isOpen={isOpen} />;
    case 'WD004':
      return <RomanticPinkOrnament color={color} softColor={softColor} />;
    case 'WD005':
      return <MinimalistOrnament color={color} isOpen={isOpen} />;
    case 'WD006':
      return <ModernIslamicOrnament color={color} softColor={softColor} />;
    default:
      return <ElegantBeigeOrnament color={color} softColor={softColor} isOpen={isOpen} />;
  }
}
