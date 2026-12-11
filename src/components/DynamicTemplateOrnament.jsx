import React, { useId } from 'react';
import { motion } from 'framer-motion';

const PARTICLES = [
  { id: 'p1', left: '8%', top: '14%', size: 12, delay: 0, dur: 10.5, drift: 20, rot: 45 },
  { id: 'p2', left: '22%', top: '28%', size: 10, delay: 1.8, dur: 11.8, drift: -16, rot: -50 },
  { id: 'p3', left: '38%', top: '12%', size: 13, delay: 3.4, dur: 10.2, drift: 22, rot: 60 },
  { id: 'p4', left: '54%', top: '42%', size: 11, delay: 0.9, dur: 12.2, drift: -18, rot: -42 },
  { id: 'p5', left: '70%', top: '22%', size: 12, delay: 2.7, dur: 10.8, drift: 16, rot: 54 },
  { id: 'p6', left: '85%', top: '62%', size: 11, delay: 4.5, dur: 11.4, drift: -20, rot: -58 },
  { id: 'p7', left: '15%', top: '74%', size: 10, delay: 5.8, dur: 12.6, drift: 14, rot: 38 },
  { id: 'p8', left: '78%', top: '82%', size: 12, delay: 6.7, dur: 11.0, drift: -15, rot: 48 },
];

const PARTICLE_COLORS = {
  'rose-petal': '#f2b8b4',
  'crimson-petal': '#b81d38',
  'white-petal': '#ffffff',
  'lilac-petal': '#d5c0ee',
  'blue-petal': '#bed6ec',
  'peach-petal': '#f6c2a8',
  'warm-leaf': '#d9a483',
  pollen: '#e6d89c',
  'soft-orb': '#ffffff',
};

function DynamicParticles({ particle, color, softColor }) {
  if (!particle || particle === 'none') return null;

  if (particle === 'gold-sparkle' || particle === 'gold-dust' || particle === 'starlight') {
    const dotColor = particle === 'starlight' ? '#fffbe6' : softColor;
    return (
      <div className="orn-particles" aria-hidden="true">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="orn-twinkle"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              filter: `drop-shadow(0 0 4px ${color})`,
            }}
            initial={{ opacity: 0, scale: 0.45 }}
            animate={{ opacity: [0, 0.95, 0.2, 0.85, 0], scale: [0.45, 1.15, 0.65, 1.05, 0.45] }}
            transition={{ duration: 3.6 + (p.size % 3) * 0.6, delay: p.delay * 0.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg viewBox="0 0 20 20" width="100%" height="100%">
              {particle === 'gold-dust' ? (
                <circle cx="10" cy="10" r="4.5" fill={dotColor} />
              ) : (
                <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill={dotColor} />
              )}
            </svg>
          </motion.span>
        ))}
      </div>
    );
  }

  const fill = PARTICLE_COLORS[particle] || softColor;
  const isLeaf = particle === 'warm-leaf';
  const isOrb = particle === 'soft-orb' || particle === 'pollen';

  return (
    <div className="orn-particles" aria-hidden="true">
      {PARTICLES.map((p) => (
        <motion.svg
          key={p.id}
          viewBox="0 0 24 24"
          className="orn-petal"
          style={{ left: p.left, width: p.size + 3, height: p.size + 3 }}
          initial={{ y: '-8%', x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ['-8%', '108%'],
            x: [0, p.drift, -p.drift * 0.6, p.drift * 0.4],
            rotate: [0, p.rot, p.rot * 1.8],
            opacity: [0, 0.72, 0.64, 0],
          }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'linear' }}
        >
          {isOrb ? (
            <circle cx="12" cy="12" r="5" fill={fill} stroke={color} strokeWidth="0.6" strokeOpacity="0.35" />
          ) : isLeaf ? (
            <path
              d="M4 20 C6 9, 13 4, 21 3 C20 12, 15 19, 4 20 Z"
              fill={fill}
              stroke={color}
              strokeWidth="0.7"
              strokeOpacity="0.4"
            />
          ) : (
            <path
              d="M12 2 C17 5, 20 11, 16 17 C13 21, 9 21, 7 17 C4 12, 7 5, 12 2 Z"
              fill={fill}
              stroke={color}
              strokeWidth="0.6"
              strokeOpacity="0.35"
            />
          )}
        </motion.svg>
      ))}
    </div>
  );
}

