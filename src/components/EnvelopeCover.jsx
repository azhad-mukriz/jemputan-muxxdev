import React from 'react';
import { motion } from 'framer-motion';
import CardOrnament, { BismillahCalligraphy } from './CardOrnament.jsx';
import TactileEnvelopeCover, { TACTILE_OPENING_STYLES } from './TactileEnvelopeCover.jsx';

const BOUTIQUE_SPRING = {
  type: 'spring',
  stiffness: 75,
  damping: 18,
  mass: 0.92,
};

const EDITORIAL_EASE = {
  duration: 0.72,
  ease: [0.22, 1, 0.36, 1],
};

const ZEN_EASE = {
  duration: 1.05,
  ease: [0.22, 1, 0.36, 1],
};

export default function EnvelopeCover({
  template,
  wedding,
  isOpen,
  onOpen,
  showTemplateBadge = false,
}) {
  const palette = template?.palette || {};
  const openingStyle = template?.designConfig?.openingStyle || template?.openingStyle || 'envelope-split';
  const fonts = template?.fonts || {};
  const isDarkCover = Boolean(palette.coverText);
  const coverInk = palette.coverText || palette.text || '#3c3128';
  const coverMuted = palette.coverMuted || palette.muted || '#7a6c5d';
  const accent = isDarkCover ? palette.accentLight || '#e6c873' : palette.accent || '#9f7b4b';

  const groomInitial = (wedding?.groomShort || 'A').charAt(0).toUpperCase();
  const brideInitial = (wedding?.brideShort || 'N').charAt(0).toUpperCase();

  // Tactile Luxury Stationery Opening Rituals (WD081 - WD100: Style A Pocket, Style B Deboss Bi-Fold, Style C Cross-Fold)
  if (TACTILE_OPENING_STYLES.has(openingStyle)) {
    return (
      <TactileEnvelopeCover
        template={template}
        wedding={wedding}
        isOpen={isOpen}
        onOpen={onOpen}
        showTemplateBadge={showTemplateBadge}
      />
    );
  }

  // Tactile 3D Diagonal Scalloped-Lace Envelope with 3D Pearl Clasp (WD052 - WD056)
  if (openingStyle === 'lace-3d') {
    const envBase = palette.coverTop || '#f5efe6';
    const envFlap = palette.coverBottom || '#fbf8f2';
    const laceStroke = palette.accentLight || '#c4a265';
    return (
      <div
        className={`env-cover-root env-style-lace-3d ${isOpen ? 'is-opened' : ''}`}
        aria-hidden={isOpen}
      >
        {/* Base Silk Cotton Envelope Body */}
        <motion.div
          className="env-lace3d-base jk-paper-grain"
          style={{ background: envBase }}
          initial={false}
          animate={{ opacity: isOpen ? 0 : 1, scale: isOpen ? 1.06 : 1 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Crisp Diagonal Envelope Fold Creases */}
          <svg
            className="env-lace3d-creases"
            viewBox="0 0 360 640"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line x1="0" y1="0" x2="178" y2="320" stroke={coverInk} strokeOpacity="0.1" strokeWidth="1" />
            <line x1="0" y1="640" x2="178" y2="320" stroke={coverInk} strokeOpacity="0.1" strokeWidth="1" />
          </svg>
        </motion.div>

        {/* Diagonal Scalloped-Lace Triangular Flap sliding open in 3D */}
        <motion.div
          className="env-lace3d-flap-wrap"
          initial={false}
          animate={
            isOpen
              ? { x: '108%', rotateY: -36, opacity: 0 }
              : { x: '0%', rotateY: 0, opacity: 1 }
          }
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg
            className="env-lace3d-flap-svg"
            viewBox="0 0 360 640"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <filter id="laceFlapShadow" x="-15%" y="-10%" width="130%" height="120%">
                <feDropShadow dx="-8" dy="4" stdDeviation="10" floodColor="#231910" floodOpacity="0.18" />
              </filter>
            </defs>
            {/* Main Diagonal Flap Triangle */}
            <polygon
              points="360,30 144,320 360,610"
              fill={envFlap}
              filter="url(#laceFlapShadow)"
            />
            {/* Scalloped Lace Trim along Upper & Lower Diagonal Edges */}
            <path
              d="M 358 34 L 148 320 L 358 606"
              fill="none"
              stroke={laceStroke}
              strokeWidth="12"
              strokeDasharray="1 13"
              strokeLinecap="round"
              opacity="0.52"
            />
            <path
              d="M 358 48 L 160 320 L 358 592"
              fill="none"
              stroke={laceStroke}
              strokeWidth="1.2"
              strokeDasharray="4 4"
              opacity="0.72"
            />
            <path
              d="M 358 58 L 169 320 L 358 582"
              fill="none"
              stroke={coverInk}
              strokeWidth="0.6"
              opacity="0.18"
            />
          </svg>
        </motion.div>

        {/* Interactive Overlay: Minimal Top Monogram, 3D Lustrous Pearl Clasp & Click to Open */}
        <motion.button
          type="button"
          className="env-lace3d-hitlayer"
          onClick={onOpen}
          aria-label="Click to open 3D wedding invitation"
          initial={false}
          animate={{ opacity: isOpen ? 0 : 1 }}
          transition={{ duration: 0.45 }}
          style={{ color: coverInk }}
        >
          <div className="env-lace3d-top">
            {showTemplateBadge && (
              <span
                className="env-template-chip"
                style={{ color: coverMuted, borderColor: palette.border }}
              >
                {template?.id} &middot; {template?.name}
              </span>
            )}
            <div className="env-lace3d-monogram" style={{ color: accent }}>
              {groomInitial} &amp; {brideInitial}
            </div>
            <span className="env-lace3d-sub" style={{ color: coverMuted }}>
              {wedding?.groomShort || 'Aiman'} &amp; {wedding?.brideShort || 'Nurul'}
            </span>
          </div>

          {/* 3D Lustrous Pearl Button Clasp right on the Lace Tip */}
          <div className="env-lace3d-pearl-zone">
            <motion.span
              className="env-lace3d-pearl-halo"
              style={{ borderColor: laceStroke }}
              animate={{ scale: [1, 1.55], opacity: [0.65, 0] }}
              transition={{ duration: 2.3, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.span
              className="env-lace3d-pearl"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              style={{
                background: isDarkCover
                  ? `radial-gradient(circle at 32% 28%, #fff6d9 0%, ${palette.sealBg || '#c5a059'} 68%, #6d4f1d 100%)`
                  : 'radial-gradient(circle at 32% 28%, #ffffff 0%, #f5efe7 58%, #d6cabd 100%)',
              }}
            />
          </div>

          <div className="env-lace3d-bottom">
            <span className="env-lace3d-cta" style={{ color: coverInk }}>
              CLICK TO OPEN
            </span>
            <span className="env-lace3d-hint" style={{ color: coverMuted }}>
              &#9835; 3D Cinematic Experience &middot; {wedding?.musicTitle || 'Satu Shaf Dibelakangku'}
            </span>
          </div>
        </motion.button>
      </div>
    );
  }

  const isHorizontalBifold =
    openingStyle === 'bifold-palace' ||
    openingStyle === 'moorish-gate' ||
    openingStyle === 'lace-bifold' ||
    openingStyle === 'velvet-astrolabe' ||
    openingStyle === 'courtyard-doors';

  const isCurtainSweep = openingStyle === 'curtain-sweep';
  const isBookSwing = openingStyle === 'book-cover' || openingStyle === 'porcelain-locket';
  const isIrisAperture = openingStyle === 'iris-aperture';
  const isBellyBand = openingStyle === 'belly-band';
  const isPetalOrigami = openingStyle === 'petal-origami';
  const isTrifold = openingStyle === 'trifold-card';
  const isKerawangDiagonal = openingStyle === 'kerawang-diagonal';
  const isVellumLift = openingStyle === 'vellum-lift' || openingStyle === 'vellum-jacket';
  const isEditorial = openingStyle === 'editorial-curtain';
  const isLetterUnfold = openingStyle === 'letter-unfold';
  const isRibbonUntie = openingStyle === 'ribbon-untie';
  const isZenFade = openingStyle === 'zen-fade';

  const hasCustomRitual =
    isHorizontalBifold ||
    isCurtainSweep ||
    isBookSwing ||
    isIrisAperture ||
    isBellyBand ||
    isPetalOrigami ||
    isTrifold ||
    isKerawangDiagonal ||
    isVellumLift ||
    isZenFade;

  const showBismillah =
    template?.id === 'WD003' ||
    template?.designConfig?.layout === 'islamic-mihrab' ||
    template?.designConfig?.motif === 'alhambra-zellige';

  return (
    <div
      className={`env-cover-root ${isOpen ? 'is-opened' : ''} env-style-${openingStyle}`}
      aria-hidden={isOpen}
    >
      {/* 1. Horizontal Bi-Fold Palace / Courtyard / Shutters / Castle / Silver / Delft Doors */}
      {isHorizontalBifold && (
        <>
          <motion.div
            className="env-door env-door-left jk-paper-grain"
            style={{
              background: palette.coverTop || '#5e1224',
              borderRight: `1px solid ${palette.border || 'rgba(197,160,89,0.4)'}`,
            }}
            initial={false}
            animate={{ x: isOpen ? '-104%' : '0%' }}
            transition={BOUTIQUE_SPRING}
          />
          <motion.div
            className="env-door env-door-right jk-paper-grain"
            style={{
              background: palette.coverBottom || palette.coverTop || '#470c1a',
              borderLeft: `1px solid ${palette.border || 'rgba(197,160,89,0.4)'}`,
            }}
            initial={false}
            animate={{ x: isOpen ? '104%' : '0%' }}
            transition={BOUTIQUE_SPRING}
          />
        </>
      )}

      {/* 1b. Plush Theatre Velvet / Tulle / Champagne Silk Curtain Sweep */}
      {isCurtainSweep && (
        <>
          <motion.div
            className="env-door env-door-left env-curtain-panel jk-paper-grain"
            style={{
              background: palette.coverTop || '#691423',
              transformOrigin: 'left center',
              borderRight: `1.5px solid ${palette.accentLight || '#d4af37'}`,
            }}
            initial={false}
            animate={{ x: isOpen ? '-96%' : '0%', scaleX: isOpen ? 0.16 : 1 }}
            transition={BOUTIQUE_SPRING}
          />
          <motion.div
            className="env-door env-door-right env-curtain-panel jk-paper-grain"
            style={{
              background: palette.coverBottom || palette.coverTop || '#4b0d18',
              transformOrigin: 'right center',
              borderLeft: `1.5px solid ${palette.accentLight || '#d4af37'}`,
            }}
            initial={false}
            animate={{ x: isOpen ? '96%' : '0%', scaleX: isOpen ? 0.16 : 1 }}
            transition={BOUTIQUE_SPRING}
          />
        </>
      )}

      {/* 1c. Hardcover Bookplate / Porcelain Locket Hinged Swing Open */}
      {isBookSwing && (
        <motion.div
          className="env-book-swing jk-paper-grain"
          style={{
            background: palette.coverTop || '#6b1d2f',
            borderLeft: `6px solid ${palette.accentLight || '#b88b4a'}`,
            transformOrigin: 'left center',
          }}
          initial={false}
          animate={{ rotateY: isOpen ? -108 : 0, opacity: isOpen ? 0 : 1 }}
          transition={BOUTIQUE_SPRING}
        />
      )}

      {/* 1d. Celestial Iris-Shutter Aperture Dial (WD064) */}
      {isIrisAperture && (
        <motion.div
          className="env-iris-dial jk-paper-grain"
          style={{
            background: `radial-gradient(circle at center, ${palette.coverBottom || '#0a1527'} 0%, ${
              palette.coverTop || '#0f1e36'
            } 100%)`,
          }}
          initial={false}
          animate={{ scale: isOpen ? 2.15 : 1, rotate: isOpen ? 72 : 0, opacity: isOpen ? 0 : 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      {/* 1e. Sliding Majolica Belly Band (WD066) */}
      {isBellyBand && (
        <>
          <motion.div
            className="env-zen-sheet jk-paper-grain"
            style={{ background: palette.coverTop || '#1e56a0' }}
            initial={false}
            animate={{ opacity: isOpen ? 0 : 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div
            className="env-belly-band"
            style={{
              background: palette.coverBottom || '#16427d',
              borderTop: `2px solid ${palette.accentLight || '#e5b84b'}`,
              borderBottom: `2px solid ${palette.accentLight || '#e5b84b'}`,
            }}
            initial={false}
            animate={{ y: isOpen ? '260%' : '0%', opacity: isOpen ? 0 : 0.95 }}
            transition={BOUTIQUE_SPRING}
          />
        </>
      )}

      {/* 1f. Blooming 4-Corner Origami Lotus Petals (WD072) */}
      {isPetalOrigami && (
        <>
          {[
            { cls: 'env-origami-tl', x: '-106%', y: '-106%', rot: -22 },
            { cls: 'env-origami-tr', x: '106%', y: '-106%', rot: 22 },
            { cls: 'env-origami-bl', x: '-106%', y: '106%', rot: 22 },
            { cls: 'env-origami-br', x: '106%', y: '106%', rot: -22 },
          ].map((p) => (
            <motion.div
              key={p.cls}
              className={`env-origami-quad ${p.cls} jk-paper-grain`}
              style={{
                background: palette.coverTop || '#e2ece7',
                borderColor: palette.border || 'rgba(196,158,90,0.36)',
              }}
              initial={false}
              animate={{
                x: isOpen ? p.x : '0%',
                y: isOpen ? p.y : '0%',
                rotate: isOpen ? p.rot : 0,
                opacity: isOpen ? 0 : 1,
              }}
              transition={BOUTIQUE_SPRING}
            />
          ))}
        </>
      )}

      {/* 1g. Crisp Architectural Tri-Fold Panels (WD076) */}
      {isTrifold && (
        <>
          <motion.div
            className="env-trifold-panel env-trifold-top jk-paper-grain"
            style={{ background: palette.coverTop || '#ffffff', borderBottom: `1px solid ${palette.border}` }}
            initial={false}
            animate={{ y: isOpen ? '-108%' : '0%' }}
            transition={EDITORIAL_EASE}
          />
          <motion.div
            className="env-trifold-panel env-trifold-mid jk-paper-grain"
            style={{ background: palette.coverBottom || '#eceae4' }}
            initial={false}
            animate={{ scaleY: isOpen ? 0 : 1, opacity: isOpen ? 0 : 1 }}
            transition={EDITORIAL_EASE}
          />
          <motion.div
            className="env-trifold-panel env-trifold-bot jk-paper-grain"
            style={{ background: palette.coverTop || '#ffffff', borderTop: `1px solid ${palette.border}` }}
            initial={false}
            animate={{ y: isOpen ? '108%' : '0%' }}
            transition={EDITORIAL_EASE}
          />
        </>
      )}

      {/* 1h. Diagonal Silk Kerawang Handkerchief Fold (WD067) */}
      {isKerawangDiagonal && (
        <>
          <motion.div
            className="env-diag-panel env-diag-tl jk-paper-grain"
            style={{ background: palette.coverTop || '#f8f3ea' }}
            initial={false}
            animate={{ x: isOpen ? '-106%' : '0%', y: isOpen ? '-106%' : '0%' }}
            transition={BOUTIQUE_SPRING}
          />
          <motion.div
            className="env-diag-panel env-diag-br jk-paper-grain"
            style={{ background: palette.coverBottom || '#f2eadd' }}
            initial={false}
            animate={{ x: isOpen ? '106%' : '0%', y: isOpen ? '106%' : '0%' }}
            transition={BOUTIQUE_SPRING}
          />
        </>
      )}

      {/* 2. Translucent Vellum Veil / Copper Vellum Jacket Lift (WD002, WD077) */}
      {isVellumLift && (
        <motion.div
          className="env-vellum-sheet"
          style={{
            background: palette.coverTop || 'rgba(255, 255, 255, 0.82)',
            borderBottom: `1px solid ${palette.border || 'rgba(38,56,46,0.18)'}`,
          }}
          initial={false}
          animate={{ y: isOpen ? '-106%' : '0%', opacity: isOpen ? 0.35 : 1 }}
          transition={BOUTIQUE_SPRING}
        />
      )}

      {/* 3. Sumi Ink Zen Washi Lift (WD010) */}
      {isZenFade && (
        <motion.div
          className="env-zen-sheet jk-paper-grain"
          style={{ background: palette.coverTop || '#f5f3ee' }}
          initial={false}
          animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? -18 : 0 }}
          transition={ZEN_EASE}
        />
      )}

      {/* 4. Default / Editorial / Horizon Split / Letter Unfold / Ribbon Untie Vertical Split */}
      {!hasCustomRitual && (
        <>
          <motion.div
            className="env-half env-half-top jk-paper-grain"
            style={{
              background: palette.coverTop || '#f3eadc',
              borderBottom: `1px solid ${palette.border || 'rgba(0,0,0,0.12)'}`,
              transformOrigin: 'top center',
            }}
            initial={false}
            animate={
              isLetterUnfold
                ? { rotateX: isOpen ? 88 : 0, y: isOpen ? '-104%' : '0%', opacity: isOpen ? 0 : 1 }
                : { y: isOpen ? '-104%' : '0%' }
            }
            transition={isEditorial ? EDITORIAL_EASE : BOUTIQUE_SPRING}
          >
            {!isEditorial && (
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
            )}
          </motion.div>

          <motion.div
            className="env-half env-half-bottom jk-paper-grain"
            style={{
              background: palette.coverBottom || '#ede2d0',
              borderTop: `1px solid ${palette.border || 'rgba(0,0,0,0.1)'}`,
              transformOrigin: 'bottom center',
            }}
            initial={false}
            animate={
              isLetterUnfold
                ? { rotateX: isOpen ? -88 : 0, y: isOpen ? '104%' : '0%', opacity: isOpen ? 0 : 1 }
                : { y: isOpen ? '104%' : '0%' }
            }
            transition={isEditorial ? EDITORIAL_EASE : BOUTIQUE_SPRING}
          >
            {!isEditorial && (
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
            )}
          </motion.div>

          {/* Silk Rose-Gold Ribbons Untying Horizontally (WD009) */}
          {isRibbonUntie && (
            <>
              <motion.div
                className="env-silk-ribbon env-silk-ribbon-left"
                style={{
                  background: `linear-gradient(90deg, ${palette.accent || '#b76e79'} 0%, ${
                    palette.accentLight || '#e8aeb7'
                  } 100%)`,
                }}
                initial={false}
                animate={{ x: isOpen ? '-112%' : '0%', opacity: isOpen ? 0 : 0.88 }}
                transition={BOUTIQUE_SPRING}
              />
              <motion.div
                className="env-silk-ribbon env-silk-ribbon-right"
                style={{
                  background: `linear-gradient(270deg, ${palette.accent || '#b76e79'} 0%, ${
                    palette.accentLight || '#e8aeb7'
                  } 100%)`,
                }}
                initial={false}
                animate={{ x: isOpen ? '112%' : '0%', opacity: isOpen ? 0 : 0.88 }}
                transition={BOUTIQUE_SPRING}
              />
            </>
          )}
        </>
      )}

      {/* Center Content, Ornament Preview & Pulsing Wax Seal Button */}
      <motion.div
        className="env-center-stage"
        initial={false}
        animate={{
          opacity: isOpen ? 0 : 1,
          scale: isOpen ? (isLetterUnfold ? 0.84 : 0.94) : 1,
        }}
        transition={isZenFade ? ZEN_EASE : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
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

        <div
          className="env-copy-stack"
          style={{
            color: coverInk,
            fontFamily: fonts.body || undefined,
          }}
        >
          {showBismillah && (
            <BismillahCalligraphy
              color={coverInk}
              accent={palette.accentLight || '#b8860b'}
            />
          )}

          {showTemplateBadge && (
            <span
              className="env-template-chip"
              style={{ color: coverMuted, borderColor: palette.border }}
            >
              {template?.id} &middot; {template?.name}
            </span>
          )}

          <p
            className="env-event-title"
            style={{
              color: accent,
              fontFamily: template?.id === 'WD001' ? fonts.script : undefined,
              fontSize: template?.id === 'WD001' ? '1.35rem' : undefined,
              letterSpacing: template?.id === 'WD001' ? '0.02em' : undefined,
              textTransform: template?.id === 'WD001' ? 'none' : undefined,
            }}
          >
            {wedding?.eventTitle || 'Walimatulurus'}
          </p>

          <h2
            className="env-couple-names font-script"
            style={{
              color: coverInk,
              fontFamily: fonts.display || fonts.script || undefined,
              fontStyle: template?.id === 'WD002' || template?.id === 'WD008' ? 'italic' : undefined,
              letterSpacing: template?.id === 'WD004' ? '-0.03em' : undefined,
            }}
          >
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
              whileTap={{ scale: 0.93 }}
              aria-label="Buka Jemputan"
              style={{
                background: `radial-gradient(circle at 32% 28%, ${palette.sealRing || '#d5b98e'} 0%, ${
                  palette.sealBg || '#8f6b3e'
                } 65%)`,
                color: palette.sealText || '#ffffff',
                boxShadow:
                  '0 10px 26px rgba(0, 0, 0, 0.24), inset 0 0 0 2px rgba(255, 255, 255, 0.22)',
              }}
            >
              <svg className="env-wax-rim" viewBox="0 0 100 100" aria-hidden="true">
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
            &#9835; Lagu &ldquo;{wedding?.musicTitle || 'Satu Shaf Dibelakangku'}&rdquo; akan dimainkan
          </p>
        </div>
      </motion.div>
    </div>
  );
}
