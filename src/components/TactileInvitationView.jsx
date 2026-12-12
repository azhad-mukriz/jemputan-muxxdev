import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Gift,
  MailOpen,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  QrCode,
  Send,
  X,
} from 'lucide-react';
import { BismillahCalligraphy } from './CardOrnament.jsx';
import {
  CoupleMonogramCrest,
  EditorialCardFrameSvg,
  ItineraryMilestoneIcon,
  TactileGrainOverlay,
  VenueLineArtVignette,
} from './TactileStationeryArt.jsx';

const EASE = [0.22, 1, 0.36, 1];

const SECTION_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: EASE, staggerChildren: 0.07 },
  },
};

const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: EASE },
  },
};

const MALAY_MONTHS = [
  'JANUARI',
  'FEBRUARI',
  'MAC',
  'APRIL',
  'MEI',
  'JUN',
  'JULAI',
  'OGOS',
  'SEPTEMBER',
  'OKTOBER',
  'NOVEMBER',
  'DISEMBER',
];

const MALAY_DAYS = ['AHAD', 'ISNIN', 'SELASA', 'RABU', 'KHAMIS', 'JUMAAT', 'SABTU'];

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

function pad2(n) {
  return String(n).padStart(2, '0');
}

function parseEditorialDate(wedding) {
  const d = new Date(wedding?.isoDate);
  const raw = String(wedding?.dateText || '').trim();
  const commaDay = raw.includes(',') ? raw.split(',')[0].trim().toUpperCase() : '';

  if (!Number.isNaN(d.getTime())) {
    return {
      dayName: commaDay || MALAY_DAYS[d.getDay()],
      dayNum: pad2(d.getDate()),
      monthName: MALAY_MONTHS[d.getMonth()],
      year: String(d.getFullYear()),
    };
  }
  return {
    dayName: commaDay || 'SABTU',
    dayNum: '21',
    monthName: 'NOVEMBER',
    year: '2029',
  };
}

function triggerIcsDownload(wedding) {
  const start = new Date(wedding.isoDate);
  const validStart = Number.isNaN(start.getTime()) ? new Date() : start;
  const end = new Date(validStart.getTime() + 4 * 60 * 60 * 1000);
  const fmt = (dt) => dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Jemputan MuxxDev//Tactile Stationery//MS',
    'BEGIN:VEVENT',
    `DTSTART:${fmt(validStart)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${wedding.eventTitle || 'Walimatulurus'} ${wedding.groomShort} & ${wedding.brideShort}`,
    `LOCATION:${wedding.venueName}${wedding.venueAddress ? `, ${wedding.venueAddress}` : ''}`,
    `DESCRIPTION:Majlis Perkahwinan ${wedding.groomFull} & ${wedding.brideFull}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${wedding.slug || 'jemputan'}-save-the-date.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function copyTextSafe(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => {});
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  } catch {
    // Ignore fallback errors
  }
  return Promise.resolve();
}

/**
 * Stylized DuitNow QR Graphic for Money Gift Modal
 */
function DuitNowQrGraphic({ accent = '#580F1E', foil = '#C8A45D' }) {
  return (
    <div className="tac-qr-frame" style={{ borderColor: foil }}>
      <div className="tac-qr-header" style={{ background: '#ED2E67' }}>
        <span>DuitNow QR</span>
      </div>
      <svg viewBox="0 0 120 120" className="tac-qr-svg" aria-label="DuitNow QR Code">
        <rect width="120" height="120" fill="#ffffff" />
        {/* Finder patterns */}
        {[
          [8, 8],
          [84, 8],
          [8, 84],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x},${y})`}>
            <rect width="28" height="28" rx="4" fill="none" stroke={accent} strokeWidth="4" />
            <rect x="8" y="8" width="12" height="12" rx="2" fill={accent} />
          </g>
        ))}
        {/* Data matrix cells */}
        {[
          [44, 12], [56, 12], [68, 12], [44, 24], [62, 24], [50, 36], [68, 36],
          [12, 46], [24, 46], [36, 46], [78, 46], [96, 46], [104, 46],
          [12, 58], [30, 58], [84, 58], [102, 58],
          [12, 70], [24, 70], [44, 70], [74, 70], [92, 70],
          [44, 84], [58, 84], [74, 84], [90, 84], [104, 84],
          [44, 98], [64, 98], [82, 98], [98, 98],
        ].map(([x, y], i) => (
          <rect key={`c-${i}`} x={x} y={y} width="7" height="7" rx="1.5" fill={accent} opacity="0.9" />
        ))}
        {/* Center DuitNow Pink Badge */}
        <circle cx="60" cy="60" r="13" fill="#ED2E67" />
        <text x="60" y="64" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700" fontFamily="sans-serif">
          DN
        </text>
      </svg>
    </div>
  );
}

