import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Check,
  Heart,
  MapPin,
  MessageSquareHeart,
  Smartphone,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { PACKAGES, THEMES } from '../data/weddings.js';

export default function HomePage() {
  const [themes, setThemes] = useState(THEMES);

  useEffect(() => {
    let active = true;
    fetch('/api/weddings')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.weddings?.length) return;
        setThemes(
          data.weddings.map((w) => ({
            slug: w.slug,
            title: `${w.groomShort} & ${w.brideShort}`,
            themeName: w.themeName || 'Kad Digital Eksklusif',
            style: w.themeStyle || w.venueName,
            dateLabel: w.dateText,
            accent: w.themeAccent || '#1f4e43',
            badge: w.badge || 'Kad Aktif',
          }))
        );
      })
      .catch(() => {
        // Fallback to static sample themes if API is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  const primarySlug = themes[0]?.slug || 'aiman-nurul';

  return (
    <div>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <Heart size={18} />
            </span>
            <span>jomkahwin.muxxdev.com</span>
          </Link>

          <nav className="nav-links">
            <a href="#tema">Tema Demo</a>
            <a href="#kelebihan">Kelebihan</a>
            <a href="#pakej">Pakej Harga</a>
            <Link to="/admin">Dashboard Admin</Link>
          </nav>

          <Link to={`/w/${primarySlug}`} className="btn btn-primary">
            Lihat Demo <ArrowRight size={16} />
          </Link>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="pill">
              <Sparkles size={14} /> Kad Kahwin Digital Moden Malaysia
            </span>
            <h1 className="font-serif">
              Jemputan Hari Bahagia Lebih Elegan, Pantas &amp; Mesra Tetamu
            </h1>
            <p>
              Kongsikan satu pautan eksklusif melalui WhatsApp lengkap dengan countdown, navigasi
              Waze &amp; Google Maps, RSVP automatik, buku ucapan, dan Salam Kaut digital.
            </p>

            <div className="hero-actions">
              <Link to={`/w/${primarySlug}`} className="btn btn-primary">
                Buka Demo /w/{primarySlug} <ArrowRight size={16} />
              </Link>
              <a href="#pakej" className="btn btn-outline">
                Lihat Pakej Harga
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <div className="stat-value">100%</div>
                <div className="stat-label">Responsif Mobile</div>
              </div>
              <div>
                <div className="stat-value">&lt; 24 Jam</div>
                <div className="stat-label">Siap Dihantar</div>
              </div>
              <div>
                <div className="stat-value">RSVP Live</div>
                <div className="stat-label">Disegerakkan Automatik</div>
              </div>
            </div>
          </div>

          <div>
            <div className="phone-preview">
              <div className="phone-preview-inner">
                <div className="preview-label">Walimatulurus</div>
                <div className="preview-names font-script">Aiman &amp; Nurul</div>
                <p className="preview-meta">
                  Sabtu, 21 Ogos 2027
                  <br />
                  Dewan Seri Astana, Putrajaya
                </p>
                <Link to="/w/aiman-nurul" className="btn btn-gold" style={{ width: '100%' }}>
                  Buka Kad Digital
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tema" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="font-serif">Pilihan Tema Kad Kahwin</h2>
            <p>
              Cuba sendiri pengalaman penuh kad jemputan digital kami termasuk laluan SPA terus ke
              halaman pasangan.
            </p>
          </div>

          <div className="grid-2">
            {themes.map((theme) => (
              <div key={theme.slug} className="card">
                <div className="theme-banner" style={{ background: theme.accent }}>
                  <span className="badge">{theme.badge}</span>
                  <div className="font-script" style={{ fontSize: '2.4rem', lineHeight: 1.15 }}>
                    {theme.title}
                  </div>
                  <p style={{ opacity: 0.9, fontSize: '0.9rem', marginTop: '6px' }}>
                    {theme.dateLabel}
                  </p>
                </div>

                <h3 className="font-serif" style={{ fontSize: '1.25rem', marginBottom: '4px' }}>
                  {theme.themeName}
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.92rem', marginBottom: '18px' }}>
                  {theme.style}
                </p>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <Link to={`/w/${theme.slug}`} className="btn btn-primary">
                    Pratonton Kad <ExternalLink size={15} />
                  </Link>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      fontSize: '0.84rem',
                      color: 'var(--muted)',
                    }}
                  >
                    /w/{theme.slug}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="kelebihan" className="section" style={{ background: 'var(--surface-alt)' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="font-serif">Semua Keperluan Majlis Dalam Satu Pautan</h2>
            <p>
              Direka khusus untuk keselesaan tetamu di telefon pintar tanpa perlu muat turun
              aplikasi.
            </p>
          </div>

          <div className="grid-3">
            <div className="card">
              <Smartphone size={26} color="var(--primary)" style={{ marginBottom: '12px' }} />
              <h3 className="font-serif" style={{ marginBottom: '8px' }}>
                Pantas &amp; Ringan
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>
                Dibina dengan React + Vite supaya kad dibuka dalam sekelip mata walaupun capaian
                internet tetamu perlahan.
              </p>
            </div>

            <div className="card">
              <MapPin size={26} color="var(--primary)" style={{ marginBottom: '12px' }} />
              <h3 className="font-serif" style={{ marginBottom: '8px' }}>
                Navigasi Satu Klik
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>
                Tetamu boleh terus membuka lokasi dewan di Google Maps atau Waze serta simpan tarikh
                ke kalendar telefon.
              </p>
            </div>

            <div className="card">
              <MessageSquareHeart
                size={26}
                color="var(--primary)"
                style={{ marginBottom: '12px' }}
              />
              <h3 className="font-serif" style={{ marginBottom: '8px' }}>
                RSVP &amp; Ucapan Tetamu
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>
                Urus jumlah kehadiran tetamu secara langsung sambil membaca doa dan ucapan indah
                sebelum hari bahagia.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="pakej" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="font-serif">Pakej Harga Telus &amp; Berbaloi</h2>
            <p>
              Bayaran sekali sahaja tanpa caj tersembunyi. Pilih pakej yang sesuai untuk majlis
              anda.
            </p>
          </div>

          <div className="grid-3">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`card ${pkg.highlighted ? 'card-highlighted' : ''}`}
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <span className="pill" style={{ marginBottom: '12px' }}>
                    {pkg.tag}
                  </span>
                  <h3 className="font-serif" style={{ fontSize: '1.35rem' }}>
                    {pkg.name}
                  </h3>
                  <div className="price">{pkg.price}</div>
                  <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>{pkg.description}</p>

                  <ul className="feature-list">
                    {pkg.features.map((feat) => (
                      <li key={feat}>
                        <Check
                          size={16}
                          color="var(--primary)"
                          style={{ flexShrink: 0, marginTop: '3px' }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`https://wa.me/60123456789?text=${encodeURIComponent(
                    `Hai MuxxDev, saya berminat dengan ${pkg.name} (${pkg.price}) di jomkahwin.muxxdev.com.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className={`btn ${pkg.highlighted ? 'btn-primary' : 'btn-outline'}`}
                  style={{ width: '100%' }}
                >
                  Tempah Melalui WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <p>
            &copy; {new Date().getFullYear()} <strong>jomkahwin.muxxdev.com</strong> — Kad Kahwin
            Digital Marketplace.
          </p>
          <Link to="/admin" className="admin-footer-link">
            <ShieldCheck size={15} /> Admin Dashboard
          </Link>
        </div>
      </footer>
    </div>
  );
}