function DynamicFrame({ layout, color, softColor, isOpen, shimmerId }) {
  const drawTransition = { duration: 1.4, ease: [0.22, 1, 0.36, 1] };

  if (layout === 'gothic-metal') {
    const outerD = 'M 20 616 L 20 150 C 20 92, 108 52, 180 18 C 252 52, 340 92, 340 150 L 340 616 Z';
    const innerD = 'M 30 606 L 30 156 C 30 104, 112 66, 180 32 C 248 66, 330 104, 330 156 L 330 606 Z';
    return (
      <g>
        <motion.path
          d={outerD}
          fill="none"
          stroke={softColor}
          strokeWidth="1.7"
          initial={{ pathLength: 0, opacity: 0.25 }}
          animate={{ pathLength: isOpen ? 1 : 0.85, opacity: 0.85 }}
          transition={drawTransition}
        />
        <motion.path
          d={innerD}
          fill="none"
          stroke={color}
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: isOpen ? 1 : 0.8, opacity: 0.72 }}
          transition={{ ...drawTransition, delay: 0.15 }}
        />
        <motion.path
          d={outerD}
          fill="none"
          stroke={`url(#${shimmerId})`}
          strokeWidth="2.4"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.85, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Gothic apex spire & bottom metallic corner spikes */}
        <polygon points="180,6 185,20 180,30 175,20" fill={softColor} opacity="0.9" />
        <polygon points="12,616 26,608 26,622" fill={softColor} opacity="0.85" />
        <polygon points="348,616 334,608 334,622" fill={softColor} opacity="0.85" />
      </g>
    );
  }

  if (layout === 'islamic-mihrab') {
    const d = 'M 24 614 L 24 166 C 24 102, 118 64, 180 28 C 242 64, 336 102, 336 166 L 336 614 Z';
    return (
      <g>
        <motion.path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth="1.6"
          initial={{ pathLength: 0, opacity: 0.25 }}
          animate={{ pathLength: isOpen ? 1 : 0.85, opacity: 0.85 }}
          transition={drawTransition}
        />
        <path
          d="M 34 604 L 34 170 C 34 112, 122 76, 180 42 C 238 76, 326 112, 326 170 L 326 604 Z"
          fill="none"
          stroke={softColor}
          strokeWidth="0.95"
          strokeDasharray="4 3"
          opacity="0.7"
        />
      </g>
    );
  }

  if (layout === 'art-deco') {
    const d = 'M 22 54 L 54 22 L 306 22 L 338 54 L 338 586 L 306 618 L 54 618 L 22 586 Z';
    return (
      <g>
        <motion.path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth="1.7"
          initial={{ pathLength: 0, opacity: 0.3 }}
          animate={{ pathLength: isOpen ? 1 : 0.85, opacity: 0.9 }}
          transition={drawTransition}
        />
        <path
          d="M 32 60 L 60 32 L 300 32 L 328 60 L 328 580 L 300 608 L 60 608 L 32 580 Z"
          fill="none"
          stroke={softColor}
          strokeWidth="0.9"
          opacity="0.75"
        />
        <motion.rect
          x="-160"
          y="0"
          width="160"
          height="640"
          fill={`url(#${shimmerId})`}
          opacity="0.22"
          animate={{ x: [-160, 520] }}
          transition={{ duration: 4.2, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
        />
      </g>
    );
  }

  if (layout === 'hexagon-crest') {
    return (
      <g>
        <rect x="18" y="18" width="324" height="604" fill="none" stroke={softColor} strokeWidth="0.9" opacity="0.75" />
        <motion.polygon
          points="180,52 324,136 324,504 180,588 36,504 36,136"
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          initial={{ pathLength: 0, opacity: 0.25 }}
          animate={{ pathLength: isOpen ? 1 : 0.85, opacity: 0.8 }}
          transition={drawTransition}
        />
      </g>
    );
  }

  if (layout === 'oval-medallion') {
    return (
      <g>
        <rect x="16" y="16" width="328" height="608" rx="18" fill="none" stroke={softColor} strokeWidth="0.95" opacity="0.7" />
        <motion.ellipse
          cx="180"
          cy="320"
          rx="144"
          ry="250"
          fill="none"
          stroke={color}
          strokeWidth="1.35"
          initial={{ pathLength: 0, opacity: 0.25 }}
          animate={{ pathLength: isOpen ? 1 : 0.85, opacity: 0.78 }}
          transition={drawTransition}
        />
      </g>
    );
  }

  if (layout === 'scalloped-crest') {
    const d = 'M 48 20 L 312 20 Q 312 48 340 48 L 340 592 Q 312 592 312 620 L 48 620 Q 48 592 20 592 L 20 48 Q 48 48 48 20 Z';
    return (
      <motion.path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        initial={{ pathLength: 0, opacity: 0.3 }}
        animate={{ pathLength: isOpen ? 1 : 0.85, opacity: 0.85 }}
        transition={drawTransition}
      />
    );
  }

  if (layout === 'editorial-split' || layout === 'postcard') {
    return (
      <g>
        <rect
          x="18"
          y="18"
          width="324"
          height="604"
          rx={layout === 'postcard' ? 6 : 0}
          fill="none"
          stroke={color}
          strokeWidth="1.2"
          strokeDasharray={layout === 'postcard' ? '8 4' : undefined}
          opacity="0.75"
        />
        <motion.line
          x1="28"
          y1="56"
          x2="332"
          y2="56"
          stroke={color}
          strokeWidth="0.85"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '180px 56px' }}
        />
        <motion.line
          x1="28"
          y1="584"
          x2="332"
          y2="584"
          stroke={color}
          strokeWidth="0.85"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '180px 584px' }}
        />
      </g>
    );
  }

  if (layout === 'arch') {
    const d = 'M 24 614 L 24 156 C 24 72, 108 32, 180 32 C 252 32, 336 72, 336 156 L 336 614 Z';
    return (
      <g>
        <motion.path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0.25 }}
          animate={{ pathLength: isOpen ? 1 : 0.85, opacity: 0.82 }}
          transition={drawTransition}
        />
        <path
          d="M 34 604 L 34 162 C 34 86, 112 46, 180 46 C 248 46, 326 86, 326 162 L 326 604 Z"
          fill="none"
          stroke={softColor}
          strokeWidth="0.9"
          opacity="0.72"
        />
      </g>
    );
  }

  return (
    <g>
      <rect x="18" y="18" width="324" height="604" rx="14" fill="none" stroke={color} strokeWidth="1.25" opacity="0.78" />
      <rect x="26" y="26" width="308" height="588" rx="10" fill="none" stroke={softColor} strokeWidth="0.85" opacity="0.72" />
    </g>
  );
}