/**
 * Editorial Vector Gallery Illustration matching the template palette
 */
function EditorialGalleryArt({ idx, accent, foil }) {
  return (
    <svg viewBox="0 0 160 110" className="tac-gal-svg" aria-hidden="true">
      <rect x="4" y="4" width="152" height="102" fill="none" stroke={foil} strokeWidth="0.9" opacity="0.7" />
      {idx === 0 && (
        <g fill="none" stroke={accent} strokeWidth="1.2">
          <path d="M 42 94 L 42 46 C 42 22, 118 22, 118 46 L 118 94" opacity="0.65" />
          <circle cx="72" cy="60" r="12" />
          <circle cx="88" cy="60" r="12" stroke={foil} />
        </g>
      )}
      {idx === 1 && (
        <g fill="none" stroke={accent} strokeWidth="1.15">
          <path d="M 32 84 Q 80 20 128 84" opacity="0.65" />
          <ellipse cx="64" cy="56" rx="11" ry="4.5" transform="rotate(-28 64 56)" fill={foil} fillOpacity="0.45" stroke="none" />
          <ellipse cx="96" cy="56" rx="11" ry="4.5" transform="rotate(28 96 56)" fill={foil} fillOpacity="0.45" stroke="none" />
          <circle cx="80" cy="46" r="5" stroke={foil} />
        </g>
      )}
      {idx === 2 && (
        <g transform="translate(80,55)" fill="none" stroke={accent} strokeWidth="1.1">
          <rect x="-22" y="-22" width="44" height="44" opacity="0.55" />
          <rect x="-22" y="-22" width="44" height="44" transform="rotate(45)" stroke={foil} />
          <circle r="7" />
        </g>
      )}
    </svg>
  );
}

