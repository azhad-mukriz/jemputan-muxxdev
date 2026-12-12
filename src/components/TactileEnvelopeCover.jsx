import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CustomWaxSealSvg,
  DebossReliefArtwork,
  PocketEdgeClusters,
  TactileGrainOverlay,
} from './TactileStationeryArt.jsx';

const TACTILE_EASE = [0.22, 1, 0.36, 1];

export const TACTILE_OPENING_STYLES = new Set([
  'tactile-velvet-pocket',
  'tactile-deboss-bifold',
  'tactile-crossfold-emboss',
]);

export default function TactileEnvelopeCover({
  template,
  wedding,
  isOpen,
  onOpen,
  showTemplateBadge = false,
}) {
  const [sealPressed, setSealPressed] = useState(false);

  const palette = template?.palette || {};
  const design = template?.designConfig || {};
  const openingStyle = design.openingStyle || template?.openingStyle || 'tactile-velvet-pocket';
  const fonts = template?.fonts || design.fonts || {};

  const isDarkCover = Boolean(palette.coverText);
  const coverInk = palette.coverText || palette.text || '#2B2623';
  const coverMuted = palette.coverMuted || palette.muted || '#73685E';
  const foilColor = palette.accentLight || '#C8A45D';

  const groomShort = wedding?.groomShort || 'Zafran';
  const brideShort = wedding?.brideShort || 'Elena';
  const groomInitial = groomShort.charAt(0).toUpperCase();
  const brideInitial = brideShort.charAt(0).toUpperCase();

  const handleSealClick = () => {
    if (isOpen) return;
    setSealPressed(true);
    onOpen();
  };

  /* =========================================================================
     STYLE A — Plush Velvet / Textured Pocket Envelope (Ref Image 2)
     ========================================================================= */
  if (openingStyle === 'tactile-velvet-pocket') {
    const pocketTop = palette.coverTop || '#580F1E';
    const pocketBot = palette.coverBottom || '#3F0914';
    const flapBg = palette.coverFlap || pocketTop;

    return (
      <div
        className={`env-cover-root tac-cover-root tac-style-pocket ${isOpen ? 'is-opened' : ''}`}
        aria-hidden={isOpen}
      >
        {/* Warm Editorial Backdrop behind the horizontal/portrait pocket */}
        <motion.div
          className="tac-pocket-backdrop"
          style={{
            background: `radial-gradient(circle at 50% 42%, ${palette.surface || '#FFFDF9'} 0%, ${
              palette.bg || '#FAF7F2'
            } 100%)`,
          }}
          initial={false}
          animate={{ opacity: isOpen ? 0 : 1 }}
          transition={{ duration: 0.95, delay: isOpen ? 0.25 : 0, ease: TACTILE_EASE }}
        >
          <TactileGrainOverlay texture="cotton" opacity={0.04} />
        </motion.div>

        {/* Top Badge & Music Cue */}
        <motion.div
          className="tac-top-meta"
          initial={false}
          animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? -14 : 0 }}
          transition={{ duration: 0.45, ease: TACTILE_EASE }}
        >
          {showTemplateBadge && (
            <span
              className="env-template-chip"
              style={{ color: palette.muted || '#73685E', borderColor: palette.border }}
            >
              {template?.id} &middot; {template?.name}
            </span>
          )}
        </motion.div>

        {/* Pocket Envelope Stage with Flanking Botanical / Theme Clusters */}
        <div className="tac-pocket-stage">
          {/* Flanking Clusters tucked behind left and right envelope edges */}
          <motion.div
            className="tac-pocket-clusters"
            initial={false}
            animate={
              isOpen
                ? { scale: 1.12, opacity: 0 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.9, delay: isOpen ? 0.12 : 0, ease: TACTILE_EASE }}
          >
            <PocketEdgeClusters motif={design.motif} palette={palette} />
          </motion.div>

          {/* The Tactile Pocket Envelope Shell */}
          <motion.div
            className="tac-pocket-shell"
            initial={false}
            animate={
              isOpen
                ? { y: '28%', opacity: 0, scale: 0.94 }
                : { y: '0%', opacity: 1, scale: 1 }
            }
            transition={{ duration: 1.0, delay: isOpen ? 0.24 : 0, ease: TACTILE_EASE }}
          >
            {/* Envelope Back Wall */}
            <div
              className="tac-pocket-back"
              style={{
                background: `linear-gradient(160deg, ${pocketTop} 0%, ${pocketBot} 100%)`,
              }}
            >
              <TactileGrainOverlay texture={design.fabricTexture || 'velvet'} opacity={0.09} />
            </div>

            {/* Inner Stationery Card peeking & sliding upward out of pocket on open */}
            <motion.div
              className="tac-pocket-inner-card"
              style={{
                background: palette.surface || '#FFFDF9',
                borderColor: palette.border || 'rgba(200,164,93,0.45)',
                color: palette.text || '#2B0D14',
              }}
              initial={false}
              animate={
                isOpen
                  ? { y: '-56%', scale: 1.05, opacity: 1 }
                  : { y: '4%', scale: 0.96, opacity: 0.96 }
              }
              transition={{ duration: 0.95, delay: isOpen ? 0.18 : 0, ease: TACTILE_EASE }}
            >
              <span
                className="tac-inner-peek-kicker"
                style={{ color: palette.accent || '#580F1E' }}
              >
                {(wedding?.eventTitle || 'WALIMATULURUS').toUpperCase()}
              </span>
              <span
                className="tac-inner-peek-names"
                style={{ fontFamily: fonts.script || "'Great Vibes', cursive" }}
              >
                {groomShort} &amp; {brideShort}
              </span>
            </motion.div>

            {/* Front Lower Pocket Body with Side Fold Seams */}
            <div className="tac-pocket-front">
              <svg viewBox="0 0 320 230" preserveAspectRatio="none" className="tac-pocket-front-svg">
                <defs>
                  <linearGradient id={`pock-g-${template?.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={pocketTop} />
                    <stop offset="100%" stopColor={pocketBot} />
                  </linearGradient>
                </defs>
                {/* Left & Right Envelope Inner Wings */}
                <polygon points="0,0 160,118 0,230" fill={pocketBot} opacity="0.94" />
                <polygon points="320,0 160,118 320,230" fill={pocketBot} opacity="0.88" />
                {/* Front Pocket Trapezoid */}
                <polygon points="0,230 160,96 320,230" fill={`url(#pock-g-${template?.id})`} />
                {/* Subtle Foil Edge Seam Lines */}
                <polyline
                  points="0,230 160,96 320,230"
                  fill="none"
                  stroke={foilColor}
                  strokeWidth="0.9"
                  strokeOpacity="0.45"
                />
                <line x1="0" y1="0" x2="160" y2="118" stroke="#000000" strokeOpacity="0.22" strokeWidth="1" />
                <line x1="320" y1="0" x2="160" y2="118" stroke="#000000" strokeOpacity="0.22" strokeWidth="1" />
              </svg>
              <TactileGrainOverlay texture={design.fabricTexture || 'velvet'} opacity={0.1} />
              <div className="tac-pocket-date" style={{ color: coverMuted }}>
                {wedding?.dateText || 'Sabtu, 3 November 2029'}
              </div>
            </div>

            {/* Top Triangular Flap that flips upward rotateX(180deg) */}
            <motion.div
              className="tac-pocket-flap-wrap"
              style={{ transformOrigin: 'top center' }}
              initial={false}
              animate={{
                rotateX: isOpen ? 180 : 0,
                opacity: isOpen ? 0.15 : 1,
              }}
              transition={{ duration: 0.92, ease: TACTILE_EASE }}
            >
              <svg viewBox="0 0 320 155" preserveAspectRatio="none" className="tac-pocket-flap-svg">
                <defs>
                  <linearGradient id={`flap-g-${template?.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={flapBg} />
                    <stop offset="100%" stopColor={pocketBot} />
                  </linearGradient>
                  <filter id={`flap-sh-${template?.id}`} x="-10%" y="-10%" width="120%" height="130%">
                    <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000000" floodOpacity="0.34" />
                  </filter>
                </defs>
                <polygon
                  points="0,0 320,0 160,148"
                  fill={`url(#flap-g-${template?.id})`}
                  filter={`url(#flap-sh-${template?.id})`}
                />
                <polyline
                  points="8,4 160,140 312,4"
                  fill="none"
                  stroke={foilColor}
                  strokeWidth="0.9"
                  strokeOpacity="0.55"
                />
              </svg>
              {/* Foil-Stamped Couple Script Title on Top Triangular Flap */}
              <div className="tac-flap-title-wrap">
                <span className="tac-flap-kicker" style={{ color: coverMuted }}>
                  {(wedding?.eventTitle || 'WALIMATULURUS').toUpperCase()}
                </span>
                <span
                  className="tac-flap-script"
                  style={{
                    color: coverInk,
                    fontFamily: fonts.script || "'Great Vibes', cursive",
                  }}
                >
                  {groomShort} <em style={{ color: foilColor }}>&amp;</em> {brideShort}
                </span>
              </div>
            </motion.div>

            {/* Central 3D Metallic Wax Seal */}
            <motion.div
              className="tac-pocket-seal-anchor"
              initial={false}
              animate={
                isOpen
                  ? { scale: 1.18, opacity: 0, rotate: -12 }
                  : sealPressed
                    ? { scale: 0.94, opacity: 1 }
                    : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.36, ease: TACTILE_EASE }}
            >
              <motion.span
                className="tac-seal-pulse"
                style={{ borderColor: palette.sealRing || foilColor }}
                animate={{ scale: [1, 1.48], opacity: [0.6, 0] }}
                transition={{ duration: 2.3, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.button
                type="button"
                className="tac-seal-btn"
                onClick={handleSealClick}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Click to open invitation"
              >
                <CustomWaxSealSvg
                  sealMotif={design.sealMotif}
                  palette={palette}
                  groomInitial={groomInitial}
                  brideInitial={brideInitial}
                  size={84}
                />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Prompt: CLICK TO OPEN + Music Info */}
        <motion.div
          className="tac-bottom-cta-stack"
          initial={false}
          animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? 16 : 0 }}
          transition={{ duration: 0.45, ease: TACTILE_EASE }}
        >
          <button
            type="button"
            className="tac-open-label-btn"
            onClick={handleSealClick}
            style={{ color: palette.text || '#2B0D14' }}
          >
            CLICK TO OPEN
          </button>
          <span className="tac-music-caption" style={{ color: palette.muted || '#73685E' }}>
            &#9835; {wedding?.musicTitle || 'Satu Shaf Dibelakangku'}
          </span>
        </motion.div>
      </div>
    );
  }

  /* =========================================================================
     STYLE B — Blind-Debossed Bi-Fold Gatefold Doors (Ref Image 3)
     ========================================================================= */
  if (openingStyle === 'tactile-deboss-bifold') {
    const doorLeftBg = palette.coverTop || '#EFE8DB';
    const doorRightBg = palette.coverBottom || '#EAE2D3';

    return (
      <div
        className={`env-cover-root tac-cover-root tac-style-bifold ${isOpen ? 'is-opened' : ''}`}
        aria-hidden={isOpen}
      >
        {/* Left 3D Blind-Debossed Door */}
        <motion.div
          className="tac-bifold-door tac-bifold-left"
          style={{
            background: `linear-gradient(90deg, ${doorLeftBg} 0%, ${doorRightBg} 100%)`,
            transformOrigin: 'left center',
            borderRight: `1px solid ${isDarkCover ? 'rgba(212,175,55,0.28)' : 'rgba(0,0,0,0.09)'}`,
          }}
          initial={false}
          animate={{
            rotateY: isOpen ? -106 : 0,
            opacity: isOpen ? 0 : 1,
          }}
          transition={{ duration: 1.08, delay: isOpen ? 0.14 : 0, ease: TACTILE_EASE }}
        >
          <TactileGrainOverlay texture={design.fabricTexture || 'cotton'} opacity={0.07} />
          <DebossReliefArtwork motif={design.motif} palette={palette} side="left" />
        </motion.div>

        {/* Right 3D Blind-Debossed Door */}
        <motion.div
          className="tac-bifold-door tac-bifold-right"
          style={{
            background: `linear-gradient(270deg, ${doorLeftBg} 0%, ${doorRightBg} 100%)`,
            transformOrigin: 'right center',
            borderLeft: `1px solid ${isDarkCover ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.75)'}`,
          }}
          initial={false}
          animate={{
            rotateY: isOpen ? 106 : 0,
            opacity: isOpen ? 0 : 1,
          }}
          transition={{ duration: 1.08, delay: isOpen ? 0.14 : 0, ease: TACTILE_EASE }}
        >
          <TactileGrainOverlay texture={design.fabricTexture || 'cotton'} opacity={0.07} />
          <DebossReliefArtwork motif={design.motif} palette={palette} side="right" />
        </motion.div>

        {/* Center Seam Engraved Wax Seal & Foil Title Overlay */}
        <motion.div
          className="tac-bifold-center-stage"
          initial={false}
          animate={{
            opacity: isOpen ? 0 : 1,
            scale: isOpen ? 0.94 : 1,
          }}
          transition={{ duration: 0.42, ease: TACTILE_EASE }}
        >
          {showTemplateBadge && (
            <span
              className="env-template-chip"
              style={{ color: coverMuted, borderColor: palette.border }}
            >
              {template?.id} &middot; {template?.name}
            </span>
          )}

          <div className="tac-bifold-heading">
            <span className="tac-bifold-kicker" style={{ color: isDarkCover ? foilColor : coverMuted }}>
              {(wedding?.eventTitle || 'WALIMATULURUS').toUpperCase()}
            </span>
            <h2
              className="tac-bifold-names"
              style={{
                color: coverInk,
                fontFamily: fonts.script || "'Alex Brush', cursive",
              }}
            >
              {groomShort} <span style={{ color: foilColor }}>&amp;</span> {brideShort}
            </h2>
          </div>

          <div className="tac-center-seal-wrap">
            <motion.span
              className="tac-seal-pulse"
              style={{ borderColor: palette.sealRing || foilColor }}
              animate={{ scale: [1, 1.5], opacity: [0.62, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.button
              type="button"
              className="tac-seal-btn"
              onClick={handleSealClick}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              animate={sealPressed ? { scale: 0.94 } : { scale: 1 }}
              aria-label="Click to open bi-fold doors"
            >
              <CustomWaxSealSvg
                sealMotif={design.sealMotif}
                palette={palette}
                groomInitial={groomInitial}
                brideInitial={brideInitial}
                size={90}
              />
            </motion.button>
          </div>

          <div className="tac-bifold-footer">
            <span className="tac-bifold-date" style={{ color: coverMuted }}>
              {wedding?.dateText}
            </span>
            <button
              type="button"
              className="tac-open-label-btn"
              onClick={handleSealClick}
              style={{ color: coverInk }}
            >
              CLICK TO OPEN
            </button>
            <span className="tac-music-caption" style={{ color: coverMuted }}>
              &#9835; {wedding?.musicTitle || 'Satu Shaf Dibelakangku'}
            </span>
          </div>
        </motion.div>
      </div>
    );
  }

  /* =========================================================================
     STYLE C — Diagonal Cross-Fold Embossed Envelope (Ref Image 4)
     4 overlapping diagonal embossed flaps unfolding sequentially outward
     ========================================================================= */
  const flapBase = palette.coverTop || '#DCE7F0';
  const flapShade = palette.coverBottom || '#CEDEEB';
  const flapLight = palette.coverFlap || flapBase;
  const seamColor = palette.debossShadow || 'rgba(0,0,0,0.14)';

  return (
    <div
      className={`env-cover-root tac-cover-root tac-style-crossfold ${isOpen ? 'is-opened' : ''}`}
      aria-hidden={isOpen}
    >
      {/* Underlying Embossed Paper Base */}
      <motion.div
        className="tac-cf-base"
        style={{ background: flapShade }}
        initial={false}
        animate={{ opacity: isOpen ? 0 : 1 }}
        transition={{ duration: 0.95, delay: isOpen ? 0.28 : 0, ease: TACTILE_EASE }}
      />

      {/* Flap 4 (Bottom Triangle) — unfolds 3rd */}
      <motion.div
        className="tac-cf-flap tac-cf-bottom"
        style={{
          background: `linear-gradient(0deg, ${flapShade} 0%, ${flapBase} 100%)`,
          transformOrigin: 'bottom center',
        }}
        initial={false}
        animate={
          isOpen
            ? { y: '108%', rotateX: -62, opacity: 0 }
            : { y: '0%', rotateX: 0, opacity: 1 }
        }
        transition={{ duration: 0.96, delay: isOpen ? 0.24 : 0, ease: TACTILE_EASE }}
      >
        <TactileGrainOverlay texture={design.fabricTexture || 'cotton'} opacity={0.07} />
        <DebossReliefArtwork motif={design.motif} palette={palette} side="full" />
      </motion.div>

      {/* Flap 3 (Left Triangle) — unfolds 4th */}
      <motion.div
        className="tac-cf-flap tac-cf-left"
        style={{
          background: `linear-gradient(90deg, ${flapBase} 0%, ${flapShade} 100%)`,
          transformOrigin: 'left center',
        }}
        initial={false}
        animate={
          isOpen
            ? { x: '-108%', rotateY: -65, opacity: 0 }
            : { x: '0%', rotateY: 0, opacity: 1 }
        }
        transition={{ duration: 0.98, delay: isOpen ? 0.32 : 0, ease: TACTILE_EASE }}
      >
        <TactileGrainOverlay texture={design.fabricTexture || 'cotton'} opacity={0.07} />
        <DebossReliefArtwork motif={design.motif} palette={palette} side="full" />
      </motion.div>

      {/* Flap 2 (Right Triangle) — unfolds 2nd */}
      <motion.div
        className="tac-cf-flap tac-cf-right"
        style={{
          background: `linear-gradient(270deg, ${flapBase} 0%, ${flapShade} 100%)`,
          transformOrigin: 'right center',
        }}
        initial={false}
        animate={
          isOpen
            ? { x: '108%', rotateY: 65, opacity: 0 }
            : { x: '0%', rotateY: 0, opacity: 1 }
        }
        transition={{ duration: 0.96, delay: isOpen ? 0.16 : 0, ease: TACTILE_EASE }}
      >
        <TactileGrainOverlay texture={design.fabricTexture || 'cotton'} opacity={0.07} />
        <DebossReliefArtwork motif={design.motif} palette={palette} side="full" />
      </motion.div>

      {/* Flap 1 (Top Triangle) — unfolds 1st */}
      <motion.div
        className="tac-cf-flap tac-cf-top"
        style={{
          background: `linear-gradient(180deg, ${flapLight} 0%, ${flapBase} 100%)`,
          transformOrigin: 'top center',
        }}
        initial={false}
        animate={
          isOpen
            ? { y: '-108%', rotateX: 68, opacity: 0 }
            : { y: '0%', rotateX: 0, opacity: 1 }
        }
        transition={{ duration: 0.94, delay: isOpen ? 0.08 : 0, ease: TACTILE_EASE }}
      >
        <TactileGrainOverlay texture={design.fabricTexture || 'cotton'} opacity={0.07} />
        <DebossReliefArtwork motif={design.motif} palette={palette} side="full" />
      </motion.div>

      {/* Crisp Diagonal Cross-Fold Shadow Creases */}
      <motion.svg
        className="tac-cf-creases-svg"
        viewBox="0 0 360 640"
        preserveAspectRatio="none"
        aria-hidden="true"
        initial={false}
        animate={{ opacity: isOpen ? 0 : 1 }}
        transition={{ duration: 0.35 }}
      >
        <line x1="0" y1="0" x2="360" y2="640" stroke={seamColor} strokeWidth="1.4" />
        <line x1="360" y1="0" x2="0" y2="640" stroke={seamColor} strokeWidth="1.4" />
        <line x1="1" y1="0" x2="361" y2="640" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="0.8" />
        <line x1="359" y1="0" x2="-1" y2="640" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="0.8" />
      </motion.svg>

      {/* Center Intersection Wax Stamp & Editorial Copy */}
      <motion.div
        className="tac-bifold-center-stage"
        initial={false}
        animate={{ opacity: isOpen ? 0 : 1, scale: isOpen ? 0.92 : 1 }}
        transition={{ duration: 0.4, ease: TACTILE_EASE }}
      >
        {showTemplateBadge && (
          <span
            className="env-template-chip"
            style={{ color: coverMuted, borderColor: palette.border }}
          >
            {template?.id} &middot; {template?.name}
          </span>
        )}

        <div className="tac-bifold-heading">
          <span className="tac-bifold-kicker" style={{ color: coverMuted }}>
            {(wedding?.eventTitle || 'WALIMATULURUS').toUpperCase()}
          </span>
          <h2
            className="tac-bifold-names"
            style={{
              color: coverInk,
              fontFamily: fonts.script || "'Great Vibes', cursive",
            }}
          >
            {groomShort} <span style={{ color: foilColor }}>&amp;</span> {brideShort}
          </h2>
        </div>

        <div className="tac-center-seal-wrap">
          <motion.span
            className="tac-seal-pulse"
            style={{ borderColor: palette.sealRing || foilColor }}
            animate={{ scale: [1, 1.5], opacity: [0.65, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.button
            type="button"
            className="tac-seal-btn"
            onClick={handleSealClick}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            animate={sealPressed ? { scale: 0.94 } : { scale: 1 }}
            aria-label="Click to unfold cross-fold envelope"
          >
            <CustomWaxSealSvg
              sealMotif={design.sealMotif}
              palette={palette}
              groomInitial={groomInitial}
              brideInitial={brideInitial}
              size={90}
            />
          </motion.button>
        </div>

        <div className="tac-bifold-footer">
          <span className="tac-bifold-date" style={{ color: coverMuted }}>
            {wedding?.dateText}
          </span>
          <button
            type="button"
            className="tac-open-label-btn"
            onClick={handleSealClick}
            style={{ color: coverInk }}
          >
            CLICK TO OPEN
          </button>
          <span className="tac-music-caption" style={{ color: coverMuted }}>
            &#9835; {wedding?.musicTitle || 'Satu Shaf Dibelakangku'}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
