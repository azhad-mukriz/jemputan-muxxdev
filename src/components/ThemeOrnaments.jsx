import React, { useId } from 'react';
import { motion } from 'framer-motion';

/* ==========================================================================
   Shared lightweight primitives (GPU transform/opacity only — 60fps mobile)
   ========================================================================== */

const DRIFT_ITEMS = [
  { id: 'd1', left: '6%', size: 16, delay: 0, dur: 11, drift: 22, rot: 45 },
  { id: 'd2', left: '18%', size: 13, delay: 2.2, dur: 12.5, drift: -18, rot: -55 },
  { id: 'd3', left: '32%', size: 17, delay: 4.1, dur: 11.4, drift: 26, rot: 65 },
  { id: 'd4', left: '49%', size: 14, delay: 1.1, dur: 13, drift: -22, rot: -48 },
  { id: 'd5', left: '64%', size: 16, delay: 3.3, dur: 10.6, drift: 20, rot: 58 },
  { id: 'd6', left: '79%', size: 13, delay: 5, dur: 12, drift: -20, rot: -62 },
  { id: 'd7', left: '91%', size: 15, delay: 6.5, dur: 12.8, drift: -16, rot: 42 },
  { id: 'd8', left: '26%', size: 12, delay: 7.4, dur: 13.4, drift: 18, rot: 72 },
  { id: 'd9', left: '72%', size: 14, delay: 8.3, dur: 11.8, drift: -15, rot: -40 },
];

const TWINKLE_ITEMS = [
  { id: 't1', left: '10%', top: '12%', size: 5, delay: 0, dur: 3.6 },
  { id: 't2', left: '86%', top: '10%', size: 4, delay: 0.7, dur: 4.2 },
  { id: 't3', left: '22%', top: '30%', size: 6, delay: 1.4, dur: 3.9 },
  { id: 't4', left: '78%', top: '34%', size: 4.5, delay: 0.4, dur: 4.6 },
  { id: 't5', left: '8%', top: '55%', size: 5, delay: 2, dur: 3.8 },
  { id: 't6', left: '90%', top: '52%', size: 5.5, delay: 1.1, dur: 4.4 },
  { id: 't7', left: '46%', top: '7%', size: 4, delay: 1.8, dur: 4 },
  { id: 't8', left: '62%', top: '74%', size: 4.5, delay: 0.5, dur: 4.3 },
  { id: 't9', left: '30%', top: '82%', size: 5, delay: 2.5, dur: 3.7 },
  { id: 't10', left: '88%', top: '80%', size: 3.5, delay: 1.3, dur: 4.7 },
  { id: 't11', left: '14%', top: '90%', size: 4, delay: 2.9, dur: 4.1 },
  { id: 't12', left: '54%', top: '44%', size: 3.5, delay: 1.6, dur: 4.5 },
  { id: 't13', left: '38%', top: '62%', size: 3, delay: 3.2, dur: 3.9 },
  { id: 't14', left: '70%', top: '20%', size: 3.5, delay: 2.2, dur: 4.2 },
];

function Wash({ background }) {
  return <div className="orn-ambient-wash" style={{ background }} />;
}

function Frame({ children }) {
  return (
    <svg className="orn-svg-frame" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
      {children}
    </svg>
  );
}

/** Falling (or rising) small SVG items across the whole background */
function Drift({ render, rising = false, count = 9, opacity = 0.75 }) {
  return (
    <div className="orn-particles" aria-hidden="true">
      {DRIFT_ITEMS.slice(0, count).map((it) => (
        <motion.svg
          key={it.id}
          viewBox="0 0 24 24"
          className="orn-petal"
          style={{
            left: it.left,
            width: it.size,
            height: it.size,
            top: rising ? '100%' : -24,
          }}
          initial={{ opacity: 0 }}
          animate={{
            y: rising ? [20, -820] : [-20, 820],
            x: [0, it.drift, -it.drift * 0.6, it.drift * 0.45],
            rotate: [0, it.rot, it.rot * 1.9],
            opacity: [0, opacity, opacity * 0.9, 0],
          }}
          transition={{ duration: it.dur, delay: it.delay, repeat: Infinity, ease: 'linear' }}
        >
          {render(it)}
        </motion.svg>
      ))}
    </div>
  );
}

