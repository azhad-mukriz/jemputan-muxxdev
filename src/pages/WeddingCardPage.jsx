import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Copy,
  Gift,
  Heart,
  MapPin,
  Navigation,
  Phone,
  Send,
  Check,
} from 'lucide-react';
import { WEDDINGS } from '../data/weddings.js';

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

function formatWishTime(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('ms-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function WeddingCardPage() {
  const { slug } = useParams();
  const [wedding, setWedding] = useState(null);
  const [loading, setLoading] = useState(true);
  const [opened, setOpened] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [wishes, setWishes] = useState([]);

  const [form, setForm] = useState({
    name: '',
    attendance: 'Hadir',
    guests: '2',
    message: '',
  });

  useEffect(() => {
    let active = true;
    setLoading(true);
    setOpened(false);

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

  const totalAttending = useMemo(
    () =>
      wishes
        .filter((w) => w.attendance === 'Hadir')
        .reduce((sum, w) => sum + Number(w.guests || 1), 0),
    [wishes]
  );

  if (loading) {
    return (
      <main className="wedding-shell">
        <div className="wedding-container" style={{ textAlign: 'center', paddingTop: '72px' }}>
          <div className="card">
            <p style={{ color: 'var(--muted)' }}>Memuatkan kad jemputan digital...</p>
          </div>
        </div>
      </main>
    );
  }

  if (!wedding) {
    return (
      <main className="wedding-shell">
        <div className="wedding-container" style={{ textAlign: 'center', paddingTop: '64px' }}>
          <div className="card">
            <h1 className="font-serif" style={{ marginBottom: '10px' }}>
              Kad &ldquo;{slug}&rdquo; tidak dijumpai
            </h1>
            <p style={{ color: 'var(--muted)', marginBottom: '22px' }}>
              Sila semak semula pautan kad jemputan anda atau cuba demo rasmi kami.
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/w/aiman-nurul" className="btn btn-primary">
                Demo Aiman &amp; Nurul
              </Link>
              <Link to="/" className="btn btn-outline">
                Halaman Utama
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim() || submitting) return;

    setSubmitting(true);
    setSubmitError('');

    try {
      const res = await fetch(`/api/weddings/${encodeURIComponent(wedding.slug)}/wishes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          attendance: form.attendance,
          guests: form.attendance === 'Hadir' ? Number(form.guests) : 0,
          message: form.message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Gagal menghantar RSVP.');
      }
      setWishes(data.wishes || []);
      setForm({ name: '', attendance: 'Hadir', guests: '2', message: '' });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3500);
    } catch (err) {
      setSubmitError(err?.message || 'Tidak dapat menghantar RSVP. Sila cuba sebentar lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `${wedding.eventTitle} ${wedding.groomShort} & ${wedding.brideShort}`
  )}&location=${encodeURIComponent(`${wedding.venueName}, ${wedding.venueAddress || ''}`)}`;

  const hasGiftBank =
    wedding.giftBank &&
    (wedding.giftBank.bank || wedding.giftBank.accountNumber || wedding.giftBank.accountName);

  return (
    <main className="wedding-shell">
      <div className="wedding-container">
        <div className="wedding-topbar">
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <ArrowLeft size={15} /> jemputan.muxxdev.com
          </Link>
          <span>/w/{wedding.slug}</span>
        </div>

        <section
          className="wedding-hero-card"
          style={{
            background: `linear-gradient(155deg, ${wedding.themeAccent || '#1f4e43'} 0%, #122822 100%)`,
          }}
        >
          <div className="wedding-hero-frame">
            <p className="preview-label">{wedding.eventTitle}</p>
            <h1 className="font-script" style={{ fontSize: '3.2rem', lineHeight: 1.15 }}>
              {wedding.groomShort} &amp; {wedding.brideShort}
            </h1>
            <p style={{ marginTop: '12px', opacity: 0.92, fontSize: '0.95rem' }}>
              {wedding.dateText}
            </p>
            {wedding.hijriText && (
              <p style={{ opacity: 0.78, fontSize: '0.84rem', marginBottom: '22px' }}>
                {wedding.hijriText}
              </p>
            )}

            {!opened ? (
              <button
                type="button"
                className="btn btn-gold"
                style={{ marginTop: wedding.hijriText ? 0 : '18px' }}
                onClick={() => setOpened(true)}
              >
                <Heart size={16} /> Buka Jemputan
              </button>
            ) : (
              <span className="badge">Terima kasih kerana membuka jemputan kami</span>
            )}
          </div>
        </section>

        <section className="card" style={{ textAlign: 'center' }}>
          <p
            style={{
              fontSize: '0.82rem',
              letterSpacing: '0.16em',
              color: 'var(--gold)',
              fontWeight: 700,
            }}
          >
            BISMILLAHIRRAHMANIRRAHIM
          </p>
          <p style={{ color: 'var(--muted)', margin: '12px 0 18px', fontSize: '0.94rem' }}>
            {wedding.greeting}
          </p>
          {wedding.hosts && <p style={{ fontWeight: 700, marginBottom: '16px' }}>{wedding.hosts}</p>}

          <div
            style={{
              background: 'var(--surface-alt)',
              borderRadius: '16px',
              padding: '18px 14px',
              marginBottom: '16px',
            }}
          >
            <p className="font-serif" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
              {wedding.groomFull}
            </p>
            <p className="font-script" style={{ fontSize: '1.9rem', color: 'var(--gold)' }}>
              &amp;
            </p>
            <p className="font-serif" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
              {wedding.brideFull}
            </p>
          </div>

          <div className="countdown-grid">
            <div className="countdown-box">
              <div className="countdown-num">{countdown.days}</div>
              <div className="countdown-unit">Hari</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-num">{countdown.hours}</div>
              <div className="countdown-unit">Jam</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-num">{countdown.minutes}</div>
              <div className="countdown-unit">Minit</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-num">{countdown.seconds}</div>
              <div className="countdown-unit">Saat</div>
            </div>
          </div>
        </section>

        <section id="lokasi" className="card">
          <h2 className="font-serif" style={{ marginBottom: '14px', fontSize: '1.35rem' }}>
            Maklumat Majlis
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px' }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <Calendar size={18} color="var(--primary)" style={{ marginTop: '3px' }} />
              <div>
                <strong>{wedding.dateText}</strong>
                {wedding.hijriText && (
                  <div style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>
                    {wedding.hijriText}
                  </div>
                )}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <Clock size={18} color="var(--primary)" style={{ marginTop: '3px' }} />
              <div>
                <strong>{wedding.timeText}</strong>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <MapPin size={18} color="var(--primary)" style={{ marginTop: '3px' }} />
              <div>
                <strong>{wedding.venueName}</strong>
                {wedding.venueAddress && (
                  <div style={{ fontSize: '0.88rem', color: 'var(--muted)' }}>
                    {wedding.venueAddress}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a
              href={wedding.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <Navigation size={15} /> Google Maps
            </a>
            <a href={wedding.wazeUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
              Waze
            </a>
            <a href={calendarUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
              Simpan Tarikh
            </a>
          </div>
        </section>

        {wedding.schedule?.length > 0 && (
          <section className="card">
            <h2 className="font-serif" style={{ fontSize: '1.35rem' }}>
              Atur Cara Majlis
            </h2>
            <div className="timeline">
              {wedding.schedule.map((item, idx) => (
                <div key={`${item.time}-${idx}`} className="timeline-item">
                  <span className="timeline-time">{item.time}</span>
                  <span>{item.title}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {hasGiftBank && (
          <section id="hadiah" className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <Gift size={20} color="var(--primary)" />
              <h2 className="font-serif" style={{ fontSize: '1.35rem' }}>
                Salam Kaut Digital
              </h2>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '14px' }}>
              Kehadiran dan doa restu anda sudah memadai. Bagi yang ingin menitipkan tanda ingatan:
            </p>
            <div
              style={{
                background: 'var(--surface-alt)',
                borderRadius: '14px',
                padding: '16px',
                marginBottom: '12px',
              }}
            >
              <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
                {wedding.giftBank.bank}
              </div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '0.04em' }}>
                {wedding.giftBank.accountNumber}
              </div>
              <div style={{ fontSize: '0.9rem' }}>{wedding.giftBank.accountName}</div>
            </div>
            <button type="button" className="btn btn-outline" onClick={handleCopyAccount}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? 'Nombor Akaun Disalin' : 'Salin Nombor Akaun'}
            </button>
          </section>
        )}

        <section id="rsvp" className="card">
          <h2 className="font-serif" style={{ fontSize: '1.35rem', marginBottom: '6px' }}>
            RSVP &amp; Ucapan Tetamu
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.88rem', marginBottom: '16px' }}>
            Jumlah tetamu disahkan hadir setakat ini: <strong>{totalAttending} orang</strong>
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="guest-name">Nama Penuh</label>
              <input
                id="guest-name"
                className="input"
                type="text"
                placeholder="Contoh: Ahmad & Keluarga"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="grid-2" style={{ gap: '12px' }}>
              <div className="form-group">
                <label htmlFor="guest-attendance">Status Kehadiran</label>
                <select
                  id="guest-attendance"
                  className="select"
                  value={form.attendance}
                  onChange={(e) => setForm({ ...form, attendance: e.target.value })}
                >
                  <option value="Hadir">Hadir</option>
                  <option value="Tidak Dapat Hadir">Tidak Dapat Hadir</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="guest-count">Bilangan Tetamu</label>
                <select
                  id="guest-count"
                  className="select"
                  value={form.guests}
                  disabled={form.attendance !== 'Hadir'}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                >
                  <option value="1">1 orang</option>
                  <option value="2">2 orang</option>
                  <option value="3">3 orang</option>
                  <option value="4">4 orang</option>
                  <option value="5">5 orang</option>
                  <option value="6">6+ orang</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="guest-message">Ucapan &amp; Doa</label>
              <textarea
                id="guest-message"
                className="textarea"
                rows="3"
                placeholder="Titipkan ucapan indah untuk pasangan mempelai..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%' }}
              disabled={submitting}
            >
              <Send size={15} /> {submitting ? 'Menghantar...' : 'Hantar RSVP & Ucapan'}
            </button>

            {submitted && (
              <p
                style={{
                  color: 'var(--primary)',
                  fontSize: '0.88rem',
                  marginTop: '10px',
                  textAlign: 'center',
                }}
              >
                Terima kasih! RSVP dan ucapan anda telah direkodkan.
              </p>
            )}

            {submitError && (
              <p style={{ color: '#b42318', fontSize: '0.88rem', marginTop: '10px', textAlign: 'center' }}>
                {submitError}
              </p>
            )}
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '22px' }}>
            {wishes.length === 0 ? (
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', textAlign: 'center' }}>
                Jadilah yang pertama menitipkan ucapan buat pasangan mempelai.
              </p>
            ) : (
              wishes.map((wish) => (
                <div key={wish.id} className="wish-item">
                  <div className="wish-head">
                    <strong>{wish.name}</strong>
                    <span style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>
                      {wish.attendance}
                      {wish.attendance === 'Hadir' ? ` (${wish.guests})` : ''} •{' '}
                      {formatWishTime(wish.createdAt)}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text)' }}>{wish.message}</p>
                </div>
              ))
            )}
          </div>
        </section>

        {wedding.contacts?.length > 0 && (
          <section id="hubungi" className="card">
            <h2 className="font-serif" style={{ fontSize: '1.35rem', marginBottom: '12px' }}>
              Hubungi Wakil Keluarga
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {wedding.contacts.map((contact, idx) => (
                <div
                  key={`${contact.phone}-${idx}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    background: 'var(--surface-alt)',
                  }}
                >
                  <span style={{ fontWeight: 600, fontSize: '0.94rem' }}>{contact.name}</span>
                  <a
                    href={`tel:${contact.phone}`}
                    className="btn btn-outline"
                    style={{ padding: '7px 14px' }}
                  >
                    <Phone size={14} /> Hubungi
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <nav className="action-bar" aria-label="Navigasi pantas kad kahwin">
        <a href="#lokasi" className="action-btn">
          <MapPin size={17} />
          <span>Lokasi</span>
        </a>
        {hasGiftBank && (
          <a href="#hadiah" className="action-btn">
            <Gift size={17} />
            <span>Hadiah</span>
          </a>
        )}
        <a href="#rsvp" className="action-btn">
          <Heart size={17} />
          <span>RSVP</span>
        </a>
        {wedding.contacts?.length > 0 && (
          <a href="#hubungi" className="action-btn">
            <Phone size={17} />
            <span>Hubungi</span>
          </a>
        )}
      </nav>
    </main>
  );
}
