import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { CARD_TEMPLATES, TEMPLATE_LIST, WEDDINGS, getTemplateConfig } from '../data/weddings.js';
import CardOrnament, { BismillahCalligraphy, CardDivider } from './CardOrnament.jsx';
import EnvelopeCover from './EnvelopeCover.jsx';
import MusicPlayer from './MusicPlayer.jsx';
import Cinematic3DScene from './Cinematic3DScene.jsx';
import InvitationView from './InvitationView.jsx';
import TactileInvitationView from './TactileInvitationView.jsx';
import { isTactileTemplate } from '../data/tactileTemplates81To100.js';
import useCardProtection from '../hooks/useCardProtection.js';

const WHATSAPP_NUMBER = '601164142959';

const SECTION_VARIANTS = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.09,
    },
  },
};

const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

function getTimeLeft(isoDate) {
  const target = new Date(isoDate).getTime();
  if (Number.isNaN(target)) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Pure Vector Editorial Gallery Illustration (Zero External Image Files)
 */
function VectorGalleryArt({ variant, accent, accentLight }) {
  return (
    <svg viewBox="0 0 180 126" className="pm-gallery-svg" aria-hidden="true">
      <rect x="4" y="4" width="172" height="118" rx="8" fill="none" stroke={accentLight} strokeWidth="1" />
      {variant === 0 && (
        <g>
          <path
            d="M 48 106 L 48 52 C 48 26, 132 26, 132 52 L 132 106"
            fill="none"
            stroke={accent}
            strokeWidth="1.2"
            opacity="0.7"
          />
          <circle cx="82" cy="70" r="14" fill="none" stroke={accent} strokeWidth="1.5" />
          <circle cx="98" cy="70" r="14" fill="none" stroke={accentLight} strokeWidth="1.5" />
          <path d="M 90 42 L 93 48 L 90 54 L 87 48 Z" fill={accentLight} />
        </g>
      )}
      {variant === 1 && (
        <g>
          <path
            d="M 38 96 Q 68 48 90 34 Q 112 48 142 96"
            fill="none"
            stroke={accent}
            strokeWidth="1.2"
            opacity="0.65"
          />
          <ellipse cx="70" cy="66" rx="11" ry="5" transform="rotate(-32 70 66)" fill={accentLight} opacity="0.7" />
          <ellipse cx="110" cy="66" rx="11" ry="5" transform="rotate(32 110 66)" fill={accentLight} opacity="0.7" />
          <circle cx="90" cy="54" r="7" fill={accent} opacity="0.22" />
          <circle cx="90" cy="54" r="3" fill={accent} opacity="0.75" />
        </g>
      )}
      {variant === 2 && (
        <g>
          <rect
            x="64"
            y="36"
            width="52"
            height="52"
            fill="none"
            stroke={accent}
            strokeWidth="1.1"
            opacity="0.6"
          />
          <rect
            x="64"
            y="36"
            width="52"
            height="52"
            fill="none"
            stroke={accentLight}
            strokeWidth="1.1"
            transform="rotate(45 90 62)"
          />
          <circle cx="90" cy="62" r="9" fill="none" stroke={accent} strokeWidth="1.2" />
          <circle cx="90" cy="62" r="2.5" fill={accent} />
        </g>
      )}
    </svg>
  );
}

export default function PreviewModal({
  isOpen,
  initialTemplateId = 'WD001',
  liveCollections = [],
  onClose,
}) {
  const [activeTemplateId, setActiveTemplateId] = useState(initialTemplateId);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpAttendance, setRsvpAttendance] = useState('Hadir');
  const [rsvpGuests, setRsvpGuests] = useState(2);
  const [rsvpMessage, setRsvpMessage] = useState('');
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [localWishes, setLocalWishes] = useState([]);

  const scrollRef = useRef(null);
  const rsvpLockRef = useRef(false);
  const [foilProgress, setFoilProgress] = useState(0);
  const { devToolsDetected } = useCardProtection(isOpen);

  useEffect(() => {
    if (isOpen) {
      setActiveTemplateId(initialTemplateId || 'WD001');
      setEnvelopeOpen(false);
      setRsvpSubmitted(false);
    }
  }, [isOpen, initialTemplateId]);

  const allTemplates = useMemo(() => {
    const map = new Map(TEMPLATE_LIST.map((t) => [t.id, t]));
    for (const item of liveCollections) {
      if (item.templateId && item.designConfig?.palette) {
        map.set(item.templateId, {
          id: item.templateId,
          slug: item.slug,
          name: item.themeName,
          category: item.category || 'Moden',
          subtitle: item.description || item.style || '',
          coverImagePath: item.coverImagePath || '',
          palette: item.designConfig.palette,
          designConfig: item.designConfig,
          animationConfig: item.animationConfig,
          demoData: item.demoData,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) =>
      String(a.id).localeCompare(String(b.id), undefined, { numeric: true })
    );
  }, [liveCollections]);

  const template = useMemo(() => {
    const found = allTemplates.find((t) => t.id === activeTemplateId);
    return found || getTemplateConfig(activeTemplateId);
  }, [allTemplates, activeTemplateId]);

  const wedding = useMemo(() => {
    const base =
      template.demoData && template.demoData.groomShort
        ? template.demoData
        : WEDDINGS[template.slug] || WEDDINGS['aiman-nurul'];
    const liveMatch = liveCollections.find((item) => item.slug === template.slug);
    if (!liveMatch) return base;
    return {
      ...base,
      musicUrl: liveMatch.musicUrl || base.musicUrl || '',
      musicTitle: liveMatch.musicTitle || base.musicTitle || 'Satu Shaf Dibelakangku',
    };
  }, [template, liveCollections]);

  useEffect(() => {
    setLocalWishes(wedding.initialWishes || []);
    setRsvpSubmitted(false);
    setRsvpName('');
    setRsvpMessage('');
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [wedding]);

  useEffect(() => {
    if (!isOpen) return undefined;
    setCountdown(getTimeLeft(wedding.isoDate));
    const timer = setInterval(() => {
      setCountdown(getTimeLeft(wedding.isoDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, wedding.isoDate]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSelectTemplate = (tplId) => {
    setActiveTemplateId(tplId);
    setEnvelopeOpen(false);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  };

  const currentIndex = Math.max(
    0,
    allTemplates.findIndex((t) => t.id === template.id)
  );

  const handleStepTemplate = (delta) => {
    if (!allTemplates.length) return;
    const nextIdx = (currentIndex + delta + allTemplates.length) % allTemplates.length;
    handleSelectTemplate(allTemplates[nextIdx].id);
  };

  const handleReplayEnvelope = () => {
    setEnvelopeOpen(false);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    if (rsvpLockRef.current) return;
    const cleanName = rsvpName.trim().slice(0, 80);
    if (!cleanName) return;

    rsvpLockRef.current = true;
    const newWish = {
      id: `preview-${Date.now()}`,
      name: cleanName,
      attendance: rsvpAttendance,
      guests: rsvpAttendance === 'Hadir' ? Math.max(1, Math.min(10, Number(rsvpGuests || 1))) : 0,
      message: rsvpMessage.trim().slice(0, 500) || 'Selamat pengantin baru!',
      createdAt: 'Baru sahaja',
    };
    setLocalWishes((prev) => [newWish, ...prev]);
    setRsvpSubmitted(true);
    setRsvpName('');
    setRsvpMessage('');
    setTimeout(() => {
      rsvpLockRef.current = false;
    }, 600);
  };

  const palette = template?.palette || CARD_TEMPLATES.WD001.palette;
  const scrollViewport = { once: true, amount: 0.16, root: scrollRef };

  const handleCardScroll = (e) => {
    const el = e.currentTarget;
    const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
    setFoilProgress(Math.min(1, Math.max(0, el.scrollTop / maxScroll)));
  };

  const waOrderUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hai JomKahwin! Saya berminat nak tempah kad kahwin digital (Pakej Mahligai - RM40). Boleh bantu saya untuk langkah seterusnya? 💍'
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="pm-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Pratonton Template ${template.id} ${template.name}`}
        >
          <motion.div
            className="pm-dialog"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 180, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Compact Top Modal Toolbar (Next Button + Full Screen + Close) */}
            <div className="pm-toolbar pm-toolbar-compact">
              <div className="pm-nav-controls">
                <button
                  type="button"
                  className="pm-icon-btn pm-prev-btn"
                  onClick={() => handleStepTemplate(-1)}
                  title="Previous design"
                  aria-label="Previous design"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="pm-next-btn"
                  onClick={() => handleStepTemplate(1)}
                  title="Next design"
                >
                  <span>Next</span>
                  <ChevronRight size={15} />
                </button>
              </div>

              <div className="pm-toolbar-actions">
                {envelopeOpen && (
                  <button
                    type="button"
                    className="pm-icon-btn"
                    onClick={handleReplayEnvelope}
                    title="Ulang animasi sampul"
                  >
                    <RotateCcw size={15} />
                    <span>Sampul</span>
                  </button>
                )}
                <Link
                  to={`/w/${wedding.slug}`}
                  className="pm-icon-btn"
                  onClick={onClose}
                  title="Buka halaman penuh"
                >
                  <ExternalLink size={15} />
                  <span>Penuh</span>
                </Link>
                <button
                  type="button"
                  className="pm-close-btn"
                  onClick={onClose}
                  aria-label="Tutup pratonton"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Interactive Mobile Card Viewport */}
            <div
              className={`pm-phone-viewport jk-paper-grain card-protected ${
                devToolsDetected ? 'is-devtools-obscured' : ''
              }`}
              style={{
                backgroundColor: palette.bg,
                color: palette.text,
                '--pm-accent': palette.accent,
                '--pm-accent-light': palette.accentLight,
                '--pm-surface': palette.surface,
                '--pm-muted': palette.muted,
                '--pm-border': palette.border,
                '--pm-font-display': template.fonts?.display || "'Playfair Display', Georgia, serif",
                '--pm-font-script': template.fonts?.script || "'Great Vibes', cursive",
                '--pm-font-body': template.fonts?.body || "'Plus Jakarta Sans', sans-serif",
                fontFamily: template.fonts?.body || undefined,
              }}
            >
              {/* Protected Preview Veil when DevTools is Docked */}
              {devToolsDetected && (
                <div className="card-protected-veil" role="alert">
                  <div className="card-protected-badge">
                    <strong>Protected Preview</strong>
                    <span>Please close browser developer tools to view this invitation.</span>
                  </div>
                </div>
              )}

              {/* Tactile Metallic Foil Specular Highlight (shifts on scroll) */}
              <div
                className="pm-foil-sheen"
                aria-hidden="true"
                style={{
                  transform: `translateX(${(-35 + foilProgress * 160).toFixed(1)}%)`,
                  opacity: foilProgress > 0.05 && foilProgress < 0.95 ? 0.24 : 0.12,
                  background: `linear-gradient(115deg, transparent 20%, ${palette.accentLight || '#e6c873'}38 50%, transparent 80%)`,
                }}
              />

              {/* Animated SVG Ornament Backdrop (Fixed to Viewport) */}
              <div className="pm-ornament-fixed">
                <CardOrnament
                  key={`${template.id}-${envelopeOpen ? 'open' : 'closed'}`}
                  templateId={template.id}
                  palette={palette}
                  designConfig={template.designConfig}
                  animationConfig={template.animationConfig}
                  isOpen={envelopeOpen}
                />
              </div>

              {/* Auto-playing Wedding Music Player ("Satu Shaf Dibelakangku") */}
              <div className="pm-music-anchor">
                <MusicPlayer
                  shouldPlay={isOpen && envelopeOpen}
                  audioSrc={wedding.musicUrl || '/audio/satu-shaf-dibelakangku.mp3'}
                  songTitle={wedding.musicTitle || 'Satu Shaf Dibelakangku'}
                  accent={palette.accent}
                  compact
                />
              </div>

              {/* Envelope Cover Layer */}
              <EnvelopeCover
                key={`env-${template.id}`}
                template={template}
                wedding={wedding}
                isOpen={envelopeOpen}
                onOpen={() => setEnvelopeOpen(true)}
                showTemplateBadge
              />

              {/* Scrollable Main Card Content */}
              <div
                ref={scrollRef}
                onScroll={handleCardScroll}
                className={`pm-scroll-body ${envelopeOpen ? 'is-scrollable' : ''} ${
                  template.designConfig?.scene3dImage || isTactileTemplate(template)
                    ? 'is-3d-card'
                    : ''
                }`}
              >
                {/* Tactile Stationery Editorial View (WD081 - WD100) */}
                {isTactileTemplate(template) ? (
                  <TactileInvitationView
                    template={template}
                    wedding={wedding}
                    wishes={localWishes}
                    scrollViewport={scrollViewport}
                    isOpen={envelopeOpen}
                    compact
                    onSubmitRsvp={({ name, attendance, guests, message }) => {
                      setLocalWishes((prev) => [
                        {
                          id: `preview-${Date.now()}`,
                          name,
                          attendance,
                          guests,
                          message,
                          createdAt: 'Baru sahaja',
                        },
                        ...prev,
                      ]);
                    }}
                  />
                ) : template.designConfig?.scene3dImage ? (
                  <>
                    <Cinematic3DScene
                      sceneImage={template.designConfig.scene3dImage}
                      groomShort={wedding.groomShort}
                      brideShort={wedding.brideShort}
                      eventTitle={wedding.eventTitle}
                      dateText={wedding.dateText}
                      accent={palette.accentLight || palette.accent}
                      cardBg={palette.surface || '#faf7f2'}
                      isOpen={envelopeOpen}
                      compact
                    />
                    <InvitationView
                      wedding={wedding}
                      palette={palette}
                      scrollViewport={scrollViewport}
                      wishes={localWishes}
                      compact
                      onSubmitRsvp={({ name, attendance, guests, message }) => {
                        setLocalWishes((prev) => [
                          {
                            id: `preview-${Date.now()}`,
                            name,
                            attendance,
                            guests,
                            message,
                            createdAt: 'Just now',
                          },
                          ...prev,
                        ]);
                      }}
                    />
                  </>
                ) : (
                  <>
                {/* Section 1: Nama Pengantin */}
                <motion.section
                  key={`hero-${template.id}-${envelopeOpen}`}
                  className="pm-section pm-hero-section"
                  variants={SECTION_VARIANTS}
                  initial="hidden"
                  animate={envelopeOpen ? 'visible' : 'hidden'}
                >
                  {(template.id === 'WD003' ||
                    template.designConfig?.layout === 'islamic-mihrab' ||
                    Boolean(template.designConfig?.scene3dImage)) && (
                    <BismillahCalligraphy
                      color={palette.accent}
                      accent={palette.accentLight}
                    />
                  )}

                  <motion.span variants={ITEM_VARIANTS} className="pm-kicker">
                    {wedding.eventTitle}
                  </motion.span>

                  <motion.p variants={ITEM_VARIANTS} className="pm-hosts">
                    {wedding.hosts}
                  </motion.p>

                  <motion.p variants={ITEM_VARIANTS} className="pm-greeting">
                    {wedding.greeting}
                  </motion.p>

                  <motion.div variants={ITEM_VARIANTS} className="pm-names-block">
                    <h2 className="pm-script-name font-script">{wedding.groomShort}</h2>
                    <span className="pm-amp">&amp;</span>
                    <h2 className="pm-script-name font-script">{wedding.brideShort}</h2>
                  </motion.div>

                  <motion.div variants={ITEM_VARIANTS} className="pm-full-names">
                    <div>{wedding.groomFull}</div>
                    <span className="pm-full-sep">bersama</span>
                    <div>{wedding.brideFull}</div>
                  </motion.div>
                </motion.section>

                <CardDivider
                  templateId={template.id}
                  palette={palette}
                  viewport={scrollViewport}
                />

                {/* Section 2: Kiraan Detik */}
                <motion.section
                  className="pm-section"
                  variants={SECTION_VARIANTS}
                  initial="hidden"
                  whileInView="visible"
                  viewport={scrollViewport}
                >
                  <motion.h3 variants={ITEM_VARIANTS} className="pm-sec-heading">
                    Kiraan Detik Hari Bahagia
                  </motion.h3>
                  <motion.div variants={ITEM_VARIANTS} className="pm-countdown-grid">
                    {[
                      { label: 'Hari', val: countdown.days },
                      { label: 'Jam', val: countdown.hours },
                      { label: 'Minit', val: countdown.minutes },
                      { label: 'Saat', val: countdown.seconds },
                    ].map((unit) => (
                      <div key={unit.label} className="pm-cd-box">
                        <span className="pm-cd-num">{String(unit.val).padStart(2, '0')}</span>
                        <span className="pm-cd-lbl">{unit.label}</span>
                      </div>
                    ))}
                  </motion.div>
                </motion.section>

                <CardDivider
                  templateId={template.id}
                  palette={palette}
                  viewport={scrollViewport}
                />

                {/* Section 3: Lokasi Dewan & Atur Cara */}
                <motion.section
                  className="pm-section"
                  variants={SECTION_VARIANTS}
                  initial="hidden"
                  whileInView="visible"
                  viewport={scrollViewport}
                >
                  <motion.h3 variants={ITEM_VARIANTS} className="pm-sec-heading">
                    Tarikh &amp; Lokasi Dewan
                  </motion.h3>

                  <motion.div variants={ITEM_VARIANTS} className="pm-info-panel">
                    <div className="pm-info-row">
                      <Calendar size={15} />
                      <div>
                        <strong>{wedding.dateText}</strong>
                        <small>{wedding.hijriText}</small>
                      </div>
                    </div>
                    <div className="pm-info-row">
                      <Clock size={15} />
                      <div>
                        <strong>{wedding.timeText}</strong>
                      </div>
                    </div>
                    <div className="pm-info-row">
                      <MapPin size={15} />
                      <div>
                        <strong>{wedding.venueName}</strong>
                        <small>{wedding.venueAddress}</small>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div variants={ITEM_VARIANTS} className="pm-map-actions">
                    <a
                      href={wedding.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pm-btn-outline"
                    >
                      <MapPin size={14} /> Google Maps
                    </a>
                    <a
                      href={wedding.wazeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pm-btn-outline"
                    >
                      <Navigation size={14} /> Waze
                    </a>
                  </motion.div>

                  <motion.div variants={ITEM_VARIANTS} className="pm-schedule-list">
                    {(wedding.schedule || []).map((item, idx) => (
                      <div key={`${item.time}-${idx}`} className="pm-sched-item">
                        <span className="pm-sched-time">{item.time}</span>
                        <span className="pm-sched-title">{item.title}</span>
                      </div>
                    ))}
                  </motion.div>
                </motion.section>

                <CardDivider
                  templateId={template.id}
                  palette={palette}
                  viewport={scrollViewport}
                />

                {/* Section 4: Galeri Foto (Vector Illustrated Frames) */}
                <motion.section
                  className="pm-section"
                  variants={SECTION_VARIANTS}
                  initial="hidden"
                  whileInView="visible"
                  viewport={scrollViewport}
                >
                  <motion.h3 variants={ITEM_VARIANTS} className="pm-sec-heading">
                    Galeri Momen
                  </motion.h3>

                  <div className="pm-gallery-grid">
                    {(wedding.galleryCaptions || [
                      { title: 'Pertunangan', subtitle: '2026' },
                      { title: 'Pra-Perkahwinan', subtitle: '2027' },
                      { title: 'Kenangan Abadi', subtitle: wedding.title },
                    ]).map((cap, idx) => (
                      <motion.div key={cap.title} variants={ITEM_VARIANTS} className="pm-gallery-card">
                        <VectorGalleryArt
                          variant={idx % 3}
                          accent={palette.accent}
                          accentLight={palette.accentLight}
                        />
                        <div className="pm-gallery-meta">
                          <strong>{cap.title}</strong>
                          <span>{cap.subtitle}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.section>

                <CardDivider
                  templateId={template.id}
                  palette={palette}
                  viewport={scrollViewport}
                />

                {/* Section 5: Borang RSVP & Ucapan */}
                <motion.section
                  className="pm-section"
                  variants={SECTION_VARIANTS}
                  initial="hidden"
                  whileInView="visible"
                  viewport={scrollViewport}
                >
                  <motion.h3 variants={ITEM_VARIANTS} className="pm-sec-heading">
                    Pengesahan Kehadiran (RSVP)
                  </motion.h3>

                  {rsvpSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="pm-rsvp-done"
                    >
                      <CheckCircle2 size={28} />
                      <strong>Terima kasih atas pengesahan anda!</strong>
                      <p>Ucapan &amp; RSVP anda telah direkodkan dalam pratonton ini.</p>
                      <button
                        type="button"
                        className="pm-btn-outline"
                        onClick={() => setRsvpSubmitted(false)}
                      >
                        Hantar Ucapan Lain
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      variants={ITEM_VARIANTS}
                      className="pm-rsvp-form"
                      onSubmit={handleRsvpSubmit}
                    >
                      <input
                        type="text"
                        className="pm-input"
                        placeholder="Nama penuh anda"
                        value={rsvpName}
                        onChange={(e) => setRsvpName(e.target.value)}
                        required
                      />
                      <div className="pm-rsvp-row">
                        <select
                          className="pm-input"
                          value={rsvpAttendance}
                          onChange={(e) => setRsvpAttendance(e.target.value)}
                        >
                          <option value="Hadir">Hadir</option>
                          <option value="Tidak Hadir">Tidak Hadir</option>
                        </select>
                        {rsvpAttendance === 'Hadir' && (
                          <input
                            type="number"
                            min="1"
                            max="10"
                            className="pm-input"
                            value={rsvpGuests}
                            onChange={(e) => setRsvpGuests(e.target.value)}
                            aria-label="Bilangan tetamu"
                          />
                        )}
                      </div>
                      <textarea
                        rows={2}
                        className="pm-input"
                        placeholder="Tulis doa atau ucapan buat pengantin..."
                        value={rsvpMessage}
                        onChange={(e) => setRsvpMessage(e.target.value)}
                      />
                      <button type="submit" className="pm-btn-solid">
                        <Send size={14} /> Hantar RSVP
                      </button>
                    </motion.form>
                  )}

                  {localWishes.length > 0 && (
                    <motion.div variants={ITEM_VARIANTS} className="pm-wishes-list">
                      {localWishes.slice(0, 4).map((w) => (
                        <div key={w.id} className="pm-wish-card">
                          <p className="pm-wish-msg">&ldquo;{w.message}&rdquo;</p>
                          <div className="pm-wish-foot">
                            <strong>{w.name}</strong>
                            <span>{w.attendance}</span>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </motion.section>
                  </>
                )}

                {/* Bottom Order Bar inside Card */}
                <div className="pm-card-footer">
                  <a
                    href={waOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pm-btn-solid"
                  >
                    Tempah Template {template.id} ({template.name})
                  </a>
                  <span className="pm-credit">JOMKAHWIN.MUXXDEV.COM</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
