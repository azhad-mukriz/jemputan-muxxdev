import React from 'react';

export function OrnamentDivider({ direction = 'down' }) {
  return (
    <div className={`kk-divider ${direction === 'up' ? 'kk-divider-up' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 220 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 12H84M136 12H208"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.7"
        />
        <circle cx="10" cy="12" r="1.5" fill="currentColor" opacity="0.7" />
        <circle cx="210" cy="12" r="1.5" fill="currentColor" opacity="0.7" />
        <path
          d="M84 12C90 12 94 7 99 7C104 7 107 10 110 14C113 10 116 7 121 7C126 7 130 12 136 12"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M95 12C100 12 104 16 110 19C116 16 120 12 125 12"
          stroke="currentColor"
          strokeWidth="0.85"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path
          d="M110 4L112.5 9.5L110 12L107.5 9.5L110 4Z"
          fill="currentColor"
          opacity="0.85"
        />
        <circle cx="89" cy="12" r="1.3" fill="currentColor" opacity="0.6" />
        <circle cx="131" cy="12" r="1.3" fill="currentColor" opacity="0.6" />
      </svg>
    </div>
  );
}

function RoseCluster({ x, y, scale = 1, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Soft watercolor halo */}
      <circle cx="0" cy="0" r="34" fill="url(#blushWash)" opacity="0.55" />
      {/* Sage leaves behind */}
      <ellipse cx="-26" cy="-14" rx="18" ry="8" transform="rotate(-35 -26 -14)" fill="#8c9a72" opacity="0.78" />
      <ellipse cx="28" cy="-8" rx="19" ry="7.5" transform="rotate(25 28 -8)" fill="#7d8d64" opacity="0.75" />
      <ellipse cx="-22" cy="18" rx="17" ry="7" transform="rotate(30 -22 18)" fill="#9aa782" opacity="0.72" />
      <ellipse cx="22" cy="22" rx="16" ry="7" transform="rotate(-28 22 22)" fill="#6f7d58" opacity="0.68" />
      {/* Eucalyptus sprigs */}
      <ellipse cx="-38" cy="-2" rx="7" ry="4.5" transform="rotate(-18 -38 -2)" fill="#9da987" opacity="0.7" />
      <ellipse cx="40" cy="6" rx="7" ry="4.5" transform="rotate(15 40 6)" fill="#899672" opacity="0.68" />
      {/* Main peach/blush rose */}
      <circle cx="0" cy="0" r="20" fill="#e7b6a4" opacity="0.88" />
      <ellipse cx="-6" cy="-5" rx="12" ry="9" transform="rotate(-20 -6 -5)" fill="#f4d4c6" opacity="0.9" />
      <ellipse cx="6" cy="-3" rx="11" ry="8.5" transform="rotate(24 6 -3)" fill="#d89681" opacity="0.82" />
      <ellipse cx="0" cy="7" rx="12" ry="8" fill="#e9b29d" opacity="0.86" />
      <circle cx="0" cy="-1" r="7.5" fill="#c97d6a" opacity="0.75" />
      <path
        d="M-4 -1C-4 -4 0 -5 3 -3C5 -1 4 3 0 4C-4 4 -6 0 -3 -3"
        stroke="#f9e6dd"
        strokeWidth="1.4"
        fill="none"
        opacity="0.85"
      />
      {/* Dusty mauve side bloom */}
      <circle cx="24" cy="10" r="13" fill="#c7b2bc" opacity="0.84" />
      <circle cx="23" cy="9" r="7" fill="#a88f9c" opacity="0.72" />
      <circle cx="24" cy="9" r="3" fill="#efe2e6" opacity="0.85" />
      {/* Cream peony bud */}
      <circle cx="-18" cy="10" r="11" fill="#f5e9dc" opacity="0.9" />
      <circle cx="-17" cy="10" r="5.5" fill="#e6cbb6" opacity="0.7" />
      {/* Delicate sky-blue & ivory filler florets */}
      <circle cx="14" cy="-18" r="5" fill="#c6d6df" opacity="0.82" />
      <circle cx="20" cy="-13" r="4" fill="#d9e4ea" opacity="0.82" />
      <circle cx="-12" cy="-20" r="4.5" fill="#f7efe6" opacity="0.9" />
      <circle cx="-26" cy="2" r="3.5" fill="#f2d6cb" opacity="0.85" />
    </g>
  );
}

export function FloralArchBackdrop({ accent = '#5b6231' }) {
  return (
    <svg
      className="kk-arch-svg"
      viewBox="0 0 400 780"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skyWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9edf7" stopOpacity="0.95" />
          <stop offset="28%" stopColor="#e8f3f8" stopOpacity="0.72" />
          <stop offset="56%" stopColor="#fcf9f4" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#f7f2ea" stopOpacity="1" />
        </linearGradient>
        <radialGradient id="centerGlow" cx="50%" cy="46%" r="44%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
          <stop offset="62%" stopColor="#fdfaf5" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#fdfaf5" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="blushWash" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e8b4a0" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#e8b4a0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sageWash" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b5c2a0" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#b5c2a0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="stoneArch" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e5ddd1" />
          <stop offset="50%" stopColor="#faf6f0" />
          <stop offset="100%" stopColor="#dfd5c6" />
        </linearGradient>
        <filter id="softWatercolor" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <filter id="gentleMist" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Base paper & soft powder-blue sky wash */}
      <rect width="400" height="780" fill="url(#skyWash)" />

      {/* Watercolor clouds & washes */}
      <g filter="url(#softWatercolor)" opacity="0.65">
        <ellipse cx="90" cy="80" rx="95" ry="60" fill="#cbe3f0" />
        <ellipse cx="325" cy="95" rx="90" ry="65" fill="#d3e7f2" />
        <ellipse cx="65" cy="680" rx="110" ry="85" fill="#cbd6c2" />
        <ellipse cx="340" cy="705" rx="105" ry="80" fill="#e9cbbd" />
        <ellipse cx="145" cy="310" rx="95" ry="120" fill="#f7e7df" opacity="0.55" />
        <ellipse cx="275" cy="340" rx="95" ry="120" fill="#e4eee9" opacity="0.55" />
      </g>

      {/* Classical Ivory Stone Garden Arch */}
      <g opacity="0.92">
        {/* Outer stone arch rim */}
        <path
          d="M 28 490 L 28 280 A 172 172 0 0 1 372 280 L 372 490 L 348 490 L 348 280 A 148 148 0 0 0 52 280 L 52 490 Z"
          fill="url(#stoneArch)"
          stroke="#d2c7b7"
          strokeWidth="1.2"
        />
        {/* Inner arch architectural molding line */}
        <path
          d="M 42 490 L 42 280 A 158 158 0 0 1 358 280 L 358 490"
          fill="none"
          stroke="#c8bba8"
          strokeWidth="1"
          opacity="0.7"
        />
        {/* Left & Right column capitals */}
        <rect x="20" y="346" width="42" height="10" rx="2" fill="#efe9de" stroke="#d1c6b6" strokeWidth="0.9" />
        <rect x="24" y="356" width="34" height="7" rx="1.5" fill="#e5dccf" />
        <rect x="338" y="346" width="42" height="10" rx="2" fill="#efe9de" stroke="#d1c6b6" strokeWidth="0.9" />
        <rect x="342" y="356" width="34" height="7" rx="1.5" fill="#e5dccf" />
        {/* Soft fading lower columns */}
        <rect x="28" y="363" width="26" height="135" fill="url(#stoneArch)" opacity="0.7" />
        <rect x="346" y="363" width="26" height="135" fill="url(#stoneArch)" opacity="0.7" />
      </g>

      {/* Luminous clean center behind typography */}
      <ellipse cx="200" cy="365" rx="160" ry="230" fill="url(#centerGlow)" />

      {/* Lush watercolor foliage garland along the arch */}
      <g filter="url(#gentleMist)" opacity="0.55">
        <path
          d="M 32 320 A 168 168 0 0 1 368 320"
          fill="none"
          stroke="#7e8d66"
          strokeWidth="28"
          strokeLinecap="round"
        />
      </g>

      {/* Garland leaves & floral clusters hugging the top arch */}
      <g opacity="0.96">
        <RoseCluster x="52" y="180" scale="0.95" rotate="-28" />
        <RoseCluster x="108" y="114" scale="1.05" rotate="-12" />
        <RoseCluster x="182" y="88" scale="0.9" rotate="8" />
        <RoseCluster x="266" y="106" scale="0.92" rotate="22" />
        <RoseCluster x="336" y="168" scale="0.98" rotate="36" />
        <RoseCluster x="366" y="250" scale="0.78" rotate="55" />
        <RoseCluster x="30" y="266" scale="0.82" rotate="-58" />
      </g>

      {/* Soft side blush & ivory mist near lower columns */}
      <g filter="url(#gentleMist)" opacity="0.75">
        <circle cx="24" cy="510" r="46" fill="#f7e5dc" />
        <circle cx="378" cy="525" r="48" fill="#f4e6de" />
        <circle cx="64" cy="660" r="60" fill="#d5dfe3" />
      </g>

      {/* Bottom framing botanical garden clusters */}
      <g opacity="0.95">
        <RoseCluster x="28" y="732" scale="1.15" rotate="18" />
        <RoseCluster x="115" y="758" scale="0.95" rotate="-10" />
        <RoseCluster x="292" y="754" scale="0.98" rotate="12" />
        <RoseCluster x="372" y="718" scale="1.18" rotate="-24" />
        <ellipse cx="205" cy="774" rx="58" ry="18" fill={accent} opacity="0.22" />
      </g>
    </svg>
  );
}

export function StationeryFloralBg() {
  return (
    <svg
      className="kk-body-floral-svg"
      viewBox="0 0 400 900"
      preserveAspectRatio="xMidYMin slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="paperBlush" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#eed2c5" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#eed2c5" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="paperSage" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c9d3b8" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#c9d3b8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Warm cotton paper backdrop */}
      <rect width="400" height="900" fill="#fcfaf6" />
      <circle cx="385" cy="180" r="115" fill="url(#paperBlush)" />
      <circle cx="15" cy="610" r="130" fill="url(#paperSage)" />

      {/* Top-right delicate peeking floral bouquet (matches reference right margin) */}
      <g opacity="0.9">
        <RoseCluster x="392" y="135" scale="1.12" rotate="-128" />
        <RoseCluster x="386" y="218" scale="0.88" rotate="-95" />
      </g>

      {/* Lower-left delicate peeking floral bouquet (matches reference left margin) */}
      <g opacity="0.9">
        <RoseCluster x="8" y="545" scale="1.05" rotate="48" />
        <RoseCluster x="16" y="645" scale="1.15" rotate="78" />
        <RoseCluster x="4" y="730" scale="0.85" rotate="30" />
      </g>
    </svg>
  );
}

export function WaxSeal({ groomShort, brideShort, accent = '#5b6231', onOpen }) {
  return (
    <button
      type="button"
      className="kk-wax-seal"
      onClick={onOpen}
      aria-label={`Buka kad jemputan ${groomShort} & ${brideShort}`}
    >
      <svg
        className="kk-wax-svg"
        viewBox="0 0 180 180"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="waxOuter" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#fcfaf5" />
            <stop offset="58%" stopColor="#efe9de" />
            <stop offset="88%" stopColor="#dfd7c8" />
            <stop offset="100%" stopColor="#cdc3b1" />
          </radialGradient>
          <radialGradient id="waxInner" cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#f6f1e8" />
            <stop offset="75%" stopColor="#e9e2d5" />
            <stop offset="100%" stopColor="#d8cfbe" />
          </radialGradient>
        </defs>
        {/* Organic hand-pressed irregular wax edge */}
        <path
          d="M92 10 C124 8, 152 24, 165 54 C176 80, 173 116, 154 142 C136 167, 102 174, 70 169 C38 164, 15 138, 12 104 C9 70, 22 36, 52 20 C65 13, 78 11, 92 10 Z"
          fill="url(#waxOuter)"
          stroke="#e5ddd0"
          strokeWidth="2"
        />
        {/* Raised wax rim */}
        <circle
          cx="91"
          cy="91"
          r="63"
          fill="url(#waxInner)"
          stroke="#f8f4ec"
          strokeWidth="3.5"
        />
        <circle
          cx="91"
          cy="91"
          r="60"
          fill="none"
          stroke="#cfc5b4"
          strokeWidth="1.2"
          opacity="0.85"
        />
      </svg>

      <span className="kk-wax-content">
        <span className="kk-wax-amp" style={{ color: accent }}>
          &amp;
        </span>
        <span className="kk-wax-names" style={{ color: accent }}>
          <span>{groomShort}</span>
          <span>{brideShort}</span>
        </span>
        <span className="kk-wax-open">BUKA</span>
      </span>
    </button>
  );
}