/** Twinkling sparkles / stars */
function Twinkle({ color, glow, star = true, count = 14 }) {
  return (
    <div className="orn-particles" aria-hidden="true">
      {TWINKLE_ITEMS.slice(0, count).map((t) => (
        <motion.span
          key={t.id}
          className="orn-twinkle"
          style={{
            left: t.left,
            top: t.top,
            width: t.size * 2.4,
            height: t.size * 2.4,
            filter: glow ? `drop-shadow(0 0 3px ${glow})` : undefined,
          }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: [0, 1, 0.25, 0.9, 0], scale: [0.4, 1.1, 0.6, 1, 0.4] }}
          transition={{ duration: t.dur, delay: t.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 20 20" width="100%" height="100%">
            {star ? (
              <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill={color} />
            ) : (
              <circle cx="10" cy="10" r="5" fill={color} />
            )}
          </svg>
        </motion.span>
      ))}
    </div>
  );
}

const CORNER_MAP = {
  tl: { t: 'translate(0 0) scale(1 1)', ox: 0, oy: 0, d: 0, s: 1 },
  tr: { t: 'translate(360 0) scale(-1 1)', ox: 1, oy: 0, d: 0.8, s: -1 },
  bl: { t: 'translate(0 640) scale(1 -1)', ox: 0, oy: 1, d: 1.5, s: -1 },
  br: { t: 'translate(360 640) scale(-1 -1)', ox: 1, oy: 1, d: 2.2, s: 1 },
};

/** Renders the same corner art mirrored into the chosen corners with gentle sway */
function Corners({ children, which = ['tl', 'tr', 'bl', 'br'], sway = 2, dur = 6.4 }) {
  return which.map((k) => {
    const m = CORNER_MAP[k];
    return (
      <motion.g
        key={k}
        animate={{ rotate: [-sway * m.s, sway * m.s, -sway * m.s] }}
        transition={{ duration: dur, delay: m.d, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: m.ox, originY: m.oy }}
      >
        <g transform={m.t}>{children}</g>
      </motion.g>
    );
  });
}

function Leaf({ x, y, s = 1, rot = 0, fill, stroke, len = 34, width = 9 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path
        d={`M0 0 C ${width} ${-len * 0.3}, ${width} ${-len * 0.7}, 0 ${-len} C ${-width} ${-len * 0.7}, ${-width} ${-len * 0.3}, 0 0 Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth="0.6"
      />
      <path d={`M0 -2 L0 ${-len + 3}`} stroke={stroke} strokeWidth="0.5" opacity="0.6" />
    </g>
  );
}

function quadPoints(p0, p1, p2, n) {
  const pts = [];
  for (let i = 0; i <= n; i += 1) {
    const t = i / n;
    const a = (1 - t) * (1 - t);
    const b = 2 * (1 - t) * t;
    const c = t * t;
    pts.push([a * p0[0] + b * p1[0] + c * p2[0], a * p0[1] + b * p1[1] + c * p2[1]]);
  }
  return pts;
}

/* ==========================================================================
   Reusable flower shapes
   ========================================================================== */

function LilyBloom({ x, y, s = 1, rot = 0, petal = '#ffffff', edge = '#9fb8a6', vein = '#7f9c88' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[0, 60, 120, 180, 240, 300].map((d) => (
        <g key={d} transform={`rotate(${d})`}>
          <path
            d="M0 0 C -8 -10, -7 -30, 0 -42 C 7 -30, 8 -10, 0 0 Z"
            fill={petal}
            stroke={edge}
            strokeWidth="0.7"
          />
          <path d="M0 -4 Q 1 -20 0 -36" fill="none" stroke={vein} strokeWidth="0.55" opacity="0.6" />
        </g>
      ))}
      {[-40, -15, 10, 35, 60].map((d) => (
        <g key={`s${d}`} transform={`rotate(${d})`}>
          <path d="M0 0 L0 -22" stroke="#9db07a" strokeWidth="0.8" />
          <ellipse cx="0" cy="-23" rx="1.5" ry="3.2" fill="#c9733a" />
        </g>
      ))}
      <circle r="3.2" fill="#e8dc8f" />
    </g>
  );
}

function HibiscusBloom({ x, y, s = 1, rot = 0, petal = '#d8324b', deep = '#7a0f22' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((d) => (
        <path
          key={d}
          transform={`rotate(${d})`}
          d="M0 0 C -16 -6, -26 -28, -12 -40 C -5 -45, 5 -45, 12 -40 C 26 -28, 16 -6, 0 0 Z"
          fill={petal}
          stroke={deep}
          strokeWidth="0.6"
          strokeOpacity="0.5"
        />
      ))}
      <circle r="8" fill={deep} opacity="0.85" />
      <path d="M0 0 L 16 -32" stroke="#f2d36b" strokeWidth="1.6" strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={13 + (i % 3) * 2.4} cy={-30 - Math.floor(i / 2) * 2.4} r="1.3" fill="#f5c542" />
      ))}
    </g>
  );
}

function JasmineFlower({ x, y, s = 1, rot = 0, petal = '#ffffff', edge = '#b7c9a8' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((d) => (
        <path
          key={d}
          transform={`rotate(${d})`}
          d="M0 0 C -4 -4, -4.5 -11, 0 -13 C 4.5 -11, 4 -4, 0 0 Z"
          fill={petal}
          stroke={edge}
          strokeWidth="0.55"
        />
      ))}
      <circle r="1.8" fill="#d9df9a" />
    </g>
  );
}

function SakuraFlower({ x, y, s = 1, rot = 0, petal = '#f8c9d6', edge = '#e298ae' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((d) => (
        <path
          key={d}
          transform={`rotate(${d})`}
          d="M0 0 C -7 -6, -9 -15, -4.5 -19 L 0 -15.5 L 4.5 -19 C 9 -15, 7 -6, 0 0 Z"
          fill={petal}
          stroke={edge}
          strokeWidth="0.6"
        />
      ))}
      {[0, 60, 120, 180, 240, 300].map((d) => (
        <g key={`st${d}`} transform={`rotate(${d})`}>
          <path d="M0 0 L0 -7" stroke="#c25577" strokeWidth="0.6" />
          <circle cy="-7.5" r="0.9" fill="#d94f78" />
        </g>
      ))}
      <circle r="2" fill="#f4a6bd" />
    </g>
  );
}

function LavenderSprig({ x, y, len = 120, rot = 0, s = 1 }) {
  const buds = [];
  for (let i = 0; i < 11; i += 1) {
    const by = -len * 0.48 - i * (len * 0.046);
    const bs = 1 - i * 0.05;
    buds.push(
      <g key={i}>
        <ellipse cx={-2.6 * bs} cy={by} rx={2.3 * bs} ry={3.8 * bs} fill={i % 2 ? '#8e7cc3' : '#a896d8'} />
        <ellipse cx={2.6 * bs} cy={by - 1.6} rx={2.3 * bs} ry={3.8 * bs} fill={i % 2 ? '#a896d8' : '#7d69b5'} />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d={`M0 0 Q 2 ${-len * 0.5} 0 ${-len}`} stroke="#7d9a72" strokeWidth="1.3" fill="none" />
      <path d={`M0 ${-len * 0.18} C 8 ${-len * 0.28}, 10 ${-len * 0.36}, 9 ${-len * 0.42}`} stroke="#8aa87e" strokeWidth="1.1" fill="none" />
      <path d={`M0 ${-len * 0.24} C -8 ${-len * 0.32}, -9 ${-len * 0.4}, -8 ${-len * 0.46}`} stroke="#8aa87e" strokeWidth="1.1" fill="none" />
      {buds}
      <ellipse cx="0" cy={-len - 2} rx="1.8" ry="3" fill="#b8a8e3" />
    </g>
  );
}

function Dove({ fill = '#ffffff', stroke = '#5b7fa6', flapDelay = 0 }) {
  return (
    <g>
      <path
        d="M0 0 C 10 -8, 30 -10, 44 -4 C 50 -2, 55 -4, 60 -9 C 59 -2, 54 2, 48 4 C 40 10, 20 12, 6 8 L -12 15 L -7 4 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="0.9"
      />
      <motion.path
        d="M16 -3 C 18 -28, 34 -44, 54 -48 C 46 -32, 38 -16, 30 -2 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="0.9"
        animate={{ rotate: [0, -22, 0] }}
        transition={{ duration: 0.85, delay: flapDelay, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: 0, originY: 1 }}
      />
      <circle cx="53" cy="-5" r="1.1" fill={stroke} />
      <path d="M60 -8 L 65 -7 L 60 -5" fill="#e6a85c" />
    </g>
  );
}

/* ==========================================================================
   WD007 — Lily Putih
   ========================================================================== */
function LilyOrnament({ color, softColor }) {
  const corner = (
    <g>
      <path d="M -6 210 C 20 160, 30 110, 54 50" fill="none" stroke="#6f8f78" strokeWidth="1.6" />
      <path d="M 54 50 C 80 40, 100 34, 118 26" fill="none" stroke="#6f8f78" strokeWidth="1.3" />
      <Leaf x={14} y={176} rot={28} len={74} width={10} fill="#a9c3ae" stroke="#5f7d6b" />
      <Leaf x={22} y={150} rot={-24} len={62} width={9} fill="#c4d8c7" stroke="#5f7d6b" />
      <Leaf x={70} y={44} rot={70} len={48} width={7} fill="#b4cbb8" stroke="#5f7d6b" />
      <LilyBloom x={52} y={54} s={1.05} rot={10} edge={softColor} vein={color} />
      <LilyBloom x={118} y={28} s={0.62} rot={30} edge={softColor} vein={color} />
      <g transform="translate(26 118) rotate(-35)">
        <path d="M0 0 C -5 -8, -4 -24, 0 -32 C 4 -24, 5 -8, 0 0 Z" fill="#f4f8f2" stroke={softColor} strokeWidth="0.8" />
      </g>
    </g>
  );
  return (
    <div className="orn-layer" aria-hidden="true">
      <Wash background="radial-gradient(circle at 12% 10%, rgba(169,195,174,0.32) 0%, transparent 46%), radial-gradient(circle at 88% 90%, rgba(169,195,174,0.3) 0%, transparent 48%)" />
      <Frame>
        <rect x="16" y="16" width="328" height="608" rx="18" fill="none" stroke={softColor} strokeWidth="1" opacity="0.7" />
        <Corners>{corner}</Corners>
        <LilyBloom x={10} y={330} s={0.5} rot={90} edge={softColor} vein={color} />
        <LilyBloom x={350} y={310} s={0.5} rot={-90} edge={softColor} vein={color} />
      </Frame>
      <Drift
        render={() => (
          <path d="M12 1 C 16 6, 16 16, 12 23 C 8 16, 8 6, 12 1 Z" fill="#ffffff" stroke={color} strokeWidth="0.8" strokeOpacity="0.5" />
        )}
      />
    </div>
  );
}

/* ==========================================================================
   WD008 — Batik Warisan (Canting dots, pucuk rebung border, rotating medallion)
   ========================================================================== */
function BatikFlower({ x, y, s = 1, color, indigo, soft }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
        <g key={d} transform={`rotate(${d})`}>
          <path d="M0 -6 C -9 -14, -8 -30, 0 -36 C 8 -30, 9 -14, 0 -6 Z" fill={soft} fillOpacity="0.45" stroke={color} strokeWidth="1" />
          <path d="M0 -10 C -12 -18, -12 -36, 0 -44 C 12 -36, 12 -18, 0 -10 Z" fill="none" stroke={indigo} strokeWidth="1.3" strokeDasharray="0.1 3.4" strokeLinecap="round" />
        </g>
      ))}
      <circle r="7" fill={color} />
      <circle r="11" fill="none" stroke={indigo} strokeWidth="1.2" strokeDasharray="0.1 3" strokeLinecap="round" />
    </g>
  );
}

function PucukRebungBand({ y, flip = false, color, soft }) {
  const tris = [];
  for (let i = 0; i < 12; i += 1) {
    const x = i * 30;
    tris.push(
      <g key={i}>
        <path d={`M${x} 0 L${x + 15} 30 L${x + 30} 0 Z`} fill={soft} fillOpacity="0.35" stroke={color} strokeWidth="0.9" />
        <path d={`M${x + 7} 0 L${x + 15} 17 L${x + 23} 0`} fill="none" stroke={color} strokeWidth="0.8" />
        <circle cx={x + 15} cy="6" r="1.4" fill={color} />
      </g>
    );
  }
  return (
    <g transform={flip ? `translate(0 ${y}) scale(1 -1)` : `translate(0 ${y})`}>
      <rect x="0" y="0" width="360" height="5" fill={color} opacity="0.75" />
      <g transform="translate(0 5)">{tris}</g>
      <path d="M0 40 L360 40" stroke={color} strokeWidth="0.8" strokeDasharray="0.1 4" strokeLinecap="round" />
    </g>
  );
}

function BatikOrnament({ color, softColor, isDarkSurface }) {
  const indigo = isDarkSurface ? '#9fb0e0' : '#34407a';
  return (
    <div className="orn-layer" aria-hidden="true">
      <Wash background="radial-gradient(circle at 15% 20%, rgba(219,166,109,0.22) 0%, transparent 48%), radial-gradient(circle at 85% 82%, rgba(52,64,122,0.14) 0%, transparent 50%)" />
      <div className="orn-islamic-center" style={{ opacity: 0.16 }}>
        <motion.svg
          viewBox="-130 -130 260 260"
          className="orn-islamic-star"
          animate={{ rotate: 360 }}
          transition={{ duration: 140, repeat: Infinity, ease: 'linear' }}
        >
          <BatikFlower x={0} y={0} s={2.4} color={color} indigo={indigo} soft={softColor} />
          <circle r="124" fill="none" stroke={indigo} strokeWidth="1.6" strokeDasharray="0.1 6" strokeLinecap="round" />
        </motion.svg>
      </div>
      <Frame>
        <PucukRebungBand y={0} color={color} soft={softColor} />
        <PucukRebungBand y={640} flip color={color} soft={softColor} />
        <Corners which={['bl', 'br']} sway={1.4}>
          <g>
            <BatikFlower x={52} y={150} s={0.95} color={color} indigo={indigo} soft={softColor} />
            <path d="M 10 230 C 30 200, 70 196, 96 214 C 112 226, 104 246, 88 240" fill="none" stroke={indigo} strokeWidth="1.2" strokeDasharray="0.1 3.2" strokeLinecap="round" />
            <path d="M 96 120 C 110 96, 140 92, 150 110 C 158 124, 140 132, 132 122" fill="none" stroke={color} strokeWidth="1.2" />
            <path d="M 70 90 C 88 70, 104 78, 98 96 C 94 108, 78 104, 70 90 Z" fill={softColor} fillOpacity="0.4" stroke={color} strokeWidth="0.9" />
          </g>
        </Corners>
        <Corners which={['tl', 'tr']} sway={1.2}>
          <BatikFlower x={40} y={92} s={0.6} color={color} indigo={indigo} soft={softColor} />
        </Corners>
      </Frame>
      <Twinkle color={softColor} star={false} count={10} />
    </div>
  );
}

/* ==========================================================================
   WD009 — Cincin Emas (interlocking rings drawing + diamond sparkle)
   ========================================================================== */
function RingsOrnament({ color, softColor, isOpen }) {
  const uid = useId().replace(/:/g, '');
  const gid = `ring-grad-${uid}`;
  const laurel = (
    <g>
      <path d="M 8 190 C 20 130, 50 80, 110 40" fill="none" stroke={color} strokeWidth="1.2" opacity="0.8" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const t = i / 7;
        const px = 8 + (110 - 8) * t + Math.sin(t * 3) * 6;
        const py = 190 - (190 - 40) * t;
        return (
          <g key={i}>
            <ellipse cx={px - 8} cy={py} rx="8" ry="3.4" transform={`rotate(-40 ${px - 8} ${py})`} fill="none" stroke={color} strokeWidth="0.9" />
            <ellipse cx={px + 6} cy={py - 6} rx="8" ry="3.4" transform={`rotate(-80 ${px + 6} ${py - 6})`} fill={softColor} fillOpacity="0.5" stroke={color} strokeWidth="0.9" />
          </g>
        );
      })}
    </g>
  );
  return (
    <div className="orn-layer" aria-hidden="true">
      <Wash background="radial-gradient(circle at 50% 46%, rgba(232,211,154,0.35) 0%, transparent 55%)" />
      <Frame>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f6e2a4" />
            <stop offset="45%" stopColor={color} />
            <stop offset="70%" stopColor="#fff4cf" />
            <stop offset="100%" stopColor={color} />
          </linearGradient>
        </defs>
        <rect x="18" y="18" width="324" height="604" fill="none" stroke={softColor} strokeWidth="1" />
        <rect x="24" y="24" width="312" height="592" fill="none" stroke={color} strokeWidth="0.6" opacity="0.5" />
        <Corners sway={1.6}>{laurel}</Corners>
        <motion.g
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          opacity="0.42"
        >
          <motion.circle
            cx="152"
            cy="320"
            r="62"
            fill="none"
            stroke={`url(#${gid})`}
            strokeWidth="7"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isOpen ? 1 : 0.6 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.circle
            cx="212"
            cy="320"
            r="62"
            fill="none"
            stroke={`url(#${gid})`}
            strokeWidth="7"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isOpen ? 1 : 0.6 }}
            transition={{ duration: 1.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          />
          <g transform="translate(212 252)">
            <path d="M -10 0 L -6 -8 L 6 -8 L 10 0 L 0 12 Z" fill="#ffffff" stroke={color} strokeWidth="1.2" />
            <path d="M -10 0 L 10 0 M -6 -8 L -2 0 L 0 12 M 6 -8 L 2 0" stroke={color} strokeWidth="0.7" fill="none" />
            <motion.path
              d="M 14 -18 L 15.5 -13 L 20 -12 L 15.5 -11 L 14 -6 L 12.5 -11 L 8 -12 L 12.5 -13 Z"
              fill="#fff6d5"
              animate={{ scale: [0.5, 1.3, 0.5], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
          </g>
        </motion.g>
      </Frame>
      <Twinkle color="#f1d98a" glow="rgba(232,200,110,0.9)" />
      <Drift
        count={6}
        opacity={0.55}
        render={() => <circle cx="12" cy="12" r="7" fill="none" stroke={color} strokeWidth="1.8" />}
      />
    </div>
  );
}

/* ==========================================================================
   WD010 — Veil Pengantin (flowing lace veil drapes + pearl swag)
   ========================================================================== */
function VeilOrnament({ color, softColor }) {
  const uid = useId().replace(/:/g, '');
  const pearlId = `pearl-${uid}`;
  const pearls = quadPoints([-10, 14], [180, 120], [370, 14], 26);
  const lace = [
    [52, 150], [40, 260], [30, 380], [22, 500],
  ];
  const drape = (
    <g>
      <path
        d="M -4 -4 L 130 -4 C 100 110, 80 250, 52 410 C 40 490, 20 570, -4 644 Z"
        fill="#ffffff"
        fillOpacity="0.55"
        stroke={softColor}
        strokeWidth="1"
      />
      <path d="M 130 -4 C 100 110, 80 250, 52 410 C 40 490, 20 570, -4 644" fill="none" stroke={color} strokeWidth="1.4" strokeDasharray="1 4" strokeLinecap="round" opacity="0.7" />
      <path d="M 120 -4 C 92 110, 72 250, 44 410 C 32 490, 14 570, -10 644" fill="none" stroke={softColor} strokeWidth="0.8" opacity="0.9" />
      <path d="M 60 -4 C 50 150, 40 300, 18 460" fill="none" stroke={softColor} strokeWidth="0.6" opacity="0.7" />
      {lace.map(([lx, ly]) => (
        <g key={`${lx}-${ly}`} transform={`translate(${lx} ${ly})`} opacity="0.75">
          {[0, 60, 120, 180, 240, 300].map((d) => (
            <circle key={d} cx={Math.cos((d * Math.PI) / 180) * 6} cy={Math.sin((d * Math.PI) / 180) * 6} r="2.2" fill="none" stroke={color} strokeWidth="0.6" />
          ))}
          <circle r="1.6" fill={color} />
        </g>
      ))}
    </g>
  );
  return (
    <div className="orn-layer" aria-hidden="true">
      <Wash background="radial-gradient(circle at 50% 0%, rgba(220,221,233,0.5) 0%, transparent 55%)" />
      <Frame>
        <defs>
          <radialGradient id={pearlId} cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="70%" stopColor="#efeef6" />
            <stop offset="100%" stopColor="#c9c9da" />
          </radialGradient>
        </defs>
        <motion.g
          animate={{ rotate: [-1.4, 1.6, -1.4], scaleX: [1, 1.03, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: 0, originY: 0 }}
        >
          {drape}
        </motion.g>
        <motion.g
          animate={{ rotate: [1.4, -1.6, 1.4], scaleX: [1, 1.03, 1] }}
          transition={{ duration: 7, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: 1, originY: 0 }}
        >
          <g transform="translate(360 0) scale(-1 1)">{drape}</g>
        </motion.g>
        <motion.g
          animate={{ rotate: [-1, 1, -1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: 0.5, originY: 0 }}
        >
          <path d="M -10 14 Q 180 120 370 14" fill="none" stroke={softColor} strokeWidth="0.8" />
          {pearls.map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r={i % 2 ? 3 : 4} fill={`url(#${pearlId})`} stroke="#c3c3d6" strokeWidth="0.4" />
          ))}
          <g transform="translate(180 67)">
            <circle r="7" fill={`url(#${pearlId})`} stroke={color} strokeWidth="0.6" />
            <path d="M0 7 L0 22" stroke={softColor} strokeWidth="0.8" />
            <circle cy="25" r="3.6" fill={`url(#${pearlId})`} stroke="#c3c3d6" strokeWidth="0.4" />
          </g>
        </motion.g>
      </Frame>
      <Drift
        count={7}
        opacity={0.8}
        render={() => <circle cx="12" cy="12" r="5" fill="#ffffff" stroke={softColor} strokeWidth="1.4" />}
      />
      <Twinkle color="#ffffff" glow="rgba(160,160,200,0.8)" count={8} />
    </div>
  );
}

/* ==========================================================================
   WD011 — Klasik Vintaj (filigree scrolls + damask watermark)
   ========================================================================== */
function VintageOrnament({ color, softColor, isOpen }) {
  const scrolls = [
    'M 16 130 C 16 66, 42 34, 92 24 C 122 18, 142 30, 134 46 C 128 58, 110 54, 112 42',
    'M 24 160 C 30 104, 52 76, 92 64 C 112 58, 120 74, 106 80 C 98 84, 90 76, 96 70',
    'M 130 16 C 160 16, 178 28, 180 42 C 182 54, 168 58, 164 48',
    'M 16 190 C 26 200, 26 214, 16 222 C 8 228, 2 220, 8 214',
  ];
  return (
    <div className="orn-layer" aria-hidden="true">
      <Wash background="radial-gradient(circle at 50% 50%, rgba(212,180,131,0.25) 0%, transparent 62%)" />
      <Frame>
        <rect x="14" y="14" width="332" height="612" fill="none" stroke={color} strokeWidth="1.2" opacity="0.7" />
        <rect x="21" y="21" width="318" height="598" fill="none" stroke={softColor} strokeWidth="0.9" />
        <Corners sway={0.8} dur={8}>
          <g>
            {scrolls.map((d, i) => (
              <motion.path
                key={i}
                d={d}
                fill="none"
                stroke={i % 2 ? softColor : color}
                strokeWidth={i % 2 ? 1.1 : 1.5}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: isOpen ? 1 : 0.7 }}
                transition={{ duration: 1.6, delay: 0.15 * i, ease: 'easeOut' }}
              />
            ))}
            <g transform="translate(36 36)">
              {[0, 72, 144, 216, 288].map((d) => (
                <path key={d} transform={`rotate(${d})`} d="M0 0 C -5 -5, -5 -12, 0 -14 C 5 -12, 5 -5, 0 0 Z" fill={softColor} stroke={color} strokeWidth="0.7" />
              ))}
              <circle r="3" fill={color} />
            </g>
          </g>
        </Corners>
        <motion.g
          animate={{ opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <path d="M180 230 C 162 266, 162 300, 180 336 C 198 300, 198 266, 180 230 Z" fill={color} />
          <path d="M180 326 C 146 330, 132 296, 150 278 C 162 266, 178 282, 168 294" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <path d="M180 326 C 214 330, 228 296, 210 278 C 198 266, 182 282, 192 294" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <rect x="150" y="334" width="60" height="9" rx="4" fill={color} />
          <path d="M180 343 C 170 366, 172 384, 180 400 C 188 384, 190 366, 180 343 Z" fill={color} />
        </motion.g>
      </Frame>
      <Twinkle color={softColor} glow="rgba(212,180,131,0.8)" count={8} />
    </div>
  );
}

/* ==========================================================================
   WD012 — Songket Diraja (woven diamond bands + gold shimmer + bunga tabur)
   ========================================================================== */
function SongketBand({ color, soft }) {
  const items = [];
  for (let i = 0; i < 13; i += 1) {
    const x = i * 30;
    items.push(
      <g key={i}>
        <path d={`M${x} 6 L${x + 14} 20 L${x} 34 L${x - 14} 20 Z`} fill="none" stroke={soft} strokeWidth="1.3" />
        <path d={`M${x} 13 L${x + 7} 20 L${x} 27 L${x - 7} 20 Z`} fill={soft} />
        <circle cx={x + 15} cy="20" r="1.6" fill={soft} />
      </g>
    );
  }
  return (
    <g>
      <rect x="0" y="0" width="360" height="40" fill={color} opacity="0.12" />
      <path d="M0 2 L360 2 M0 38 L360 38" stroke={soft} strokeWidth="1.2" />
      {items}
    </g>
  );
}

function BungaTabur({ x, y, s = 1, fill }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
        <ellipse key={d} cx="0" cy="-5" rx="1.8" ry="4.2" transform={`rotate(${d})`} fill={fill} />
      ))}
      <circle r="1.8" fill="#fff4d0" />
    </g>
  );
}

function SongketOrnament({ color, softColor }) {
  const uid = useId().replace(/:/g, '');
  const gid = `songket-shimmer-${uid}`;
  const tabur = [
    [70, 120], [290, 140], [120, 230], [250, 260], [60, 360], [300, 380], [150, 470], [230, 520], [90, 560], [180, 170],
  ];
  const sideDiamonds = [];
  for (let yy = 80; yy <= 560; yy += 28) {
    sideDiamonds.push(yy);
  }
  return (
    <div className="orn-layer" aria-hidden="true">
      <Wash background="radial-gradient(circle at 50% 50%, rgba(217,178,95,0.2) 0%, transparent 60%)" />
      <Frame>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fff6d6" stopOpacity="0" />
            <stop offset="50%" stopColor="#fff6d6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fff6d6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g transform="translate(0 14)">
          <SongketBand color={color} soft={softColor} />
        </g>
        <g transform="translate(0 586)">
          <SongketBand color={color} soft={softColor} />
        </g>
        <motion.rect
          x="-120"
          y="14"
          width="120"
          height="40"
          fill={`url(#${gid})`}
          animate={{ x: [-120, 480] }}
          transition={{ duration: 3.6, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
        />
        <motion.rect
          x="-120"
          y="586"
          width="120"
          height="40"
          fill={`url(#${gid})`}
          animate={{ x: [480, -120] }}
          transition={{ duration: 3.6, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
        />
        {sideDiamonds.map((yy) => (
          <g key={yy} opacity="0.65">
            <path d={`M16 ${yy - 7} L23 ${yy} L16 ${yy + 7} L9 ${yy} Z`} fill={softColor} />
            <path d={`M344 ${yy - 7} L351 ${yy} L344 ${yy + 7} L337 ${yy} Z`} fill={softColor} />
          </g>
        ))}
        {tabur.map(([tx, ty], i) => (
          <motion.g
            key={i}
            animate={{ opacity: [0.25, 0.75, 0.25], scale: [0.85, 1.1, 0.85] }}
            transition={{ duration: 3.6 + (i % 4) * 0.5, delay: i * 0.35, repeat: Infinity }}
            style={{ originX: 0.5, originY: 0.5 }}
          >
            <BungaTabur x={tx} y={ty} s={1.3} fill={softColor} />
          </motion.g>
        ))}
      </Frame>
    </div>
  );
}

/* ==========================================================================
   WD013 — Bunga Raya (hibiscus clusters + falling red petals)
   ========================================================================== */
function HibiscusOrnament({ color, softColor }) {
  const corner = (
    <g>
      <path d="M -6 200 C 24 150, 40 100, 70 60 C 90 36, 120 26, 150 22" fill="none" stroke="#3f6e46" strokeWidth="1.5" />
      <Leaf x={22} y={160} rot={36} len={58} width={16} fill="#4f8a58" stroke="#2f5a36" />
      <Leaf x={40} y={110} rot={-30} len={52} width={15} fill="#6aa271" stroke="#2f5a36" />
      <Leaf x={110} y={30} rot={80} len={46} width={13} fill="#5b9563" stroke="#2f5a36" />
      <Leaf x={150} y={22} rot={110} len={36} width={10} fill="#78ad7e" stroke="#2f5a36" />
      <HibiscusBloom x={56} y={62} s={1.05} rot={-15} petal={color} />
      <HibiscusBloom x={128} y={40} s={0.6} rot={20} petal="#e2566b" />
      <g transform="translate(26 132) rotate(-30)">
        <path d="M0 0 C -6 -8, -5 -20, 0 -26 C 5 -20, 6 -8, 0 0 Z" fill={color} />
        <path d="M-4 0 L4 0 L0 6 Z" fill="#3f6e46" />
      </g>
    </g>
  );
  return (
    <div className="orn-layer" aria-hidden="true">
      <Wash background="radial-gradient(circle at 12% 10%, rgba(243,168,175,0.34) 0%, transparent 46%), radial-gradient(circle at 88% 90%, rgba(120,173,126,0.22) 0%, transparent 48%)" />
      <Frame>
        <rect x="16" y="16" width="328" height="608" rx="16" fill="none" stroke={softColor} strokeWidth="1.1" />
        <Corners>{corner}</Corners>
      </Frame>
      <Drift
        render={() => (
          <path d="M12 2 C 19 6, 21 14, 15 21 C 12 23, 9 22, 7 19 C 3 13, 5 5, 12 2 Z" fill={color} fillOpacity="0.85" />
        )}
      />
    </div>
  );
}

/* ==========================================================================
   WD014 — Melur Kasih (hanging jasmine garlands + vines)
   ========================================================================== */
function JasmineSwag({ x0, x1, sag, color, delay }) {
  const pts = quadPoints([x0, 0], [(x0 + x1) / 2, sag * 2], [x1, 0], 12);
  return (
    <motion.g
      animate={{ rotate: [-1.6, 1.6, -1.6] }}
      transition={{ duration: 5 + delay, delay, repeat: Infinity, ease: 'easeInOut' }}
      style={{ originX: 0.5, originY: 0 }}
    >
      <path d={`M${x0} 0 Q ${(x0 + x1) / 2} ${sag * 2} ${x1} 0`} fill="none" stroke={color} strokeWidth="0.8" />
      {pts.map(([px, py], i) =>
        i % 3 === 1 ? (
          <ellipse key={i} cx={px} cy={py} rx="2.4" ry="4.2" fill="#fbfdf6" stroke="#c4d4b4" strokeWidth="0.5" />
        ) : (
          <JasmineFlower key={i} x={px} y={py} s={0.75} rot={i * 23} />
        )
      )}
    </motion.g>
  );
}

function JasmineStrand({ x, len, color, delay }) {
  const count = Math.floor(len / 14);
  return (
    <motion.g
      animate={{ rotate: [-3, 3, -3] }}
      transition={{ duration: 4.2 + delay, delay, repeat: Infinity, ease: 'easeInOut' }}
      style={{ originX: 0.5, originY: 0 }}
    >
      <path d={`M${x} 0 L${x} ${len}`} stroke={color} strokeWidth="0.8" />
      {Array.from({ length: count }).map((_, i) => (
        <JasmineFlower key={i} x={x} y={10 + i * 14} s={0.7} rot={i * 37} />
      ))}
      <g transform={`translate(${x} ${len + 8})`}>
        <path d="M0 -6 C -6 -2, -6 6, 0 9 C 6 6, 6 -2, 0 -6 Z" fill="#c0263d" />
        <path d="M-3 -6 L0 -10 L3 -6" fill="#4f7a5a" />
      </g>
    </motion.g>
  );
}

function JasmineOrnament({ color, softColor }) {
  const vine = (
    <g>
      <path d="M -6 170 C 30 140, 50 100, 60 50 C 66 24, 90 8, 120 4" fill="none" stroke={color} strokeWidth="1.2" />
      <Leaf x={24} y={146} rot={40} len={30} width={8} fill="#8fb38f" stroke={color} />
      <Leaf x={52} y={96} rot={-20} len={28} width={7} fill="#a9c8a4" stroke={color} />
      <Leaf x={70} y={34} rot={60} len={26} width={7} fill="#8fb38f" stroke={color} />
      <JasmineFlower x={40} y={124} s={1.2} />
      <JasmineFlower x={60} y={70} s={1.1} rot={20} />
      <JasmineFlower x={96} y={14} s={1} rot={40} />
      <JasmineFlower x={24} y={170} s={0.9} rot={10} />
    </g>
  );
  return (
    <div className="orn-layer" aria-hidden="true">
      <Wash background="radial-gradient(circle at 50% 0%, rgba(215,228,204,0.5) 0%, transparent 50%), radial-gradient(circle at 50% 100%, rgba(215,228,204,0.4) 0%, transparent 45%)" />
      <Frame>
        <rect x="16" y="16" width="328" height="608" rx="14" fill="none" stroke={softColor} strokeWidth="1.2" />
        <JasmineSwag x0={-6} x1={124} sag={34} color={color} delay={0} />
        <JasmineSwag x0={118} x1={242} sag={40} color={color} delay={0.6} />
        <JasmineSwag x0={236} x1={366} sag={34} color={color} delay={1.1} />
        <JasmineStrand x={122} len={96} color={color} delay={0.3} />
        <JasmineStrand x={238} len={96} color={color} delay={0.9} />
        <JasmineStrand x={20} len={140} color={color} delay={1.4} />
        <JasmineStrand x={340} len={140} color={color} delay={0.2} />
        <Corners which={['bl', 'br']}>{vine}</Corners>
      </Frame>
      <Drift
        count={7}
        render={() => (
          <g transform="translate(12 12)">
            <JasmineFlower x={0} y={0} s={0.85} />
          </g>
        )}
      />
    </div>
  );
}

/* ==========================================================================
   WD015 — Rustic Kraf (baby's breath, eucalyptus, twine bow)
   ========================================================================== */
const GYPS_TIPS = [
  [22, -64], [42, -58], [58, -38], [8, -80], [66, -14], [32, -82], [52, -70],
];

function Gyps({ x, y, s = 1, rot = 0, stem = '#9a8a6a' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {GYPS_TIPS.map(([tx, ty], i) => (
        <g key={i}>
          <path d={`M0 0 Q ${tx * 0.3} ${ty * 0.6} ${tx} ${ty}`} fill="none" stroke={stem} strokeWidth="0.7" />
          {[0, 60, 120, 180, 240, 300].map((d) => (
            <circle
              key={d}
              cx={tx + Math.cos((d * Math.PI) / 180) * 4}
              cy={ty + Math.sin((d * Math.PI) / 180) * 4}
              r={1.7 + ((i + d) % 3) * 0.35}
              fill="#ffffff"
              stroke="#d9cdb8"
              strokeWidth="0.4"
            />
          ))}
          <circle cx={tx * 0.55} cy={ty * 0.62} r="1.5" fill="#ffffff" stroke="#d9cdb8" strokeWidth="0.4" />
        </g>
      ))}
    </g>
  );
}

function RusticOrnament({ color, softColor }) {
  const corner = (
    <g>
      <path d="M -6 190 C 20 140, 36 90, 70 40" fill="none" stroke="#8a9a88" strokeWidth="1.3" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const t = i / 5;
        const px = -6 + 76 * t;
        const py = 190 - 150 * t;
        return (
          <g key={i}>
            <circle cx={px - 9} cy={py} r="7" fill="#b9c6b7" stroke="#7e907c" strokeWidth="0.5" />
            <circle cx={px + 8} cy={py - 5} r="6" fill="#cdd7cb" stroke="#7e907c" strokeWidth="0.5" />
          </g>
        );
      })}
      <Gyps x={30} y={150} s={1.15} rot={20} />
      <Gyps x={70} y={70} s={0.9} rot={40} />
      <Gyps x={10} y={90} s={0.75} rot={-5} />
    </g>
  );
  return (
    <div className="orn-layer" aria-hidden="true">
      <Wash background="radial-gradient(circle at 50% 50%, rgba(227,211,191,0.35) 0%, transparent 65%)" />
      <Frame>
        <rect x="16" y="16" width="328" height="608" fill="none" stroke={softColor} strokeWidth="1.3" strokeDasharray="6 4" />
        <Corners>{corner}</Corners>
        <motion.g
          animate={{ rotate: [-2, 2, -2] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: 0.5, originY: 0.3 }}
        >
          <path d="M 60 20 Q 180 46 300 20" fill="none" stroke={color} strokeWidth="1.6" />
          <g transform="translate(180 36)" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round">
            <path d="M0 0 C -18 -16, -34 -6, -20 4 C -12 10, -4 4, 0 0" />
            <path d="M0 0 C 18 -16, 34 -6, 20 4 C 12 10, 4 4, 0 0" />
            <path d="M0 0 C -4 14, -10 24, -16 34" />
            <path d="M0 0 C 4 14, 10 24, 14 36" />
            <circle r="3" fill={color} />
          </g>
        </motion.g>
      </Frame>
      <Drift
        count={8}
        opacity={0.85}
        render={() => <circle cx="12" cy="12" r="4.2" fill="#ffffff" stroke="#d9cdb8" strokeWidth="1" />}
      />
    </div>
  );
}

/* ==========================================================================
   WD016 — Merpati Cinta (flying doves, drifting clouds, rising hearts)
   ========================================================================== */
function Cloud({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#ffffff" opacity="0.85">
      <ellipse cx="0" cy="0" rx="26" ry="11" />
      <ellipse cx="-16" cy="2" rx="16" ry="9" />
      <ellipse cx="18" cy="3" rx="18" ry="9" />
      <ellipse cx="2" cy="-8" rx="14" ry="10" />
    </g>
  );
}

function DovesOrnament({ color, softColor }) {
  return (
    <div className="orn-layer" aria-hidden="true">
      <Wash background="linear-gradient(180deg, rgba(205,220,236,0.55) 0%, transparent 38%, transparent 70%, rgba(205,220,236,0.4) 100%)" />
      <Frame>
        <rect x="16" y="16" width="328" height="608" rx="18" fill="none" stroke={softColor} strokeWidth="1.1" />
        <motion.g animate={{ x: [0, 30, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}>
          <Cloud x={70} y={70} s={1.1} />
          <Cloud x={300} y={190} s={0.9} />
          <Cloud x={50} y={560} s={1} />
        </motion.g>
        <motion.g animate={{ x: [0, -26, 0] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}>
          <Cloud x={250} y={50} s={0.8} />
          <Cloud x={300} y={590} s={1.1} />
        </motion.g>
        <motion.g
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <g transform="translate(58 128) scale(0.95)">
            <Dove stroke={color} />
          </g>
        </motion.g>
        <motion.g
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3.4, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <g transform="translate(302 146) scale(-0.95 0.95)">
            <Dove stroke={color} flapDelay={0.3} />
          </g>
        </motion.g>
        <motion.g
          animate={{ x: [-90, 460], y: [0, -30, 10, -20] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <g transform="translate(0 480) scale(0.55)">
            <Dove stroke={color} flapDelay={0.2} />
          </g>
        </motion.g>
        <g transform="translate(180 120)" opacity="0.6">
          <path d="M-46 0 C -30 -12, -14 -12, 0 0 C 14 -12, 30 -12, 46 0" fill="none" stroke={color} strokeWidth="1" strokeDasharray="2 4" />
        </g>
      </Frame>
      <Drift
        rising
        count={8}
        opacity={0.7}
        render={() => (
          <path d="M12 21 C 4 15, 1 10, 4 6 C 7 2, 11 4, 12 7 C 13 4, 17 2, 20 6 C 23 10, 20 15, 12 21 Z" fill={softColor} stroke={color} strokeWidth="0.8" />
        )}
      />
    </div>
  );
}

/* ==========================================================================
   WD017 — Lavender Impian (swaying lavender bundles)
   ========================================================================== */
function LavenderOrnament({ color, softColor }) {
  const bundle = (
    <g>
      {[22, 36, 50, 64, 78].map((r, i) => (
        <LavenderSprig key={r} x={6} y={186} len={150 - i * 10} rot={r} />
      ))}
      <path d="M -2 176 C 10 170, 20 176, 14 186 C 8 194, -4 190, -2 176 Z" fill={color} opacity="0.85" />
      <path d="M 12 184 C 22 196, 26 208, 22 222" fill="none" stroke={color} strokeWidth="1.4" />
      <path d="M 8 186 C 6 200, 0 212, -6 220" fill="none" stroke={color} strokeWidth="1.4" />
    </g>
  );
  return (
    <div className="orn-layer" aria-hidden="true">
      <Wash background="radial-gradient(circle at 12% 12%, rgba(216,207,236,0.5) 0%, transparent 46%), radial-gradient(circle at 88% 88%, rgba(216,207,236,0.45) 0%, transparent 48%)" />
      <Frame>
        <rect x="16" y="16" width="328" height="608" rx="16" fill="none" stroke={softColor} strokeWidth="1.1" />
        <Corners sway={2.6} dur={5.6}>{bundle}</Corners>
      </Frame>
      <Drift
        render={() => <ellipse cx="12" cy="12" rx="3.4" ry="6" fill="#a896d8" stroke={color} strokeWidth="0.7" />}
      />
    </div>
  );
}

/* ==========================================================================
   WD018 — Senja Pantai (sunset glow, rolling waves, palm fronds, shells, gulls)
   ========================================================================== */
function PalmFrond({ x, y, rot = 0, s = 1, color = '#4f8a6a' }) {
  const pts = quadPoints([0, 0], [70, 30], [140, 46], 12);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 Q 70 30 140 46" fill="none" stroke="#6b5a3e" strokeWidth="2" />
      {pts.slice(1).map(([px, py], i) => {
        const len = 30 - i * 1.6;
        return (
          <g key={i}>
            <path d={`M${px} ${py} q 4 ${len * 0.6} -6 ${len}`} stroke={color} strokeWidth="2.6" fill="none" strokeLinecap="round" />
            <path d={`M${px} ${py} q 8 ${-len * 0.5} 2 ${-len * 0.9}`} stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.85" />
          </g>
        );
      })}
    </g>
  );
}

function wavePath(baseY, amp = 10) {
  let d = `M0 ${baseY}`;
  for (let i = 0; i < 8; i += 1) {
    const x = i * 90;
    d += ` Q ${x + 45} ${baseY - amp} ${x + 90} ${baseY}`;
  }
  return `${d} V 660 H 0 Z`;
}

function BeachOrnament({ color, softColor }) {
  const uid = useId().replace(/:/g, '');
  const sunId = `sun-${uid}`;
  return (
    <div className="orn-layer" aria-hidden="true">
      <Wash background="linear-gradient(180deg, rgba(253,214,180,0.55) 0%, transparent 38%, transparent 62%, rgba(162,214,222,0.5) 100%)" />
      <Frame>
        <defs>
          <radialGradient id={sunId}>
            <stop offset="0%" stopColor="#ffe3a3" />
            <stop offset="60%" stopColor="#f7b27a" />
            <stop offset="100%" stopColor="#f7b27a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <motion.circle
          cx="180"
          cy="96"
          r="70"
          fill={`url(#${sunId})`}
          animate={{ scale: [1, 1.07, 1], opacity: [0.55, 0.75, 0.55] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: 0.5, originY: 0.5 }}
        />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${120 + i * 10} ${118 + i * 8} L${240 - i * 10} ${118 + i * 8}`} stroke="#fbe2c4" strokeWidth="2.2" opacity="0.8" />
        ))}
        <Corners which={['tl', 'tr']} sway={3} dur={5}>
          <g>
            <PalmFrond x={-10} y={-6} rot={14} />
            <PalmFrond x={-10} y={10} rot={48} s={0.85} color="#64a07c" />
          </g>
        </Corners>
        {[0, 1, 2].map((i) => (
          <motion.path
            key={`gull-${i}`}
            d="M0 0 Q 6 -6 12 0 Q 18 -6 24 0"
            fill="none"
            stroke="#6d6d78"
            strokeWidth="1.3"
            strokeLinecap="round"
            initial={{ x: -40, y: 170 + i * 26 }}
            animate={{ x: [-40, 400], y: [170 + i * 26, 150 + i * 26, 175 + i * 26] }}
            transition={{ duration: 16 + i * 4, delay: i * 3, repeat: Infinity, ease: 'linear' }}
          />
        ))}
        <motion.path
          d={wavePath(560, 10)}
          fill="#a7d8de"
          opacity="0.45"
          animate={{ x: [0, -180] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d={wavePath(580, 8)}
          fill="#7cc4cf"
          opacity="0.4"
          animate={{ x: [-180, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d={wavePath(602, 7)}
          fill="#f8e7cf"
          opacity="0.9"
          animate={{ x: [0, -180] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        />
        <g transform="translate(46 616)">
          <path d="M0 -14 L4 -4 L14 -3 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -3 L-4 -4 Z" fill={color} opacity="0.85" />
        </g>
        <g transform="translate(316 618)">
          <path d="M-14 6 C -14 -10, 14 -10, 14 6 Z" fill={softColor} stroke={color} strokeWidth="0.8" />
          {[-10, -5, 0, 5, 10].map((dx) => (
            <path key={dx} d={`M0 6 L${dx} -6`} stroke={color} strokeWidth="0.7" />
          ))}
        </g>
      </Frame>
    </div>
  );
}

/* ==========================================================================
   WD019 — Malam Berbintang (crescent moon, twinkling stars, shooting star)
   ========================================================================== */
const TINY_STARS = [
  [30, 60], [70, 34], [120, 80], [150, 30], [210, 60], [40, 200], [330, 230], [300, 300],
  [24, 330], [60, 420], [320, 420], [280, 500], [90, 520], [200, 580], [330, 600], [40, 600],
  [170, 230], [250, 360], [110, 300], [220, 470],
];

function CelestialOrnament({ color, softColor }) {
  const uid = useId().replace(/:/g, '');
  const glowId = `moon-glow-${uid}`;
  const tailId = `tail-${uid}`;
  return (
    <div className="orn-layer" aria-hidden="true">
      <Wash background="radial-gradient(circle at 80% 12%, rgba(216,194,122,0.3) 0%, transparent 40%), radial-gradient(circle at 20% 90%, rgba(43,58,103,0.14) 0%, transparent 50%)" />
      <Frame>
        <defs>
          <radialGradient id={glowId}>
            <stop offset="0%" stopColor="#fff3c4" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fff3c4" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={tailId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={softColor} stopOpacity="0" />
            <stop offset="100%" stopColor="#fff8dc" stopOpacity="1" />
          </linearGradient>
        </defs>
        <rect x="16" y="16" width="328" height="608" rx="14" fill="none" stroke={softColor} strokeWidth="1" opacity="0.8" />
        {TINY_STARS.map(([sx, sy], i) => (
          <circle key={i} cx={sx} cy={sy} r={i % 3 === 0 ? 1.6 : 1} fill={i % 2 ? softColor : color} opacity="0.6" />
        ))}
        <motion.circle
          cx="290"
          cy="92"
          r="62"
          fill={`url(#${glowId})`}
          animate={{ scale: [1, 1.12, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: 0.5, originY: 0.5 }}
        />
        <motion.g
          animate={{ rotate: [-4, 4, -4] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: 0.5, originY: 0.5 }}
        >
          <path d="M 290 58 A 34 34 0 1 0 290 126 A 26 26 0 1 1 290 58 Z" transform="rotate(-20 290 92)" fill={softColor} stroke={color} strokeWidth="0.8" />
        </motion.g>
        {[40, 78, 116, 154].map((sx, i) => (
          <motion.g
            key={sx}
            animate={{ rotate: [-4, 4, -4] }}
            transition={{ duration: 4 + i * 0.6, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: 0.5, originY: 0 }}
          >
            <path d={`M${sx} 0 L${sx} ${40 + (i % 2) * 34}`} stroke={softColor} strokeWidth="0.8" />
            <path
              d="M0 -7 L2 -2 L7 -2 L3 1.5 L4.5 7 L0 3.5 L-4.5 7 L-3 1.5 L-7 -2 L-2 -2 Z"
              transform={`translate(${sx} ${48 + (i % 2) * 34})`}
              fill={softColor}
              stroke={color}
              strokeWidth="0.5"
            />
          </motion.g>
        ))}
        <motion.path
          d="M 40 470 L 90 440 L 140 456 L 180 420 L 220 436"
          fill="none"
          stroke={color}
          strokeWidth="0.8"
          strokeDasharray="2 3"
          opacity="0.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, ease: 'easeOut' }}
        />
        <motion.g
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{ x: [0, -240], y: [0, 150], opacity: [0, 1, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 5, ease: 'easeOut' }}
        >
          <rect x="300" y="160" width="70" height="2" rx="1" fill={`url(#${tailId})`} transform="rotate(-32 300 160)" />
        </motion.g>
      </Frame>
      <Twinkle color={softColor} glow="rgba(238,220,158,0.9)" />
    </div>
  );
}

/* ==========================================================================
   WD020 — Sakura Mekar (blossoming branches + falling petals)
   ========================================================================== */
function SakuraOrnament({ color, softColor }) {
  const branch = (
    <g>
      <path d="M -10 34 C 40 44, 90 34, 150 64 C 180 78, 202 74, 236 62" fill="none" stroke="#6b4a3e" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 70 40 C 80 64, 100 80, 124 94" fill="none" stroke="#6b4a3e" strokeWidth="2" strokeLinecap="round" />
      <path d="M 150 64 C 160 44, 176 32, 194 26" fill="none" stroke="#6b4a3e" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 20 38 C 26 60, 30 80, 26 104" fill="none" stroke="#6b4a3e" strokeWidth="1.6" strokeLinecap="round" />
      {[
        [34, 40, 1.1], [62, 30, 0.9], [96, 50, 1], [124, 94, 1.05], [110, 76, 0.75], [150, 64, 1.1],
        [194, 26, 0.9], [180, 70, 0.8], [232, 62, 0.95], [26, 104, 0.9], [28, 74, 0.7], [210, 50, 0.6],
      ].map(([bx, by, bs], i) => (
        <SakuraFlower key={i} x={bx} y={by} s={bs} rot={i * 29} />
      ))}
      {[[80, 36], [140, 54], [166, 40], [220, 70], [100, 64]].map(([bx, by], i) => (
        <circle key={`bud${i}`} cx={bx} cy={by} r="3" fill={color} opacity="0.8" />
      ))}
    </g>
  );
  return (
    <div className="orn-layer" aria-hidden="true">
      <Wash background="radial-gradient(circle at 18% 8%, rgba(246,203,216,0.5) 0%, transparent 46%), radial-gradient(circle at 82% 92%, rgba(246,203,216,0.45) 0%, transparent 48%)" />
      <Frame>
        <rect x="16" y="16" width="328" height="608" rx="18" fill="none" stroke={softColor} strokeWidth="1.1" />
        <Corners which={['tl', 'br']} sway={1.6} dur={7}>{branch}</Corners>
        <Corners which={['tr', 'bl']} sway={1.4} dur={7.5}>
          <g transform="scale(0.55)">{branch}</g>
        </Corners>
      </Frame>
      <Drift
        render={() => (
          <path d="M12 22 C 5 16, 3 8, 7.5 3 L 12 6.5 L 16.5 3 C 21 8, 19 16, 12 22 Z" fill="#f8c9d6" stroke={color} strokeWidth="0.7" />
        )}
      />
    </div>
  );
}

/* ==========================================================================
   Exports
   ========================================================================== */
export const EXTRA_ORNAMENTS = {
  WD007: LilyOrnament,
  WD008: BatikOrnament,
  WD009: RingsOrnament,
  WD010: VeilOrnament,
  WD011: VintageOrnament,
  WD012: SongketOrnament,
  WD013: HibiscusOrnament,
  WD014: JasmineOrnament,
  WD015: RusticOrnament,
  WD016: DovesOrnament,
  WD017: LavenderOrnament,
  WD018: BeachOrnament,
  WD019: CelestialOrnament,
  WD020: SakuraOrnament,
};

/**
 * Static (non-animated) mini theme icon for HomePage phone thumbnails.
 * Returns null for templates without a dedicated mini icon.
 */
export function MiniThemeIcon({ templateId, accent, accentLight }) {
  let art = null;
  switch (templateId) {
    case 'WD007':
      art = <LilyBloom x={30} y={11} s={0.22} edge={accentLight} vein={accent} />;
      break;
    case 'WD008':
      art = (
        <g>
          <path d="M30 2 L38 10 L30 18 L22 10 Z" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="0.1 2.4" strokeLinecap="round" />
          <circle cx="30" cy="10" r="2.6" fill={accent} />
          <path d="M8 16 L14 6 L20 16 M40 16 L46 6 L52 16" fill="none" stroke={accentLight} strokeWidth="1" />
        </g>
      );
      break;
    case 'WD009':
      art = (
        <g fill="none" stroke={accent} strokeWidth="1.4">
          <circle cx="26" cy="11" r="6.5" />
          <circle cx="34" cy="11" r="6.5" />
          <path d="M34 2 L36 4.5 L34 6 L32 4.5 Z" fill="#fff" />
        </g>
      );
      break;
    case 'WD010':
      art = (
        <g>
          <path d="M6 2 Q 30 18 54 2" fill="none" stroke={accentLight} strokeWidth="1" />
          {quadPoints([6, 2], [30, 18], [54, 2], 8).map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r="1.5" fill="#fff" stroke={accent} strokeWidth="0.5" />
          ))}
        </g>
      );
      break;
    case 'WD011':
      art = (
        <g fill="none" stroke={accent} strokeWidth="1" strokeLinecap="round">
          <path d="M8 14 C 10 4, 20 4, 22 9 C 23 13, 18 14, 18 10" />
          <path d="M52 14 C 50 4, 40 4, 38 9 C 37 13, 42 14, 42 10" />
          <path d="M30 3 L33 10 L30 17 L27 10 Z" fill={accentLight} />
        </g>
      );
      break;
    case 'WD012':
      art = (
        <g>
          {[14, 30, 46].map((cx) => (
            <g key={cx}>
              <path d={`M${cx} 3 L${cx + 7} 10 L${cx} 17 L${cx - 7} 10 Z`} fill="none" stroke={accent} strokeWidth="1" />
              <path d={`M${cx} 7 L${cx + 3} 10 L${cx} 13 L${cx - 3} 10 Z`} fill={accentLight} />
            </g>
          ))}
        </g>
      );
      break;
    case 'WD013':
      art = <HibiscusBloom x={30} y={11} s={0.22} petal={accent} />;
      break;
    case 'WD014':
      art = (
        <g>
          <path d="M6 4 Q 30 18 54 4" fill="none" stroke={accent} strokeWidth="0.6" />
          <JasmineFlower x={18} y={10} s={0.55} />
          <JasmineFlower x={30} y={12} s={0.65} />
          <JasmineFlower x={42} y={10} s={0.55} />
        </g>
      );
      break;
    case 'WD015':
      art = <Gyps x={30} y={19} s={0.2} />;
      break;
    case 'WD016':
      art = (
        <g transform="translate(18 14) scale(0.32)">
          <path d="M0 0 C 10 -8, 30 -10, 44 -4 C 50 -2, 55 -4, 60 -9 C 59 -2, 54 2, 48 4 C 40 10, 20 12, 6 8 L -12 15 L -7 4 Z" fill="#fff" stroke={accent} strokeWidth="2.4" />
          <path d="M16 -3 C 18 -28, 34 -44, 54 -48 C 46 -32, 38 -16, 30 -2 Z" fill="#fff" stroke={accent} strokeWidth="2.4" />
        </g>
      );
      break;
    case 'WD017':
      art = <LavenderSprig x={10} y={10} len={42} rot={90} s={1} />;
      break;
    case 'WD018':
      art = (
        <g>
          <path d="M22 12 A 8 8 0 0 1 38 12 Z" fill={accentLight} />
          <path d="M8 15 Q 15 11 22 15 T 36 15 T 52 15" fill="none" stroke="#7cc4cf" strokeWidth="1.4" />
        </g>
      );
      break;
    case 'WD019':
      art = (
        <g>
          <path d="M 26 2 A 8 8 0 1 0 26 18 A 6 6 0 1 1 26 2 Z" fill={accentLight} stroke={accent} strokeWidth="0.5" />
          <path d="M38 5 L39 8 L42 9 L39 10 L38 13 L37 10 L34 9 L37 8 Z" fill={accentLight} />
        </g>
      );
      break;
    case 'WD020':
      art = <SakuraFlower x={30} y={10} s={0.45} />;
      break;
    default:
      return null;
  }
  return (
    <svg viewBox="0 0 60 20" className="jk-mini-orn-svg" aria-hidden="true">
      {art}
    </svg>
  );
}
