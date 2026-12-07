import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Calendar,
  Check,
  Copy,
  Gift,
  MailOpen,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  X,
} from 'lucide-react';
import { WEDDINGS } from '../data/weddings.js';
import {
  FloralArchBackdrop,
  OrnamentDivider,
  StationeryFloralBg,
  WaxSeal,
} from '../components/BotanicalArt.jsx';

function getTimeLeft(isoDate) {
  const target = new Date(isoDate).getTime();
  if (Number.isNaN(target)) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function pad2(num) {
  return String(num).padStart(2, '0');
}

function parseDateParts(wedding) {
  const rawText = String(wedding.dateText || '').trim();
  const commaParts = rawText.split(',');
  const dayName = commaParts.length > 1 ? commaParts[0].trim() : '';
  const dateOnly = commaParts.length > 1 ? commaParts.slice(1).join(',').trim() : rawText;

  const d = new Date(wedding.isoDate);
  let pipedDate = dateOnly;
  if (!Number.isNaN(d.getTime())) {
    pipedDate = `${pad2(d.getDate())} | ${pad2(d.getMonth() + 1)} | ${d.getFullYear()}`;
  }

  return {
    dayName: dayName || 'Sabtu',
    dateOnly: dateOnly || rawText,
    pipedDate,
  };
}

function splitParents(hostsText) {
  const text = String(hostsText || '').trim();
  if (!text) return [];
  return text
    .split(/\s*&\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseContact(contact) {
  const raw = String(contact?.name || '').trim();
  const match = raw.match(/^(.*?)\s*\((.*?)\)$/);
  const name = match ? match[1].trim() : raw;
  const role = match ? match[2].trim() : 'Wakil Keluarga';
  const digits = String(contact?.phone || '').replace(/[^\d+]/g, '');
  const waDigits = digits.replace(/^\+/, '');
  return { name, role, phone: digits, waUrl: `https://wa.me/${waDigits}` };
}

function downloadAppleCalendar(wedding) {
  const start = new Date(wedding.isoDate);
  const validStart = Number.isNaN(start.getTime()) ? new Date() : start;
  const end = new Date(validStart.getTime() + 4 * 60 * 60 * 1000);

  const fmt = (dt) =>
    dt
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//JomKahwin MuxxDev//Kad Kahwin Digital//MS',
    'BEGIN:VEVENT',
    `DTSTART:${fmt(validStart)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${wedding.eventTitle || 'Walimatul Urus'} ${wedding.groomShort} & ${wedding.brideShort}`,
    `LOCATION:${wedding.venueName}${wedding.venueAddress ? `, ${wedding.venueAddress}` : ''}`,
    `DESCRIPTION:Majlis Perkahwinan ${wedding.groomFull} & ${wedding.brideFull}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${wedding.slug}-jemputan.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function WeddingCardPage() {
  const { slug } = useParams();
  const [wedding, setWedding] = useState(null);
  const [loading, setLoading] = useState(true);
  const [gateState, setGateState] = useState('closed'); // 'closed' | 'opening' | 'open'
  const [activeSheet, setActiveSheet] = useState(null); // null | 'calendar' | 'location' | 'contact' | 'rsvp' | 'gift'
  const [rsvpStep, setRsvpStep] = useState('choice'); // 'choice' | 'form' | 'done'

  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [wishes, setWishes] = useState([]);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    attendance: 'Hadir',
    guests: '1',
    message: '',
  });

  useEffect(() => {
    let active = true;
    setLoading(true);
    setGateState('closed');
    setActiveSheet(null);
    setRsvpStep('choice');

    fetch(`/api/weddings/${encodeURIComponent(slug)}`)
      .then(async (res) => {
        if (res.ok) {
          const data = await res.json();
          if (active && data?.wedding) {
            setWedding(data.wedding);
            setWishes(data.wedding.wishes || []);
          }
        } else if (res.status === 404) {
          if (active) {
            setWedding(null);
            setWishes([]);
          }
        } else {
          throw new Error('API fallback');
        }
      })
      .catch(() => {
        if (!active) return;
        const fallback = WEDDINGS[slug] || null;
        setWedding(fallback);
        setWishes(fallback?.initialWishes || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!wedding) return undefined;
    setCountdown(getTimeLeft(wedding.isoDate));
    const timer = setInterval(() => {
      setCountdown(getTimeLeft(wedding.isoDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [wedding]);

  const { totalAttending, totalNotAttending } = useMemo(() => {
    let yes = 0;
    let no = 0;
    for (const item of wishes) {
      if (item.attendance === 'Hadir') {
        yes += Number(item.guests || 1);
      } else {
        no += 1;
      }
    }
    return { totalAttending: yes, totalNotAttending: no };
  }, [wishes]);

  const handleOpenGate = () => {
    if (gateState !== 'closed') return;
    setGateState('opening');
    setTimeout(() => {
      setGateState('open');
    }, 950);
  };

  const toggleSheet = (sheetName) => {
    setSubmitError('');
    if (activeSheet === sheetName) {
      setActiveSheet(null);
      return;
    }
    if (sheetName === 'rsvp') {
      setRsvpStep('choice');
    }
    setActiveSheet(sheetName);
  };

  if (loading) {
    return (
      <div className="kk-viewport">
        <div className="kk-card kk-center-state">
          <p style={{ color: '#6b6b6b' }}>Memuatkan kad jemputan digital...</p>
        </div>
      </div>
    );
  }

  if (!wedding) {
    return (
      <div className="kk-viewport">
        <div className="kk-card kk-center-state">
          <h1 className="kk-serif-title" style={{ marginBottom: '12px' }}>
            Kad &ldquo;{slug}&rdquo; tidak dijumpai
          </h1>
          <p style={{ color: '#666', fontSize: '0.92rem', marginBottom: '22px' }}>
            Sila semak semula pautan kad jemputan anda atau lihat demo rasmi kami.
          </p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/w/aiman-nurul" className="btn btn-primary btn-sm">
              Demo Aiman &amp; Nurul
            </Link>
            <Link to="/" className="btn btn-outline btn-sm">
              Halaman Utama
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const accent = wedding.themeAccent || '#5b6231';
  const dateParts = parseDateParts(wedding);
  const parents = splitParents(wedding.hosts);
  const parsedContacts = (wedding.contacts || []).map(parseContact);
  const hasGiftBank = Boolean(
    wedding.giftBank &&
      (wedding.giftBank.bank || wedding.giftBank.accountNumber || wedding.giftBank.accountName)
  );
  const venueLines = String(wedding.venueName || '').split(',');
  const venueMain = venueLines[0]?.trim() || wedding.venueName;
  const venueSub =
    venueLines.slice(1).join(',').trim() ||
    String(wedding.venueAddress || '')
      .split(',')
      .slice(-2)
      .join(', ')
      .trim();

  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `${wedding.eventTitle || 'Walimatul Urus'} ${wedding.groomShort} & ${wedding.brideShort}`
  )}&location=${encodeURIComponent(`${wedding.venueName}, ${wedding.venueAddress || ''}`)}`;

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(
        (wedding.giftBank?.accountNumber || '').replace(/\s+/g, '')
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSelectRsvpChoice = (attendanceChoice) => {
    setForm((prev) => ({
      ...prev,
      attendance: attendanceChoice,
      guests: attendanceChoice === 'Hadir' ? prev.guests || '1' : '0',
    }));
    setSubmitError('');
    setRsvpStep('form');
  };

  const handleSubmitRsvp = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || submitting) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch(`/api/weddings/${encodeURIComponent(wedding.slug)}/wishes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          attendance: form.attendance,
          guests: form.attendance === 'Hadir' ? Number(form.guests || 1) : 0,
          message: form.message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Gagal menghantar RSVP.');
      setWishes(data.wishes || []);
      setForm({ name: '', phone: '', attendance: 'Hadir', guests: '1', message: '' });
      setRsvpStep('done');
    } catch (err) {
      setSubmitError(err?.message || 'Tidak dapat menghantar RSVP buat masa ini.');
    } finally {
      setSubmitting(false);
    }
  };

  const wishesWithText = wishes.filter((w) => String(w.message || '').trim().length > 0);

  return (
    <div className="kk-viewport">
      <div className={`kk-card ${gateState !== 'open' ? 'kk-locked' : ''}`}>
        {/* 1. Frosted Split Double-Door Opening Overlay */}
        {gateState !== 'open' && (
          <div className={`kk-opening ${gateState === 'opening' ? 'is-opening' : ''}`}>
            <div className="kk-gate kk-gate-left" />
            <div className="kk-gate kk-gate-right" />
            <div className="kk-gate-seam" />
            <div className="kk-seal-wrap">
              <WaxSeal
                groomShort={wedding.groomShort}
                brideShort={wedding.brideShort}
                accent={accent}
                onOpen={handleOpenGate}
              />
            </div>
          </div>
        )}

        {/* 2. Hero Watercolor Botanical Arch Cover */}
        <section className="kk-hero">
          <FloralArchBackdrop accent={accent} />
          <div className={`kk-hero-content ${gateState !== 'closed' ? 'is-visible' : ''}`}>
            <p className="kk-hero-kicker">{(wedding.eventTitle || 'WALIMATUL URUS').toUpperCase()}</p>

            <h1 className="kk-hero-names" style={{ color: accent }}>
              <span>{wedding.groomShort}</span>
              <span className="kk-hero-amp">&amp;</span>
              <span>{wedding.brideShort}</span>
            </h1>

            <div className="kk-hero-date">
              <div className="kk-hero-day">{dateParts.dayName.toUpperCase()}</div>
              <div className="kk-hero-piped">{dateParts.pipedDate}</div>
            </div>

            <div className="kk-hero-venue">
              <div className="kk-hero-venue-script">{venueMain},</div>
              {venueSub && <div className="kk-hero-venue-city">{venueSub.toUpperCase()}</div>}
            </div>
          </div>
        </section>

        {/* 3. Invitation Body over Botanical Side-Floral Stationery */}
        <section className={`kk-body ${gateState !== 'closed' ? 'is-visible' : ''}`}>
          <StationeryFloralBg />
          <div className="kk-body-inner">
            <h2 className="kk-script-heading">
              Undangan
              <br />
              Majlis Perkahwinan
            </h2>

            <p className="kk-salam">Assalamualaikum wbt &amp; salam sejahtera</p>

            {parents.length > 0 && (
              <div className="kk-parents">
                {parents.length >= 2 ? (
                  <>
                    <div>{parents[0]}</div>
                    <div className="kk-parents-amp">&amp;</div>
                    <div>{parents.slice(1).join(' & ')}</div>
                  </>
                ) : (
                  <div>{parents[0]}</div>
                )}
              </div>
            )}

            <p className="kk-greeting-text">{wedding.greeting}</p>

            <div className="kk-couple-full">
              <div>{wedding.groomFull}</div>
              <div className="kk-couple-full-amp">&amp;</div>
              <div>{wedding.brideFull}</div>
            </div>

            <OrnamentDivider direction="down" />

            <div className="kk-date-block">
              <div className="kk-date-editorial">{dateParts.dayName}</div>
              <div className="kk-date-editorial">{dateParts.dateOnly}</div>
              {wedding.hijriText && <div className="kk-hijri">{wedding.hijriText}</div>}
            </div>

            <OrnamentDivider direction="up" />

            <div className="kk-section-block">
              <h3 className="kk-sec-title">LOKASI MAJLIS</h3>
              <div className="kk-venue-script">{venueMain},</div>
              {wedding.venueAddress && <p className="kk-venue-addr">{wedding.venueAddress}</p>}
            </div>

            {wedding.schedule?.length > 0 && (
              <div className="kk-section-block">
                <h3 className="kk-sec-title">ATUR CARA MAJLIS</h3>
                <div className="kk-schedule-list">
                  {wedding.schedule.map((item, idx) => (
                    <p key={`${item.time}-${idx}`} className="kk-schedule-line">
                      <strong>{item.title}:</strong> {item.time}
                    </p>
                  ))}
                </div>
              </div>
            )}

            <p className="kk-rsvp-note">
              Sila tekan butang <strong>RSVP</strong> di bawah untuk mengesahkan kehadiran anda.
            </p>

            <OrnamentDivider direction="down" />

            <div className="kk-section-block">
              <h3 className="kk-sec-title">MENGHITUNG HARI</h3>
              <div className="kk-countdown">
                <div className="kk-cd-col">
                  <div className="kk-cd-num">{countdown.days}</div>
                  <div className="kk-cd-lbl">Hari</div>
                </div>
                <div className="kk-cd-col">
                  <div className="kk-cd-num">{pad2(countdown.hours)}</div>
                  <div className="kk-cd-lbl">Jam</div>
                </div>
                <div className="kk-cd-col">
                  <div className="kk-cd-num">{pad2(countdown.minutes)}</div>
                  <div className="kk-cd-lbl">Minit</div>
                </div>
                <div className="kk-cd-col">
                  <div className="kk-cd-num">{pad2(countdown.seconds)}</div>
                  <div className="kk-cd-lbl">Saat</div>
                </div>
              </div>
            </div>

            <OrnamentDivider direction="down" />

            <div className="kk-section-block">
              <h3 className="kk-sec-title">UCAPAN</h3>
              <div className="kk-wishes-feed">
                {wishesWithText.length === 0 ? (
                  <p className="kk-empty-wish">
                    Belum ada ucapan. Tekan RSVP untuk menitipkan doa buat pasangan mempelai.
                  </p>
                ) : (
                  wishesWithText.map((wish) => (
                    <div key={wish.id} className="kk-wish-entry">
                      <p className="kk-wish-quote">&ldquo;{wish.message}&rdquo;</p>
                      <p className="kk-wish-author">{wish.name.toUpperCase()}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            <OrnamentDivider direction="down" />

            <div className="kk-section-block">
              <h3 className="kk-sec-title">KEHADIRAN</h3>
              <div className="kk-attendance-grid">
                <div>
                  <div className="kk-att-num">{totalAttending}</div>
                  <div className="kk-att-lbl">Hadir</div>
                </div>
                <div>
                  <div className="kk-att-num">{totalNotAttending}</div>
                  <div className="kk-att-lbl">Tidak Hadir</div>
                </div>
              </div>
            </div>

            <OrnamentDivider direction="up" />

            <footer className="kk-credit">
              <div>Dapatkan kad digital anda di</div>
              <Link to="/" className="kk-credit-brand">
                JOMKAHWIN.MUXXDEV.COM
              </Link>
            </footer>
          </div>
        </section>

        {/* 4. Slide-Up Bottom-Sheet Overlay */}
        {activeSheet && (
          <div
            className="kk-sheet-backdrop"
            onClick={() => setActiveSheet(null)}
            aria-hidden="true"
          />
        )}

        {/* Sheet: Kalendar */}
        <div className={`kk-sheet ${activeSheet === 'calendar' ? 'is-open' : ''}`}>
          <div className="kk-sheet-grid-2">
            <button
              type="button"
              className="kk-sheet-icon-action"
              onClick={() => downloadAppleCalendar(wedding)}
            >
              <span className="kk-sheet-icon-box">
                <Calendar size={26} />
              </span>
              <span>Apple Calendar</span>
            </button>

            <a
              href={googleCalendarUrl}
              target="_blank"
              rel="noreferrer"
              className="kk-sheet-icon-action"
            >
              <span className="kk-sheet-icon-box">
                <Calendar size={26} />
              </span>
              <span>Google Calendar</span>
            </a>
          </div>
        </div>

        {/* Sheet: Lokasi */}
        <div className={`kk-sheet ${activeSheet === 'location' ? 'is-open' : ''}`}>
          <p className="kk-sheet-subtitle">
            <strong>{wedding.venueName}</strong>
            {wedding.venueAddress ? ` — ${wedding.venueAddress}` : ''}
          </p>
          <div className="kk-sheet-grid-2">
            <a
              href={wedding.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="kk-sheet-icon-action"
            >
              <span className="kk-sheet-icon-box">
                <MapPin size={26} />
              </span>
              <span>Google Maps</span>
            </a>

            <a
              href={wedding.wazeUrl}
              target="_blank"
              rel="noreferrer"
              className="kk-sheet-icon-action"
            >
              <span className="kk-sheet-icon-box">
                <Navigation size={26} />
              </span>
              <span>Waze</span>
            </a>
          </div>
        </div>

        {/* Sheet: Hubungi */}
        <div className={`kk-sheet ${activeSheet === 'contact' ? 'is-open' : ''}`}>
          <div className="kk-contact-list">
            {parsedContacts.length === 0 ? (
              <p className="kk-sheet-subtitle">Tiada nombor kenalan ditetapkan.</p>
            ) : (
              parsedContacts.map((c, idx) => (
                <div key={`${c.phone}-${idx}`} className="kk-contact-row">
                  <div className="kk-contact-meta">
                    <div className="kk-contact-name">{c.name}</div>
                    <small className="kk-contact-role">{c.role}</small>
                  </div>
                  <div className="kk-contact-btns">
                    <a
                      href={c.waUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="kk-round-btn"
                      aria-label={`WhatsApp ${c.name}`}
                    >
                      <MessageCircle size={18} />
                    </a>
                    <a
                      href={`tel:${c.phone}`}
                      className="kk-round-btn"
                      aria-label={`Hubungi ${c.name}`}
                    >
                      <Phone size={18} />
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Sheet: Salam Kaut / Hadiah */}
        {hasGiftBank && (
          <div className={`kk-sheet ${activeSheet === 'gift' ? 'is-open' : ''}`}>
            <OrnamentDivider direction="down" />
            <h3 className="kk-sec-title" style={{ marginBottom: '12px' }}>
              SALAM KASIH
            </h3>
            <div className="kk-gift-box">
              <div className="kk-gift-bank">{wedding.giftBank.bank}</div>
              <div className="kk-gift-num">{wedding.giftBank.accountNumber}</div>
              <div className="kk-gift-owner">{wedding.giftBank.accountName}</div>
            </div>
            <button
              type="button"
              className="kk-btn-dark"
              style={{ marginTop: '12px' }}
              onClick={handleCopyAccount}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? 'Nombor Akaun Disalin' : 'Salin Nombor Akaun'}
            </button>
          </div>
        )}

        {/* Sheet: RSVP & Ucapan */}
        <div className={`kk-sheet ${activeSheet === 'rsvp' ? 'is-open' : ''}`}>
          {rsvpStep === 'choice' && (
            <div style={{ textAlign: 'center', padding: '6px 0 8px' }}>
              <OrnamentDivider direction="down" />
              <h3 className="kk-sec-title" style={{ marginBottom: '18px' }}>
                RSVP &amp; UCAPAN
              </h3>
              <div className="kk-rsvp-circles">
                <button
                  type="button"
                  className="kk-rsvp-circle-btn"
                  onClick={() => handleSelectRsvpChoice('Hadir')}
                >
                  <span className="kk-rsvp-circle">
                    <Check size={24} />
                  </span>
                  <span>Hadir</span>
                </button>
                <button
                  type="button"
                  className="kk-rsvp-circle-btn"
                  onClick={() => handleSelectRsvpChoice('Tidak Dapat Hadir')}
                >
                  <span className="kk-rsvp-circle">
                    <X size={24} />
                  </span>
                  <span>Tidak Hadir</span>
                </button>
              </div>
            </div>
          )}

          {rsvpStep === 'form' && (
            <form onSubmit={handleSubmitRsvp} className="kk-rsvp-form">
              <div className="kk-field">
                <label htmlFor="kk-name">
                  Nama<span className="kk-req">*</span>
                </label>
                <input
                  id="kk-name"
                  type="text"
                  placeholder="Nama penuh anda"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="kk-field">
                <label htmlFor="kk-phone">
                  Nombor Telefon<span className="kk-req">*</span>
                </label>
                <input
                  id="kk-phone"
                  type="tel"
                  placeholder="0123456789"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
              </div>

              {form.attendance === 'Hadir' && (
                <div className="kk-field">
                  <label htmlFor="kk-guests">Jumlah kehadiran</label>
                  <select
                    id="kk-guests"
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  >
                    <option value="1">1 orang</option>
                    <option value="2">2 orang</option>
                    <option value="3">3 orang</option>
                    <option value="4">4 orang</option>
                    <option value="5">5 orang</option>
                    <option value="6">6 orang</option>
                  </select>
                </div>
              )}

              <div className="kk-field">
                <label htmlFor="kk-wish">Ucapan anda (jika ada)</label>
                <textarea
                  id="kk-wish"
                  rows="3"
                  placeholder="Semoga berbahagia!"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              {submitError && <p className="kk-form-err">{submitError}</p>}

              <div className="kk-form-actions">
                <button type="submit" className="kk-btn-dark" disabled={submitting}>
                  {submitting ? 'Menghantar...' : 'Hantar'}
                </button>
                <button
                  type="button"
                  className="kk-btn-light"
                  onClick={() => setRsvpStep('choice')}
                >
                  Batal
                </button>
              </div>
            </form>
          )}

          {rsvpStep === 'done' && (
            <div style={{ textAlign: 'center', padding: '12px 4px' }}>
              <div className="kk-done-check">
                <Check size={24} />
              </div>
              <h3 className="kk-sec-title" style={{ marginBottom: '6px' }}>
                TERIMA KASIH
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '16px' }}>
                RSVP dan ucapan anda telah berjaya direkodkan.
              </p>
              <button
                type="button"
                className="kk-btn-dark"
                onClick={() => setActiveSheet(null)}
              >
                Tutup
              </button>
            </div>
          )}
        </div>

        {/* 5. Fixed Sage-Olive Bottom Dock (#8c916c) */}
        <nav
          className={`kk-footer ${gateState !== 'closed' ? 'is-visible' : ''}`}
          aria-label="Menu kad kahwin"
        >
          <button
            type="button"
            className={`kk-footer-btn ${activeSheet === 'calendar' ? 'active' : ''}`}
            onClick={() => toggleSheet('calendar')}
          >
            <Calendar size={20} strokeWidth={1.6} />
            <span>Kalendar</span>
          </button>

          <button
            type="button"
            className={`kk-footer-btn ${activeSheet === 'location' ? 'active' : ''}`}
            onClick={() => toggleSheet('location')}
          >
            <MapPin size={20} strokeWidth={1.6} />
            <span>Lokasi</span>
          </button>

          <button
            type="button"
            className={`kk-footer-btn ${activeSheet === 'contact' ? 'active' : ''}`}
            onClick={() => toggleSheet('contact')}
          >
            <MessageCircle size={20} strokeWidth={1.6} />
            <span>Hubungi</span>
          </button>

          <button
            type="button"
            className={`kk-footer-btn ${activeSheet === 'rsvp' ? 'active' : ''}`}
            onClick={() => toggleSheet('rsvp')}
          >
            <MailOpen size={20} strokeWidth={1.6} />
            <span>RSVP</span>
          </button>

          {hasGiftBank && (
            <button
              type="button"
              className={`kk-footer-btn ${activeSheet === 'gift' ? 'active' : ''}`}
              onClick={() => toggleSheet('gift')}
            >
              <Gift size={20} strokeWidth={1.6} />
              <span>Hadiah</span>
            </button>
          )}
        </nav>
      </div>
    </div>
  );
}
