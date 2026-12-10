import React from 'react';
import { motion } from 'framer-motion';
import CardOrnament, { BismillahCalligraphy } from './CardOrnament.jsx';

const ENVELOPE_SPRING = {
  type: 'spring',
  stiffness: 80,
  damping: 18,
  mass: 0.9,
};

export default function EnvelopeCover({ template, wedding, isOpen, onOpen }) {
  const palette = template?.palette || {};
  const isDarkCover = Boolean(palette.coverText);
  const coverInk = palette.coverText || palette.text || '#3c3128';
  const coverMuted = palette.coverMuted || palette.muted || '#7a6c5d';
  const accent = isDarkCover ? palette.accentLight || '#e6c873' : palette.accent || '#9f7b4b';

  const groomInitial = (wedding?.groomShort || 'A').charAt(0).toUpperCase();
  const brideInitial = (wedding?.brideShort || 'N').charAt(0).toUpperCase();

  return (
    <div
      className={`env-cover-root ${isOpen ? 'is-opened' : ''}`}
      aria-hidden={isOpen}
    >
      {/* Top Half Envelope Flap */}
      <motion.div
        className="env-half env-half-top jk-paper-grain"
        style={{
          background: palette.coverTop || '#f3eadc',
          borderBottom: `1px solid ${palette.border || 'rgba(0,0,0,0.12)'}`,
        }}
        initial={false}
        animate={{ y: isOpen ? '-104%' : '0%' }}
        transition={ENVELOPE_SPRING}
      >
        <svg
          className="env-flap-fold"
          viewBox="0 0 400 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 0 0 L 200 112 L 400 0"
            fill="none"
            stroke={accent}
            strokeWidth="1"
            strokeOpacity="0.28"
          />
        </svg>
      </motion.div>

      {/* Bottom Half Envelope Flap */}
      <motion.div
        className="env-half env-half-bottom jk-paper-grain"
        style={{
          background: palette.coverBottom || '#ede2d0',
          borderTop: `1px solid ${palette.border || 'rgba(0,0,0,0.1)'}`,
        }}
        initial={false}
        animate={{ y: isOpen ? '104%' : '0%' }}
        transition={ENVELOPE_SPRING}
      >
        <svg
          className="env-flap-fold env-flap-fold-bottom"
          viewBox="0 0 400 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 0 120 L 200 12 L 400 120"
            fill="none"
            stroke={accent}
            strokeWidth="1"
            strokeOpacity="0.22"
          />
        </svg>
      </motion.div>

      {/* Center Content, Ornament Preview & Pulsing Wax Seal Button */}
      <motion.div
        className="env-center-stage"
        initial={false}
        animate={{
          opacity: isOpen ? 0 : 1,
          scale: isOpen ? 0.92 : 1,
        }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="env-ornament-backdrop">
          <CardOrnament
            templateId={template?.id || 'WD001'}
            palette={palette}
            designConfig={template?.designConfig}
            animationConfig={template?.animationConfig}
            isOpen={!isOpen}
            isDarkSurface={isDarkCover}
          />
        </div>

        <div className="env-copy-stack" style={{ color: coverInk }}>
          {(template?.id === 'WD006' || template?.designConfig?.layout === 'islamic-mihrab') && (
            <BismillahCalligraphy
              color={coverInk}
              accent={palette.accentLight || '#c29b4d'}
            />
          )}

          <span className="env-template-chip" style={{ color: coverMuted, borderColor: palette.border }}>
            {template?.id} &middot; {template?.name}
          </span>

          <p className="env-event-title" style={{ color: accent }}>
            {wedding?.eventTitle || 'Walimatul Urus'}
          </p>

          <h2 className="env-couple-names font-script" style={{ color: coverInk }}>
            {wedding?.groomShort || 'Aiman'}
            <span className="env-couple-amp" style={{ color: accent }}>
              &amp;
            </span>
            {wedding?.brideShort || 'Nurul'}
          </h2>

          <p className="env-date-line" style={{ color: coverMuted }}>
            {wedding?.dateText || 'Sabtu, 21 Ogos 2027'}
          </p>

          {/* Interactive Wax Seal with Ambient Pulse */}
          <div className="env-seal-zone">
            <motion.span
              className="env-pulse-ring"
              style={{ borderColor: palette.sealRing || accent }}
              animate={{ scale: [1, 1.46], opacity: [0.65, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.span
              className="env-pulse-ring"
              style={{ borderColor: palette.sealRing || accent }}
              animate={{ scale: [1, 1.32], opacity: [0.48, 0] }}
              transition={{ duration: 2.2, delay: 0.85, repeat: Infinity, ease: 'easeOut' }}
            />

            <motion.button
              type="button"
              className="env-wax-btn"
              onClick={onOpen}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Buka Jemputan"
              style={{
                background: `radial-gradient(circle at 32% 28%, ${palette.sealRing || '#d5b98e'} 0%, ${
                  palette.sealBg || '#8f6b3e'
                } 65%)`,
                color: palette.sealText || '#ffffff',
                boxShadow: `0 10px 26px rgba(0, 0, 0, 0.24), inset 0 0 0 2px rgba(255, 255, 255, 0.22)`,
              }}
            >
              <svg
                className="env-wax-rim"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  opacity="0.7"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="36"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.9"
                  opacity="0.5"
                />
              </svg>
              <span className="env-wax-monogram">
                {groomInitial}
                <small>&amp;</small>
                {brideInitial}
              </span>
            </motion.button>
          </div>

          <motion.button
            type="button"
            className="env-open-cta"
            onClick={onOpen}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: palette.sealBg || accent,
              color: palette.sealText || '#ffffff',
            }}
          >
            Buka Jemputan
          </motion.button>

          <p className="env-music-hint" style={{ color: coverMuted }}>
            &#9835; Lagu &ldquo;Satu Shaf Dibelakangku&rdquo; akan dimainkan
          </p>
        </div>
      </motion.div>
    </div>
  );
}