function CornerBotanicals({ color, softColor, sway = 2.2 }) {
  const sprig = (
    <g>
      <path d="M 8 12 Q 54 34 88 76 Q 68 128 42 182" fill="none" stroke={color} strokeWidth="1.25" opacity="0.6" />
      <ellipse cx="48" cy="34" rx="15" ry="6.5" transform="rotate(-18 48 34)" fill={softColor} opacity="0.7" />
      <ellipse cx="78" cy="54" rx="14" ry="6" transform="rotate(24 78 54)" fill={color} opacity="0.38" />
      <ellipse cx="40" cy="96" rx="14" ry="6.5" transform="rotate(-38 40 96)" fill={softColor} opacity="0.72" />
      <ellipse cx="62" cy="136" rx="12" ry="5.5" transform="rotate(30 62 136)" fill={color} opacity="0.34" />
      <g transform="translate(42 54)">
        {[0, 60, 120, 180, 240, 300].map((d) => (
          <ellipse
            key={d}
            cx="0"
            cy="-11"
            rx="6.5"
            ry="11"
            transform={`rotate(${d})`}
            fill={softColor}
            stroke={color}
            strokeWidth="0.55"
            opacity="0.88"
          />
        ))}
        <circle r="4.5" fill={color} opacity="0.8" />
      </g>
    </g>
  );

  const corners = [
    { k: 'tl', t: 'translate(0 0) scale(1 1)', ox: 0, oy: 0, s: 1, d: 0 },
    { k: 'tr', t: 'translate(360 0) scale(-1 1)', ox: 1, oy: 0, s: -1, d: 0.7 },
    { k: 'bl', t: 'translate(0 640) scale(1 -1)', ox: 0, oy: 1, s: -1, d: 1.4 },
    { k: 'br', t: 'translate(360 640) scale(-1 -1)', ox: 1, oy: 1, s: 1, d: 2.1 },
  ];

  return corners.map((c) => (
    <motion.g
      key={c.k}
      animate={{ rotate: [-sway * c.s, sway * c.s, -sway * c.s] }}
      transition={{ duration: 6.2, delay: c.d, repeat: Infinity, ease: 'easeInOut' }}
      style={{ originX: c.ox, originY: c.oy }}
    >
      <g transform={c.t}>{sprig}</g>
    </motion.g>
  ));
}

