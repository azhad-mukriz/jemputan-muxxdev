import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const BOKEH_GLINTS = [
  { id: 'b1', left: '22%', top: '16%', size: 12, delay: 0.2, dur: 3.4 },
  { id: 'b2', left: '50%', top: '12%', size: 18, delay: 0.8, dur: 4.1 },
  { id: 'b3', left: '76%', top: '18%', size: 13, delay: 1.4, dur: 3.7 },
  { id: 'b4', left: '36%', top: '28%', size: 10, delay: 0.5, dur: 4.4 },
  { id: 'b5', left: '65%', top: '26%', size: 11, delay: 1.1, dur: 3.9 },
  { id: 'b6', left: '16%', top: '48%', size: 8, delay: 1.8, dur: 4.6 },
  { id: 'b7', left: '84%', top: '52%', size: 9, delay: 0.9, dur: 4.2 },
];

/**
 * Minimalist Analog Clock SVG showing the wedding start time (inspired by luxury editorial 3D cards)
 */
export function EditorialAnalogClock({ isoDate, timeText, color = '#1a1614', accent = '#c4a265' }) {
  let hours = 11;
  let minutes = 30;
  if (isoDate) {
    const dt = new Date(isoDate);
    if (!Number.isNaN(dt.getTime())) {
      hours = dt.getHours();
      minutes = dt.getMinutes();
    }
  }
  const hourDeg = ((hours % 12) + minutes / 60) * 30;
  const minDeg = minutes * 6;
  const displayTime =
    timeText ||
    `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;

  return (
    <div className="c3d-clock-wrap">
      <svg viewBox="0 0 120 120" className="c3d-clock-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="none" stroke={color} strokeWidth="0.9" strokeOpacity="0.28" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <line
            key={deg}
            x1="60"
            y1="10"
            x2="60"
            y2={deg % 90 === 0 ? '18' : '14'}
            stroke={color}
            strokeWidth={deg % 90 === 0 ? '1.2' : '0.7'}
            strokeOpacity={deg % 90 === 0 ? '0.68' : '0.35'}
            transform={`rotate(${deg} 60 60)`}
          />
        ))}
        {/* Hour Hand */}
        <line
          x1="60"
          y1="60"
          x2="60"
          y2="34"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          transform={`rotate(${hourDeg} 60 60)`}
        />
        {/* Minute Hand */}
        <line
          x1="60"
          y1="60"
          x2="60"
          y2="22"
          stroke={accent}
          strokeWidth="1.2"
          strokeLinecap="round"
          transform={`rotate(${minDeg} 60 60)`}
        />
        <circle cx="60" cy="60" r="2.6" fill={accent} />
      </svg>
      <p className="c3d-clock-label" style={{ color }}>
        {displayTime}
      </p>
    </div>
  );
}

/**
 * 3D Cinematic Architectural Walkthrough Hero + Floating Blind-Debossed Monogram Card
 */
export default function Cinematic3DScene({
  sceneImage,
  groomShort = 'Aiman',
  brideShort = 'Nurul',
  eventTitle = 'Walimatulurus',
  dateText = '',
  accent = '#c4a265',
  cardBg = '#f9f6f0',
  isOpen = false,
  compact = false,
}) {
  const gInit = String(groomShort || 'A').trim().charAt(0).toUpperCase();
  const bInit = String(brideShort || 'N').trim().charAt(0).toUpperCase();

  return (
    <div className={`c3d-stage ${compact ? 'is-compact' : ''}`}>
      {/* Ethereal Light-Bloom Flash right as the lace envelope opens */}
      {isOpen && (
        <motion.div
          className="c3d-light-bloom"
          initial={{ opacity: 0.94 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      {/* 3D Ascending Marble Staircase Camera Journey */}
      <motion.div
        className="c3d-camera-rig"
        initial={{ scale: 1.0, y: '10%' }}
        animate={isOpen ? { scale: 1.54, y: '-7%' } : { scale: 1.0, y: '10%' }}
        transition={{ duration: 4.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={sceneImage}
          alt="3D Luxury Wedding Venue Entrance"
          className="c3d-scene-img"
          draggable={false}
        />
      </motion.div>

      {/* Warm Atmospheric Depth Vignette */}
      <div className="c3d-vignette" aria-hidden="true" />

      {/* Sparkling Chandelier Flares & Floating Warm Bokeh */}
      <div className="c3d-glints" aria-hidden="true">
        {BOKEH_GLINTS.map((g) => (
          <motion.span
            key={g.id}
            className="c3d-glint"
            style={{ left: g.left, top: g.top, width: g.size, height: g.size }}
            animate={{ opacity: [0.15, 0.95, 0.2], scale: [0.65, 1.25, 0.7] }}
            transition={{ duration: g.dur, delay: g.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg viewBox="0 0 24 24" width="100%" height="100%">
              <path
                d="M12 0 L13.8 10.2 L24 12 L13.8 13.8 L12 24 L10.2 13.8 L0 12 L10.2 10.2 Z"
                fill="#fffaf0"
              />
            </svg>
          </motion.span>
        ))}
      </div>

      {/* 3D Floating Blind-Debossed Cotton Monogram Card emerging from center pedestal */}
      <div className="c3d-card-perspective">
        <motion.div
          className="c3d-floating-card-wrap"
          initial={{ opacity: 0, scale: 0.42, y: 58, rotateX: 16 }}
          animate={
            isOpen
              ? { opacity: 1, scale: 1, y: 0, rotateX: 0 }
              : { opacity: 0, scale: 0.42, y: 58, rotateX: 16 }
          }
          transition={{ duration: 1.75, delay: 1.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="c3d-debossed-card"
            style={{ background: cardBg }}
            animate={
              isOpen
                ? {
                    y: [-3, 3, -3],
                    rotateY: [-3.2, 3.2, -3.2],
                    rotateX: [1.2, -1.2, 1.2],
                  }
                : undefined
            }
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Blind-Debossed Botanical Relief SVG (Top-Right & Bottom-Left) */}
            <svg
              className="c3d-deboss-svg"
              viewBox="0 0 240 310"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Top-Right Blind-Debossed Floral Spray */}
              <g fill="none" stroke="rgba(166, 148, 128, 0.42)" strokeWidth="1.25">
                <path d="M 150 18 Q 186 48 224 92" />
                <path d="M 186 42 C 174 22, 198 12, 208 30 C 224 26, 230 48, 212 56 C 218 72, 196 76, 188 60 C 172 64, 168 46, 186 42 Z" fill="rgba(255,255,255,0.55)" />
                <ellipse cx="164" cy="36" rx="12" ry="5" transform="rotate(-32 164 36)" fill="rgba(255,255,255,0.4)" />
                <ellipse cx="212" cy="84" rx="11" ry="4.5" transform="rotate(28 212 84)" fill="rgba(255,255,255,0.4)" />
              </g>
              {/* Bottom-Left Blind-Debossed Floral Spray */}
              <g fill="none" stroke="rgba(166, 148, 128, 0.42)" strokeWidth="1.25">
                <path d="M 18 214 Q 56 254 96 292" />
                <path d="M 48 256 C 36 238, 60 226, 70 244 C 86 240, 92 262, 74 270 C 80 286, 58 290, 50 274 C 34 278, 30 260, 48 256 Z" fill="rgba(255,255,255,0.55)" />
                <ellipse cx="32" cy="232" rx="11" ry="4.5" transform="rotate(35 32 232)" fill="rgba(255,255,255,0.4)" />
                <ellipse cx="88" cy="282" rx="12" ry="5" transform="rotate(-24 88 282)" fill="rgba(255,255,255,0.4)" />
              </g>
              {/* Subtle Inner Blind Letterpress Plate Edge */}
              <rect
                x="12"
                y="12"
                width="216"
                height="286"
                fill="none"
                stroke="rgba(180, 162, 142, 0.28)"
                strokeWidth="0.9"
              />
            </svg>

            {/* Embossed Metallic Gold Foil Monogram */}
            <div className="c3d-monogram-block">
              <span className="c3d-monogram-kicker">{eventTitle}</span>
              <div
                className="c3d-monogram-letters"
                style={{
                  backgroundImage: `linear-gradient(135deg, #8b6830 0%, ${accent} 38%, #f3dfae 54%, #9c7639 78%, #6d4f20 100%)`,
                }}
              >
                <span>{gInit}</span>
                <span className="c3d-monogram-amp">&amp;</span>
                <span>{bInit}</span>
              </div>
              {dateText && <span className="c3d-monogram-date">{dateText}</span>}
            </div>
          </motion.div>

          {/* Soft Levitation Shadow Underneath Floating Card */}
          <motion.div
            className="c3d-card-floor-shadow"
            animate={isOpen ? { scaleX: [0.92, 1.04, 0.92], opacity: [0.42, 0.28, 0.42] } : undefined}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>

      {/* Whisper-Thin Scroll Cue */}
      <motion.div
        className="c3d-scroll-cue"
        initial={{ opacity: 0, y: 10 }}
        animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.7, delay: 2.8 }}
      >
        <span>SCROLL TO OPEN INVITATION</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={15} strokeWidth={1.8} />
        </motion.span>
      </motion.div>
    </div>
  );
}