export default function TactileInvitationView({
  template,
  wedding,
  wishes = [],
  onSubmitRsvp,
  submittingRsvp = false,
  scrollViewport = { once: true, amount: 0.14 },
  compact = false,
  isOpen = true,
}) {
  const [countdown, setCountdown] = useState(() => getTimeLeft(wedding?.isoDate));
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [rsvpDrawerOpen, setRsvpDrawerOpen] = useState(false);
  const [copiedBank, setCopiedBank] = useState(false);

  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [attendance, setAttendance] = useState('Hadir');
  const [guestCount, setGuestCount] = useState(2);
  const [guestWish, setGuestWish] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const submitLockRef = useRef(false);

  useEffect(() => {
    setCountdown(getTimeLeft(wedding?.isoDate));
    const timer = setInterval(() => setCountdown(getTimeLeft(wedding?.isoDate)), 1000);
    return () => clearInterval(timer);
  }, [wedding?.isoDate]);

  if (!wedding) return null;

  const palette = template?.palette || {};
  const design = template?.designConfig || {};
  const fonts = template?.fonts || design.fonts || {};

  const accent = palette.accent || '#580F1E';
  const foil = palette.accentLight || '#C8A45D';
  const textInk = palette.text || '#2B2623';
  const mutedInk = palette.muted || '#73685E';
  const surface = palette.surface || '#FFFDF9';
  const borderHairline = palette.border || 'rgba(200, 164, 93, 0.4)';

  const groomInitial = (wedding.groomShort || 'A').charAt(0).toUpperCase();
  const brideInitial = (wedding.brideShort || 'N').charAt(0).toUpperCase();
  const edDate = parseEditorialDate(wedding);

  // Build 3-column itinerary strip (Akad Nikah | Jamuan / Resepsi | Sesi Bergambar)
  const rawSchedule = Array.isArray(wedding.schedule) ? wedding.schedule : [];
  const itineraryColumns =
    rawSchedule.length >= 3
      ? rawSchedule.slice(0, 3).map((item, idx) => ({
          time: item.time,
          title: item.title,
          icon: item.icon || (idx === 0 ? 'rings' : idx === 1 ? 'banquet' : 'camera'),
        }))
      : [
          { time: '10:30 AM', title: 'Akad Nikah', icon: 'rings' },
          { time: '12:30 PM', title: 'Jamuan & Resepsi', icon: 'banquet' },
          { time: '2:30 PM', title: 'Sesi Bergambar', icon: 'camera' },
        ];

  const mapsUrl =
    wedding.googleMapsUrl ||
    `https://maps.google.com/?q=${encodeURIComponent(wedding.venueName || 'Kuala Lumpur')}`;
  const wazeUrl =
    wedding.wazeUrl ||
    `https://waze.com/ul?q=${encodeURIComponent(wedding.venueName || 'Kuala Lumpur')}`;
  const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `${wedding.eventTitle || 'Walimatulurus'} ${wedding.groomShort} & ${wedding.brideShort}`
  )}&location=${encodeURIComponent(`${wedding.venueName}, ${wedding.venueAddress || ''}`)}`;

  const handleCopyAccount = () => {
    if (!wedding.giftBank?.accountNumber) return;
    copyTextSafe(wedding.giftBank.accountNumber.replace(/\s+/g, ''));
    setCopiedBank(true);
    setTimeout(() => setCopiedBank(false), 2200);
  };

  const handleRsvpSubmit = async (e) => {
    e.preventDefault();
    if (submitLockRef.current || submittingRsvp) return;
    const cleanName = guestName.trim().slice(0, 80);
    if (!cleanName) return;

    submitLockRef.current = true;
    try {
      if (onSubmitRsvp) {
        await onSubmitRsvp({
          name: cleanName,
          phone: guestPhone.trim(),
          attendance,
          guests: attendance === 'Hadir' ? Number(guestCount || 1) : 0,
          message: guestWish.trim().slice(0, 500) || 'Tahniah & semoga berbahagia hingga ke Jannah!',
        });
      }
      setSubmitted(true);
      setGuestName('');
      setGuestPhone('');
      setGuestWish('');
    } finally {
      submitLockRef.current = false;
    }
  };

  const parents = String(wedding.hosts || '')
    .split(/\s*&\s*/)
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div
      className={`tac-inv-root ${compact ? 'is-compact' : ''}`}
      style={{
        backgroundColor: palette.bg || '#FAF7F2',
        color: textInk,
        fontFamily: fonts.body || "'Plus Jakarta Sans', sans-serif",
        '--tac-accent': accent,
        '--tac-foil': foil,
        '--tac-ink': textInk,
        '--tac-muted': mutedInk,
        '--tac-surface': surface,
        '--tac-border': borderHairline,
      }}
    >
      {/* =====================================================================
          HERO EDITORIAL STATIONERY CARD (Inspired by Ref Image 1)
          Asymmetric Frame • Monogram Crest • Script Names • 3-Col Date • Venue • 3-Col Itinerary
          ===================================================================== */}
      <motion.section
        className="tac-hero-sheet"
        style={{ backgroundColor: surface }}
        variants={SECTION_VARIANTS}
        initial="hidden"
        animate={isOpen ? 'visible' : 'hidden'}
      >
        <TactileGrainOverlay texture={design.fabricTexture || 'cotton'} opacity={0.04} />
        <EditorialCardFrameSvg frameStyle={design.frameStyle} palette={palette} />

        <div className="tac-hero-inner">
          {design.showBismillah && (
            <motion.div variants={ITEM_VARIANTS} className="tac-bismillah">
              <BismillahCalligraphy color={accent} accent={foil} />
            </motion.div>
          )}

          {/* Interlocking Couple Monogram Crest & Subtitle */}
          <motion.div variants={ITEM_VARIANTS} className="tac-crest-block">
            <CoupleMonogramCrest
              groomInitial={groomInitial}
              brideInitial={brideInitial}
              accent={accent}
              foil={foil}
            />
            <span className="tac-kicker" style={{ color: mutedInk }}>
              {(wedding.eventTitle || 'WALIMATULURUS').toUpperCase()}
            </span>
          </motion.div>

          {/* Host Parents & Invitation Line */}
          {parents.length > 0 && (
            <motion.div variants={ITEM_VARIANTS} className="tac-hosts-block">
              <p className="tac-hosts-names" style={{ fontFamily: fonts.display }}>
                {parents.length >= 2 ? `${parents[0]} & ${parents.slice(1).join(' & ')}` : parents[0]}
              </p>
              <p className="tac-greeting" style={{ color: mutedInk }}>
                {wedding.greeting}
              </p>
            </motion.div>
          )}

          {/* Calligraphic Couple Hero with Miniature Theme Flourishes Flanking '&' */}
          <motion.div variants={ITEM_VARIANTS} className="tac-couple-hero">
            <h1
              className="tac-script-name"
              style={{
                color: accent,
                fontFamily: fonts.script || "'Great Vibes', cursive",
              }}
            >
              {wedding.groomShort}
            </h1>

            <div className="tac-amp-flourish" aria-hidden="true">
              <span className="tac-flourish-line" style={{ background: foil }} />
              <svg width="14" height="10" viewBox="0 0 14 10">
                <path d="M 1 5 Q 7 0 13 5 Q 7 10 1 5 Z" fill={foil} opacity="0.82" />
              </svg>
              <span
                className="tac-hero-amp"
                style={{ color: foil, fontFamily: fonts.display || "'Cormorant Garamond', serif" }}
              >
                &amp;
              </span>
              <svg width="14" height="10" viewBox="0 0 14 10">
                <path d="M 1 5 Q 7 0 13 5 Q 7 10 1 5 Z" fill={foil} opacity="0.82" />
              </svg>
              <span className="tac-flourish-line" style={{ background: foil }} />
            </div>

            <h1
              className="tac-script-name"
              style={{
                color: accent,
                fontFamily: fonts.script || "'Great Vibes', cursive",
              }}
            >
              {wedding.brideShort}
            </h1>

            {(wedding.groomFull || wedding.brideFull) && (
              <div className="tac-full-names" style={{ color: mutedInk }}>
                <span>{wedding.groomFull}</span>
                <small style={{ color: foil }}>bersama</small>
                <span>{wedding.brideFull}</span>
              </div>
            )}
          </motion.div>

          {/* 3-Column Split Date & Time Grid (DAY | LARGE NUMERIC DATE + MONTH + YEAR | TIME) */}
          <motion.div
            variants={ITEM_VARIANTS}
            className="tac-date-grid"
            style={{ borderColor: borderHairline }}
          >
            <div className="tac-date-col tac-date-left">
              <span className="tac-date-label" style={{ color: mutedInk }}>
                HARI
              </span>
              <strong className="tac-date-side-val" style={{ fontFamily: fonts.display }}>
                {edDate.dayName}
              </strong>
            </div>

            <div className="tac-date-col tac-date-center" style={{ borderColor: borderHairline }}>
              <span className="tac-date-month" style={{ color: foil }}>
                {edDate.monthName}
              </span>
              <strong
                className="tac-date-big-num"
                style={{ color: accent, fontFamily: fonts.display }}
              >
                {edDate.dayNum}
              </strong>
              <span className="tac-date-year" style={{ color: mutedInk }}>
                {edDate.year}
              </span>
            </div>

            <div className="tac-date-col tac-date-right">
              <span className="tac-date-label" style={{ color: mutedInk }}>
                MASA
              </span>
              <strong className="tac-date-side-val" style={{ fontFamily: fonts.display }}>
                {wedding.timeText || '11:30 AM – 4:00 PM'}
              </strong>
            </div>
          </motion.div>

          {wedding.hijriText && (
            <motion.p variants={ITEM_VARIANTS} className="tac-hijri-line" style={{ color: mutedInk }}>
              {wedding.hijriText}
            </motion.p>
          )}

          {/* Custom Line-Art Venue Vignette + Venue Details */}
          <motion.div variants={ITEM_VARIANTS} className="tac-venue-block">
            <VenueLineArtVignette
              venueArt={design.venueArt}
              color={accent}
              accent={foil}
            />
            <h3 className="tac-venue-name" style={{ fontFamily: fonts.display }}>
              {wedding.venueName}
            </h3>
            {wedding.venueAddress && (
              <p className="tac-venue-address" style={{ color: mutedInk }}>
                {wedding.venueAddress}
              </p>
            )}
            <div className="tac-action-pill-row">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tac-outline-pill"
                style={{ borderColor: borderHairline, color: textInk }}
              >
                <MapPin size={13} strokeWidth={1.7} style={{ color: accent }} />
                <span>Google Maps</span>
              </a>
              <a
                href={wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tac-outline-pill"
                style={{ borderColor: borderHairline, color: textInk }}
              >
                <Navigation size={13} strokeWidth={1.7} style={{ color: accent }} />
                <span>Waze</span>
              </a>
            </div>
          </motion.div>

          {/* 3-Column Itinerary Strip with Crisp Outline Icons & Vertical Hairlines */}
          <motion.div
            variants={ITEM_VARIANTS}
            className="tac-itinerary-strip"
            style={{ borderColor: borderHairline }}
          >
            {itineraryColumns.map((col, idx) => (
              <div
                key={`${col.title}-${idx}`}
                className="tac-itin-col"
                style={idx > 0 ? { borderLeft: `1px solid ${borderHairline}` } : undefined}
              >
                <ItineraryMilestoneIcon
                  type={col.icon}
                  color={accent}
                  accent={foil}
                  porcelain={design.itineraryStyle === 'porcelain'}
                />
                <span className="tac-itin-time" style={{ color: foil }}>
                  {col.time}
                </span>
                <strong className="tac-itin-title">{col.title}</strong>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* =====================================================================
          SECTION 2: LIVE COUNTDOWN + ADD TO CALENDAR
          ===================================================================== */}
      <motion.section
        className="tac-card-section"
        style={{ backgroundColor: surface, borderColor: borderHairline }}
        variants={SECTION_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        <motion.p variants={ITEM_VARIANTS} className="tac-sec-kicker" style={{ color: foil }}>
          MENGHITUNG HARI
        </motion.p>
        <motion.div variants={ITEM_VARIANTS} className="tac-cd-grid">
          {[
            { val: pad2(countdown.days), lbl: 'HARI' },
            { val: pad2(countdown.hours), lbl: 'JAM' },
            { val: pad2(countdown.minutes), lbl: 'MINIT' },
            { val: pad2(countdown.seconds), lbl: 'SAAT' },
          ].map((u) => (
            <div key={u.lbl} className="tac-cd-cell" style={{ borderColor: borderHairline }}>
              <span className="tac-cd-num" style={{ color: accent, fontFamily: fonts.display }}>
                {u.val}
              </span>
              <span className="tac-cd-lbl" style={{ color: mutedInk }}>
                {u.lbl}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.div variants={ITEM_VARIANTS} className="tac-action-pill-row">
          <button
            type="button"
            className="tac-outline-pill"
            style={{ borderColor: borderHairline, color: textInk }}
            onClick={() => triggerIcsDownload(wedding)}
          >
            <Calendar size={13} strokeWidth={1.7} style={{ color: accent }} />
            <span>Add to Calendar (.ics)</span>
          </button>
          <a
            href={googleCalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tac-outline-pill"
            style={{ borderColor: borderHairline, color: textInk }}
          >
            <Calendar size={13} strokeWidth={1.7} style={{ color: accent }} />
            <span>Google Calendar</span>
          </a>
        </motion.div>
      </motion.section>

      {/* =====================================================================
          SECTION 3: EDITORIAL COUPLE GALLERY
          ===================================================================== */}
      <motion.section
        className="tac-card-section"
        style={{ backgroundColor: surface, borderColor: borderHairline }}
        variants={SECTION_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        <motion.p variants={ITEM_VARIANTS} className="tac-sec-kicker" style={{ color: foil }}>
          GALERI MOMEN
        </motion.p>
        <motion.div variants={ITEM_VARIANTS} className="tac-gallery-grid">
          {(
            wedding.galleryCaptions || [
              { title: 'Pertunangan', subtitle: '2028' },
              { title: 'Pra-Perkahwinan', subtitle: template?.name || 'Bespoke' },
              { title: 'Kenangan Abadi', subtitle: `${wedding.groomShort} & ${wedding.brideShort}` },
            ]
          ).map((cap, idx) => (
            <div
              key={`${cap.title}-${idx}`}
              className="tac-gal-card"
              style={{ borderColor: borderHairline }}
            >
              <EditorialGalleryArt idx={idx % 3} accent={accent} foil={foil} />
              <div className="tac-gal-meta">
                <strong>{cap.title}</strong>
                <span style={{ color: mutedInk }}>{cap.subtitle}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.section>

      {/* =====================================================================
          SECTION 4: DUITNOW QR MONEY GIFT & FAMILY CONTACTS
          ===================================================================== */}
      <motion.section
        className="tac-card-section"
        style={{ backgroundColor: surface, borderColor: borderHairline }}
        variants={SECTION_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        <motion.p variants={ITEM_VARIANTS} className="tac-sec-kicker" style={{ color: foil }}>
          SALAM KAUT &amp; HUBUNGI
        </motion.p>

        <motion.div variants={ITEM_VARIANTS} className="tac-action-pill-row">
          {wedding.giftBank?.accountNumber && (
            <button
              type="button"
              className="tac-solid-pill"
              style={{ background: accent, color: '#ffffff' }}
              onClick={() => setQrModalOpen(true)}
            >
              <QrCode size={14} />
              <span>DuitNow QR &amp; Hadiah</span>
            </button>
          )}
          <button
            type="button"
            className="tac-outline-pill"
            style={{ borderColor: accent, color: accent }}
            onClick={() => {
              setSubmitted(false);
              setRsvpDrawerOpen(true);
            }}
          >
            <MailOpen size={14} />
            <span>Buka RSVP &amp; Ucapan</span>
          </button>
        </motion.div>

        {Array.isArray(wedding.contacts) && wedding.contacts.length > 0 && (
          <motion.div variants={ITEM_VARIANTS} className="tac-contacts-list">
            {wedding.contacts.map((c, idx) => {
              const digits = String(c.phone || '').replace(/[^\d+]/g, '');
              const waDigits = digits.replace(/^\+/, '');
              return (
                <div
                  key={`${c.name}-${idx}`}
                  className="tac-contact-row"
                  style={{ borderColor: borderHairline }}
                >
                  <span className="tac-contact-name">{c.name}</span>
                  <div className="tac-contact-actions">
                    <a
                      href={`https://wa.me/${waDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tac-icon-circle"
                      style={{ borderColor: borderHairline, color: accent }}
                      aria-label={`WhatsApp ${c.name}`}
                    >
                      <MessageCircle size={14} />
                    </a>
                    <a
                      href={`tel:${digits}`}
                      className="tac-icon-circle"
                      style={{ borderColor: borderHairline, color: accent }}
                      aria-label={`Call ${c.name}`}
                    >
                      <Phone size={14} />
                    </a>
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
      </motion.section>

      {/* =====================================================================
          SECTION 5: GUESTBOOK WISHES FEED
          ===================================================================== */}
      <motion.section
        className="tac-card-section"
        style={{ backgroundColor: surface, borderColor: borderHairline }}
        variants={SECTION_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        <motion.p variants={ITEM_VARIANTS} className="tac-sec-kicker" style={{ color: foil }}>
          UCAPAN &amp; DOA TETAMU
        </motion.p>
        <motion.div variants={ITEM_VARIANTS} className="tac-wishes-list">
          {wishes.length === 0 ? (
            <p className="tac-empty-note" style={{ color: mutedInk }}>
              Titipkan doa &amp; ucapan manis buat pasangan mempelai melalui butang RSVP.
            </p>
          ) : (
            wishes.slice(0, 6).map((w) => (
              <div
                key={w.id || `${w.name}-${w.createdAt}`}
                className="tac-wish-item"
                style={{ borderColor: borderHairline }}
              >
                <p className="tac-wish-quote">&ldquo;{w.message}&rdquo;</p>
                <div className="tac-wish-foot">
                  <strong>{w.name}</strong>
                  <span style={{ color: foil }}>
                    {w.attendance === 'Hadir' && w.guests ? `Hadir · ${w.guests} pax` : w.attendance}
                  </span>
                </div>
              </div>
            ))
          )}
        </motion.div>
      </motion.section>

      {/* Editorial Footer Credit */}
      <footer className="kk-credit" style={{ paddingTop: '6px' }}>
        <div>Koleksi Eksklusif Jemputan by MuxxDev</div>
        <Link to="/" className="kk-credit-brand" style={{ color: accent }}>
          JOMKAHWIN.MUXXDEV.COM
        </Link>
      </footer>

      {/* =====================================================================
          DUITNOW QR MONEY GIFT MODAL
          ===================================================================== */}
      <AnimatePresence>
        {qrModalOpen && wedding.giftBank && (
          <motion.div
            className="tac-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQrModalOpen(false)}
          >
            <motion.div
              className="tac-modal-sheet"
              style={{ background: surface, color: textInk, borderColor: borderHairline }}
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.34, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="tac-modal-close"
                onClick={() => setQrModalOpen(false)}
                aria-label="Tutup modal DuitNow QR"
              >
                <X size={16} />
              </button>
              <div className="tac-modal-head">
                <Gift size={18} style={{ color: foil }} />
                <span className="tac-sec-kicker" style={{ color: foil, margin: 0 }}>
                  SALAM KAUT &middot; DUITNOW QR
                </span>
              </div>
              <DuitNowQrGraphic accent={accent} foil={foil} />
              <div className="tac-qr-bank-info">
                <strong>{wedding.giftBank.bank}</strong>
                <span>{wedding.giftBank.accountName}</span>
                <code>{wedding.giftBank.accountNumber}</code>
              </div>
              <button
                type="button"
                className="tac-solid-pill"
                style={{ background: accent, color: '#ffffff', width: '100%' }}
                onClick={handleCopyAccount}
              >
                {copiedBank ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedBank ? 'Nombor Akaun Disalin!' : 'Salin Nombor Akaun'}</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          INTERACTIVE RSVP DRAWER
          ===================================================================== */}
      <AnimatePresence>
        {rsvpDrawerOpen && (
          <motion.div
            className="tac-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setRsvpDrawerOpen(false)}
          >
            <motion.div
              className="tac-drawer-sheet"
              style={{ background: surface, color: textInk, borderColor: borderHairline }}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.42, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="tac-drawer-bar" />
              <button
                type="button"
                className="tac-modal-close"
                onClick={() => setRsvpDrawerOpen(false)}
                aria-label="Tutup borang RSVP"
              >
                <X size={16} />
              </button>

              <p className="tac-sec-kicker" style={{ color: foil, marginBottom: '12px' }}>
                PENGESAHAN KEHADIRAN (RSVP)
              </p>

              {submitted ? (
                <div className="tac-rsvp-done">
                  <CheckCircle2 size={30} style={{ color: accent }} />
                  <h4>Terima Kasih!</h4>
                  <p style={{ color: mutedInk }}>
                    RSVP dan doa ucapan anda telah berjaya direkodkan.
                  </p>
                  <button
                    type="button"
                    className="tac-solid-pill"
                    style={{ background: accent, color: '#ffffff' }}
                    onClick={() => setRsvpDrawerOpen(false)}
                  >
                    Tutup
                  </button>
                </div>
              ) : (
                <form className="tac-rsvp-form" onSubmit={handleRsvpSubmit}>
                  <div className="tac-att-pills">
                    {['Hadir', 'Tidak Hadir'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`tac-att-pill ${attendance === opt ? 'is-active' : ''}`}
                        style={
                          attendance === opt
                            ? { background: accent, borderColor: accent, color: '#ffffff' }
                            : { borderColor: borderHairline, color: textInk }
                        }
                        onClick={() => setAttendance(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  <input
                    type="text"
                    className="tac-input"
                    style={{ borderColor: borderHairline, color: textInk }}
                    placeholder="Nama penuh anda"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    required
                  />

                  <div className="tac-input-row">
                    <input
                      type="tel"
                      className="tac-input"
                      style={{ borderColor: borderHairline, color: textInk }}
                      placeholder="No. Telefon (pilihan)"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                    />
                    {attendance === 'Hadir' && (
                      <select
                        className="tac-input tac-select-pax"
                        style={{ borderColor: borderHairline, color: textInk }}
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        aria-label="Bilangan tetamu"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            {n} orang
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  <textarea
                    rows={3}
                    className="tac-input"
                    style={{ borderColor: borderHairline, color: textInk }}
                    placeholder="Tulis doa atau ucapan buat pengantin..."
                    value={guestWish}
                    onChange={(e) => setGuestWish(e.target.value)}
                  />

                  <button
                    type="submit"
                    className="tac-solid-pill"
                    disabled={submittingRsvp}
                    style={{ background: accent, color: '#ffffff', width: '100%' }}
                  >
                    <Send size={14} />
                    <span>{submittingRsvp ? 'Menghantar...' : 'Hantar RSVP & Ucapan'}</span>
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