export default function DynamicTemplateOrnament({
  designConfig = {},
  animationConfig = {},
  color,
  softColor,
  isOpen = true,
}) {
  const uid = useId().replace(/:/g, '');
  const shimmerId = `dyn-shimmer-${uid}`;
  const layout = designConfig.layout || 'arch';
  const motif = designConfig.motif || 'minimal-botanical';
  const motionPreset = animationConfig.motion || 'gentle-sway';
  const particle = animationConfig.particle || 'gold-dust';
  const sway = Number(animationConfig.swayAmplitude ?? 2.2);

  const isMandala =
    motionPreset === 'mandala-spin' ||
    motif === 'zellige-tiles' ||
    motif === 'andalusian-star' ||
    motif === 'bunga-tanjung';

  return (
    <div className="orn-layer" aria-hidden="true">
      <div
        className="orn-ambient-wash"
        style={{
          background: `radial-gradient(circle at 14% 12%, ${softColor}44 0%, transparent 48%), radial-gradient(circle at 86% 88%, ${color}24 0%, transparent 50%)`,
        }}
      />

      {isMandala && (
        <div className="orn-islamic-center" style={{ opacity: 0.11 }}>
          <motion.svg
            viewBox="0 0 260 260"
            className="orn-islamic-star"
            animate={{ rotate: 360 }}
            transition={{ duration: 92, repeat: Infinity, ease: 'linear' }}
          >
            <rect x="46" y="46" width="168" height="168" fill="none" stroke={color} strokeWidth="1.2" />
            <rect x="46" y="46" width="168" height="168" fill="none" stroke={color} strokeWidth="1.2" transform="rotate(45 130 130)" />
            <circle cx="130" cy="130" r="114" fill="none" stroke={softColor} strokeWidth="0.9" strokeDasharray="3 4" />
            <polygon
              points="130,78 144,116 182,130 144,144 130,182 116,144 78,130 116,116"
              fill="none"
              stroke={color}
              strokeWidth="1.05"
            />
          </motion.svg>
        </div>
      )}

      <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={shimmerId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={softColor} stopOpacity="0" />
            <stop offset="50%" stopColor="#fffbe6" stopOpacity="0.9" />
            <stop offset="100%" stopColor={softColor} stopOpacity="0" />
          </linearGradient>
        </defs>

        {motif === 'dark-rose-metal' ? (
          <g>
            {/* Thorny metallic top & bottom vines */}
            <path
              d="M 42 138 C 74 96, 126 76, 180 78 C 234 76, 286 96, 318 138"
              fill="none"
              stroke={softColor}
              strokeWidth="1.2"
              opacity="0.72"
            />
            <path
              d="M 74 108 L 67 98 M 112 88 L 108 77 M 286 108 L 293 98 M 248 88 L 252 77"
              fill="none"
              stroke={softColor}
              strokeWidth="1.1"
              opacity="0.78"
            />
            <motion.g
              animate={{ rotate: [-sway * 0.7, sway * 0.7, -sway * 0.7] }}
              transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '180px', originY: '82px' }}
            >
              {[128, 180, 232].map((cx, idx) => {
                const cy = idx === 1 ? 82 : 94;
                const s = idx === 1 ? 0.92 : 0.66;
                return (
                  <g key={cx} transform={`translate(${cx}, ${cy}) scale(${s})`}>
                    {[0, 72, 144, 216, 288].map((deg) => (
                      <path
                        key={deg}
                        d="M 0 0 C -11 -7, -15 -22, 0 -25 C 15 -22, 11 -7, 0 0 Z"
                        transform={`rotate(${deg})`}
                        fill={color}
                        fillOpacity="0.86"
                        stroke={softColor}
                        strokeWidth="0.45"
                        strokeOpacity="0.5"
                      />
                    ))}
                    <circle cx="0" cy="0" r="3" fill="#2a030a" stroke="#ff6b86" strokeWidth="0.6" />
                  </g>
                );
              })}
            </motion.g>
            <path
              d="M 46 544 C 92 572, 136 582, 180 580 C 224 582, 268 572, 314 544"
              fill="none"
              stroke={softColor}
              strokeWidth="1.2"
              opacity="0.68"
            />
            <motion.g
              animate={{ rotate: [sway * 0.6, -sway * 0.6, sway * 0.6] }}
              transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '180px', originY: '574px' }}
            >
              {[124, 180, 236].map((cx, idx) => {
                const cy = idx === 1 ? 574 : 562;
                const s = idx === 1 ? 0.88 : 0.62;
                return (
                  <g key={`b-${cx}`} transform={`translate(${cx}, ${cy}) scale(${s})`}>
                    {[0, 72, 144, 216, 288].map((deg) => (
                      <path
                        key={deg}
                        d="M 0 0 C -11 -7, -15 -22, 0 -25 C 15 -22, 11 -7, 0 0 Z"
                        transform={`rotate(${deg})`}
                        fill={color}
                        fillOpacity="0.82"
                        stroke={softColor}
                        strokeWidth="0.45"
                        strokeOpacity="0.48"
                      />
                    ))}
                    <circle cx="0" cy="0" r="2.8" fill="#2a030a" stroke="#ff6b86" strokeWidth="0.6" />
                  </g>
                );
              })}
            </motion.g>
          </g>
        ) : motif === 'fairy-lights' ? (
          <g>
            <path d="M 0 44 Q 180 116 360 44" fill="none" stroke={softColor} strokeWidth="1" />
            {[36, 84, 132, 180, 228, 276, 324].map((x, idx) => {
              const y = 52 + Math.sin(((idx + 1) / 8) * Math.PI) * 32;
              return (
                <motion.g
                  key={x}
                  animate={{ opacity: [0.45, 1, 0.45] }}
                  transition={{ duration: 2.2 + (idx % 3) * 0.5, delay: idx * 0.25, repeat: Infinity }}
                >
                  <circle cx={x} cy={y} r="9" fill={color} opacity="0.24" />
                  <circle cx={x} cy={y} r="3" fill="#fff7d4" />
                </motion.g>
              );
            })}
          </g>
        ) : motif === 'deco-fans' || motif === 'vogue-grid' || motif === 'swiss-lines' ? null : (
          <CornerBotanicals color={color} softColor={softColor} sway={sway} />
        )}

        <DynamicFrame
          layout={layout}
          color={color}
          softColor={softColor}
          isOpen={isOpen}
          shimmerId={shimmerId}
        />
      </svg>

      <DynamicParticles particle={particle} color={color} softColor={softColor} />
    </div>
  );
}
