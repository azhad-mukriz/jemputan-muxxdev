import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar,
  CameraOff,
  Check,
  CheckCircle2,
  CloudSun,
  Copy,
  Gift,
  MapPin,
  Navigation,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { EditorialAnalogClock } from './Cinematic3DScene.jsx';

const REVEAL_VARIANTS = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.08 },
  },
};

const CHILD_VARIANTS = {
  hidden: { opacity: 0, y: 12 },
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

function pad2(n) {
  return String(n).padStart(2, '0');
}

function triggerCalendarDownload(wedding) {
  const start = new Date(wedding.isoDate);
  const validStart = Number.isNaN(start.getTime()) ? new Date() : start;
  const end = new Date(validStart.getTime() + 4 * 60 * 60 * 1000);
  const fmt = (dt) => dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//JomKahwin MuxxDev//3D Digital Invitation//EN',
    'BEGIN:VEVENT',
    `DTSTART:${fmt(validStart)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${wedding.eventTitle || 'Walimatulurus'} ${wedding.groomShort} & ${wedding.brideShort}`,
    `LOCATION:${wedding.venueName}${wedding.venueAddress ? `, ${wedding.venueAddress}` : ''}`,
    `DESCRIPTION:Wedding Celebration of ${wedding.groomFull} & ${wedding.brideFull}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${wedding.slug || 'wedding'}-save-the-date.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function safeExternalUrl(url, fallback) {
  const clean = String(url || '').trim();
  if (/^https?:\/\//i.test(clean)) return clean;
  return fallback;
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
    // Ignore clipboard fallback errors
  }
  return Promise.resolve();
}

export default function InvitationView({
  wedding,
  palette = {},
  scrollViewport = { once: true, amount: 0.14 },
  wishes = [],
  onSubmitRsvp,
  submittingRsvp = false,
  compact = false,
}) {
  const [countdown, setCountdown] = useState(() => getTimeLeft(wedding?.isoDate));
  const [guestSide, setGuestSide] = useState('groom'); // 'groom' | 'bride'
  const [guestCount, setGuestCount] = useState(2);
  const [guestName, setGuestName] = useState('');
  const [guestWish, setGuestWish] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedBank, setCopiedBank] = useState(false);
  const submitLockRef = useRef(false);

  const accentGold = palette.accentLight || '#c4a265';
  const ink = '#18181b';

  useEffect(() => {
    setCountdown(getTimeLeft(wedding?.isoDate));
    const id = setInterval(() => setCountdown(getTimeLeft(wedding?.isoDate)), 1000);
    return () => clearInterval(id);
  }, [wedding?.isoDate]);

  if (!wedding) return null;

  const mapsUrl = safeExternalUrl(
    wedding.googleMapsUrl,
    `https://maps.google.com/?q=${encodeURIComponent(wedding.venueName || 'Kuala Lumpur')}`
  );
  const wazeUrl = safeExternalUrl(
    wedding.wazeUrl,
    `https://waze.com/ul?q=${encodeURIComponent(wedding.venueName || 'Kuala Lumpur')}`
  );

  const handleRsvp = async (e) => {
    e.preventDefault();
    if (submitLockRef.current || submittingRsvp) return;
    const cleanName = guestName.trim().slice(0, 80);
    if (!cleanName) return;

    submitLockRef.current = true;
    try {
      const sideLabel =
        guestSide === 'groom'
          ? `${wedding.groomShort}'s Side`
          : `${wedding.brideShort}'s Side`;
      const safeWish = guestWish.trim().slice(0, 500);
      const combinedMessage = safeWish
        ? `[${sideLabel}] ${safeWish}`
        : `[${sideLabel}] Warmest congratulations!`;

      if (onSubmitRsvp) {
        await onSubmitRsvp({
          name: cleanName,
          attendance: 'Hadir',
          guests: guestCount,
          side: sideLabel,
          message: combinedMessage,
        });
      }
      setSubmitted(true);
      setGuestName('');
      setGuestWish('');
    } finally {
      submitLockRef.current = false;
    }
  };

  const handleCopyAccount = () => {
    if (!wedding.giftBank?.accountNumber) return;
    copyTextSafe(wedding.giftBank.accountNumber);
    setCopiedBank(true);
    setTimeout(() => setCopiedBank(false), 2200);
  };

  return (
    <div className={`inv-ed-sheet ${compact ? 'is-compact' : ''}`}>
      {/* 1. Header & Couple Reveal */}
      <motion.section
        className="inv-ed-section inv-ed-header"
        variants={REVEAL_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        <motion.div variants={CHILD_VARIANTS} className="inv-ed-bismillah-block">
          <div className="inv-ed-arabic" lang="ar" dir="rtl">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>
          <p className="inv-ed-arabic-sub">
            In the name of Allah, the Most Gracious, the Most Merciful
          </p>
        </motion.div>

        <motion.p variants={CHILD_VARIANTS} className="inv-ed-kicker">
          MARHABAN &middot; {(wedding.eventTitle || 'WALIMATULURUS').toUpperCase()}
        </motion.p>

        {wedding.hosts && (
          <motion.p variants={CHILD_VARIANTS} className="inv-ed-hosts">
            {wedding.hosts}
          </motion.p>
        )}

        <motion.p variants={CHILD_VARIANTS} className="inv-ed-greeting">
          {wedding.greeting ||
            'With the blessings of Almighty Allah, we joyfully invite you to celebrate the union of our beloved children.'}
        </motion.p>

        <motion.div variants={CHILD_VARIANTS} className="inv-ed-names">
          <h2 className="inv-ed-script-name">{wedding.groomShort}</h2>
          <span className="inv-ed-amp" style={{ color: accentGold }}>
            &amp;
          </span>
          <h2 className="inv-ed-script-name">{wedding.brideShort}</h2>
        </motion.div>

        {(wedding.groomFull || wedding.brideFull) && (
          <motion.div variants={CHILD_VARIANTS} className="inv-ed-full-names">
            <span>{wedding.groomFull}</span>
            <small>with</small>
            <span>{wedding.brideFull}</span>
          </motion.div>
        )}

        <motion.p variants={CHILD_VARIANTS} className="inv-ed-date-display">
          {wedding.dateText}
        </motion.p>
      </motion.section>

      {/* 2. Live Charcoal Countdown & Minimalist Analog Clock */}
      <motion.section
        className="inv-ed-section inv-ed-countdown-sec"
        variants={REVEAL_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        <motion.div variants={CHILD_VARIANTS} className="inv-ed-charcoal-grid">
          {[
            { val: pad2(countdown.days), label: 'DAYS' },
            { val: pad2(countdown.hours), label: 'HOURS' },
            { val: pad2(countdown.minutes), label: 'MINS' },
            { val: pad2(countdown.seconds), label: 'SECS' },
          ].map((box) => (
            <div key={box.label} className="inv-ed-charcoal-col">
              <div className="inv-ed-charcoal-box">{box.val}</div>
              <span className="inv-ed-charcoal-lbl">{box.label}</span>
            </div>
          ))}
        </motion.div>

        <motion.div variants={CHILD_VARIANTS} className="inv-ed-cal-wrap">
          <button
            type="button"
            className="inv-ed-outline-btn"
            onClick={() => triggerCalendarDownload(wedding)}
          >
            <Calendar size={14} strokeWidth={1.7} />
            <span>ADD TO CALENDAR</span>
          </button>
        </motion.div>

        <motion.div variants={CHILD_VARIANTS}>
          <EditorialAnalogClock
            isoDate={wedding.isoDate}
            timeText={wedding.timeText}
            color={ink}
            accent={accentGold}
          />
        </motion.div>
      </motion.section>

      <div className="inv-ed-hairline" />

      {/* 3. Venue, Weather Forecast & Gold-Dot Itinerary */}
      <motion.section
        className="inv-ed-section inv-ed-venue-sec"
        variants={REVEAL_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        <motion.p variants={CHILD_VARIANTS} className="inv-ed-subkicker">
          THE VENUE
        </motion.p>
        <motion.h3 variants={CHILD_VARIANTS} className="inv-ed-venue-name">
          {wedding.venueName}
        </motion.h3>
        <motion.p variants={CHILD_VARIANTS} className="inv-ed-venue-addr">
          {wedding.venueAddress}
        </motion.p>

        <motion.div variants={CHILD_VARIANTS} className="inv-ed-map-row">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inv-ed-outline-btn">
            <MapPin size={14} strokeWidth={1.7} />
            <span>GOOGLE MAPS</span>
          </a>
          <a href={wazeUrl} target="_blank" rel="noopener noreferrer" className="inv-ed-outline-btn">
            <Navigation size={14} strokeWidth={1.7} />
            <span>WAZE</span>
          </a>
        </motion.div>

        {/* Minimalist Weather Forecast Widget */}
        <motion.div variants={CHILD_VARIANTS} className="inv-ed-weather">
          <CloudSun size={24} strokeWidth={1.4} style={{ color: accentGold }} />
          <div className="inv-ed-weather-temp">28&deg;C</div>
          <span className="inv-ed-weather-lbl">EXPECTED ON THE DAY</span>
        </motion.div>

        {/* Vertical Gold-Dot Itinerary Timeline */}
        {Array.isArray(wedding.schedule) && wedding.schedule.length > 0 && (
          <motion.div variants={CHILD_VARIANTS} className="inv-ed-timeline-wrap">
            <p className="inv-ed-subkicker">THE EVENING &middot; ATURCARA MAJLIS</p>
            <div className="inv-ed-timeline">
              {wedding.schedule.map((slot, idx) => (
                <div key={`${slot.time}-${idx}`} className="inv-ed-tl-row">
                  <span className="inv-ed-tl-time">{slot.time}</span>
                  <span className="inv-ed-tl-dot" style={{ background: accentGold }} />
                  <span className="inv-ed-tl-title">{slot.title}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </motion.section>

      <div className="inv-ed-hairline" />

      {/* 4. Guest Guidelines & Quranic Verse */}
      <motion.section
        className="inv-ed-section inv-ed-etiquette-sec"
        variants={REVEAL_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        <motion.div variants={CHILD_VARIANTS} className="inv-ed-guidelines">
          <div className="inv-ed-guide-item">
            <Sparkles size={20} strokeWidth={1.4} style={{ color: accentGold }} />
            <div className="inv-ed-guide-title">DRESS CODE</div>
            <p className="inv-ed-guide-desc">
              Formal attire or traditional Malay Baju Melayu / Kebaya in soft neutral tones.
            </p>
          </div>
          <div className="inv-ed-guide-item">
            <CameraOff size={20} strokeWidth={1.4} style={{ color: accentGold }} />
            <div className="inv-ed-guide-title">UNPLUGGED MOMENT</div>
            <p className="inv-ed-guide-desc">
              Kindly keep flash photography to a minimum during the solemnisation &amp; entrance.
            </p>
          </div>
        </motion.div>

        <motion.div variants={CHILD_VARIANTS} className="inv-ed-quran">
          <div className="inv-ed-quran-ar" lang="ar" dir="rtl">
            وَخَلَقْنَاكُمْ أَزْوَاجًا
          </div>
          <p className="inv-ed-quran-en">&ldquo;And We have created you in pairs.&rdquo;</p>
          <span className="inv-ed-quran-ref">[Qur&apos;an | Surah An-Naba&apos; 78:8]</span>
        </motion.div>
      </motion.section>

      <div className="inv-ed-hairline" />

      {/* 5. Interactive Editorial RSVP Form */}
      <motion.section
        className="inv-ed-section inv-ed-rsvp-sec"
        variants={REVEAL_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        <motion.p variants={CHILD_VARIANTS} className="inv-ed-subkicker">
          RSVP &amp; WISHES
        </motion.p>
        <motion.p variants={CHILD_VARIANTS} className="inv-ed-rsvp-prompt">
          Are you attending from the groom&apos;s or bride&apos;s side?
        </motion.p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inv-ed-rsvp-done"
          >
            <CheckCircle2 size={28} strokeWidth={1.6} style={{ color: accentGold }} />
            <h4>Thank You for Your Response</h4>
            <p>Your attendance and heartfelt wishes have been recorded.</p>
            <button
              type="button"
              className="inv-ed-outline-btn"
              onClick={() => setSubmitted(false)}
            >
              SUBMIT ANOTHER RESPONSE
            </button>
          </motion.div>
        ) : (
          <form className="inv-ed-rsvp-form" onSubmit={handleRsvp}>
            {/* Side Selection Pill Buttons */}
            <div className="inv-ed-side-pills">
              <button
                type="button"
                className={`inv-ed-side-pill ${guestSide === 'groom' ? 'is-active' : ''}`}
                style={
                  guestSide === 'groom'
                    ? { background: accentGold, borderColor: accentGold, color: '#ffffff' }
                    : undefined
                }
                onClick={() => setGuestSide('groom')}
              >
                {(wedding.groomShort || 'GROOM').toUpperCase()}&apos;S SIDE
              </button>
              <button
                type="button"
                className={`inv-ed-side-pill ${guestSide === 'bride' ? 'is-active' : ''}`}
                style={
                  guestSide === 'bride'
                    ? { background: accentGold, borderColor: accentGold, color: '#ffffff' }
                    : undefined
                }
                onClick={() => setGuestSide('bride')}
              >
                {(wedding.brideShort || 'BRIDE').toUpperCase()}&apos;S SIDE
              </button>
            </div>

            {/* Circular Guest-Count Buttons (1 to 5) */}
            <div className="inv-ed-pax-block">
              <span className="inv-ed-pax-label">How many people are you attending with?</span>
              <div className="inv-ed-pax-circles">
                {[1, 2, 3, 4, 5].map((num) => {
                  const active = guestCount === num;
                  return (
                    <button
                      key={num}
                      type="button"
                      className={`inv-ed-pax-circle ${active ? 'is-active' : ''}`}
                      style={
                        active
                          ? { background: accentGold, borderColor: accentGold, color: '#ffffff' }
                          : undefined
                      }
                      onClick={() => setGuestCount(num)}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Editorial Underlined Inputs */}
            <input
              type="text"
              className="inv-ed-input"
              placeholder="Your Full Name"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              required
            />
            <textarea
              rows={2}
              className="inv-ed-input inv-ed-textarea"
              placeholder="Write a warm prayer or wish for the couple..."
              value={guestWish}
              onChange={(e) => setGuestWish(e.target.value)}
            />

            <button
              type="submit"
              className="inv-ed-submit-btn"
              disabled={submittingRsvp}
              style={{ background: '#18181b', color: '#ffffff' }}
            >
              <Send size={13} strokeWidth={1.8} />
              <span>{submittingRsvp ? 'SENDING...' : 'SEND RESPONSE'}</span>
            </button>
          </form>
        )}

        {/* Recent Guest Wishes */}
        {wishes.length > 0 && (
          <div className="inv-ed-wishes">
            <p className="inv-ed-subkicker">GUESTBOOK WISHES</p>
            <div className="inv-ed-wish-list">
              {wishes.slice(0, 6).map((w) => (
                <div key={w.id || `${w.name}-${w.createdAt}`} className="inv-ed-wish-card">
                  <div className="inv-ed-wish-top">
                    <strong>{w.name}</strong>
                    <span>{w.guests ? `${w.guests} pax` : w.attendance}</span>
                  </div>
                  <p>{w.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.section>

      {/* Optional Salam Kaut & Contacts Strip */}
      {(wedding.giftBank?.accountNumber || (wedding.contacts && wedding.contacts.length > 0)) && (
        <>
          <div className="inv-ed-hairline" />
          <section className="inv-ed-section inv-ed-extras">
            {wedding.giftBank?.accountNumber && (
              <div className="inv-ed-gift-box">
                <div className="inv-ed-gift-head">
                  <Gift size={15} style={{ color: accentGold }} />
                  <span>SALAM KAUT &middot; DIGITAL GIFT</span>
                </div>
                <p className="inv-ed-gift-bank">
                  {wedding.giftBank.bank} &mdash; {wedding.giftBank.accountName}
                </p>
                <div className="inv-ed-gift-acc">
                  <code>{wedding.giftBank.accountNumber}</code>
                  <button type="button" className="inv-ed-copy-btn" onClick={handleCopyAccount}>
                    {copiedBank ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedBank ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
                {copiedBank && (
                  <span className="inv-ed-copy-toast" role="status">
                    Account number copied to clipboard
                  </span>
                )}
              </div>
            )}

            {Array.isArray(wedding.contacts) && wedding.contacts.length > 0 && (
              <div className="inv-ed-contacts">
                <p className="inv-ed-subkicker">FAMILY CONTACTS</p>
                <div className="inv-ed-contact-row">
                  {wedding.contacts.map((c, idx) => (
                    <a
                      key={`${c.name}-${idx}`}
                      href={`tel:${String(c.phone || '').replace(/[^\d+]/g, '')}`}
                      className="inv-ed-contact-pill"
                    >
                      <Phone size={13} style={{ color: accentGold }} />
                      <span>{c.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </section>
        </>
      )}
      {/* Consistent Card Footer Credit */}
      <div className="inv-ed-hairline" />
      <footer className="kk-credit" style={{ paddingTop: 0 }}>
        <div>Digital Wedding Invitation by</div>
        <Link to="/" className="kk-credit-brand">
          JOMKAHWIN.MUXXDEV.COM
        </Link>
      </footer>
    </div>
  );
}
