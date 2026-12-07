import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  ChevronRight,
  MapPin,
  Menu,
  MessageSquareHeart,
  Minus,
  Plus,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { FAQS, PACKAGES, THEMES } from '../data/weddings.js';

const WHATSAPP_NUMBER = '60123456789';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'price-list', label: 'PRICE LIST', href: '#price-list' },
  { id: 'info', label: 'INFO', href: '#info' },
  { id: 'faqs', label: 'FAQS', href: '#faqs' },
];

function buildWaLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function HomePage() {
  const [collections, setCollections] = useState(THEMES);
  const [activeNav, setActiveNav] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    let active = true;
    fetch('/api/weddings')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.weddings?.length) return;
        const apiItems = data.weddings.map((w) => ({
          slug: w.slug,
          title: `${w.groomShort} & ${w.brideShort}`,
          groomShort: w.groomShort,
          brideShort: w.brideShort,
          eventTitle: w.eventTitle || 'Walimatul Urus',
          themeName: w.themeName || 'Digital Invitation',
          style: w.themeStyle || w.venueName,
          dateLabel: w.dateText,
          accent: w.themeAccent || '#7c0a21',
          badge: w.badge || 'Active',
        }));

        // Ensure at least 3 collections appear in the 3-column showcase grid
        const existingSlugs = new Set(apiItems.map((item) => item.slug));
        const merged = [...apiItems];
        for (const fallbackItem of THEMES) {
          if (merged.length >= 3) break;
          if (!existingSlugs.has(fallbackItem.slug)) {
            merged.push(fallbackItem);
          }
        }
        setCollections(merged);
      })
      .catch(() => {
        // Fallback to static sample themes if API is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  const handleNavClick = (id) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="jk-page">
      {/* Top Editorial Header */}
      <header className="jk-header">
        <div className="jk-container jk-header-inner">
          <a href="#home" className="jk-logo" onClick={() => handleNavClick('home')}>
            <span className="jk-logo-wordmark">
              <span className="jk-logo-jom">JOM</span>
              <span className="jk-logo-kahwin">KAHWIN.</span>
            </span>
            <span className="jk-logo-tagline">CELEBRATE LOVE, DIGITALLY.</span>
          </a>

          <nav className="jk-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`jk-nav-link ${activeNav === item.id ? 'is-active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="jk-menu-btn"
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="jk-mobile-nav" aria-label="Mobile navigation">
            <div className="jk-container jk-mobile-nav-inner">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className={`jk-nav-link ${activeNav === item.id ? 'is-active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="jk-hero">
          <div className="jk-container jk-hero-grid">
            <div className="jk-hero-copy">
              <p className="jk-hero-eyebrow">DIGITAL INVITATIONS &middot; MADE WITH LOVE</p>

              <h1 className="jk-hero-title">
                WHERE LOVE MEETS
                <br />
                BEAUTIFUL <span className="jk-accent">DESIGN.</span>
              </h1>

              <p className="jk-hero-desc">
                Make every invitation meaningful with elegant digital designs that bring your
                wedding celebration closer to everyone you love.
              </p>

              <p className="jk-hero-meta">
                TIMELESS DESIGN &middot; DIGITAL INVITATIONS &middot; MADE WITH LOVE
              </p>

              <div className="jk-hero-actions">
                <a
                  href="#collections"
                  className="jk-btn-solid"
                  onClick={() => setActiveNav('home')}
                >
                  VIEW COLLECTIONS
                </a>
                <a
                  href="#price-list"
                  className="jk-btn-outline"
                  onClick={() => setActiveNav('price-list')}
                >
                  VIEW PACKAGES
                </a>
              </div>
            </div>

            <div className="jk-hero-media">
              <div className="jk-hero-frame">
                <img
                  src="/images/hero-wedding.jpg"
                  alt="JomKahwin luxury wedding editorial bouquet with deep burgundy silk ribbon, white garden roses, gold rings, and floral stationery"
                  className="jk-hero-img"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Latest Collections Section */}
        <section id="collections" className="jk-section jk-collections">
          <div className="jk-container">
            <p className="jk-eyebrow">WEDDING INVITATIONS</p>
            <h2 className="jk-section-title">LATEST COLLECTIONS</h2>

            <div className="jk-col-grid">
              {collections.map((item) => (
                <article key={item.slug} className="jk-col-card">
                  <Link
                    to={`/w/${item.slug}`}
                    className="jk-phone-link"
                    aria-label={`Pratonton koleksi ${item.themeName} (${item.title})`}
                  >
                    <div className="jk-phone-shell">
                      <div className="jk-phone-island" aria-hidden="true" />
                      <div
                        className="jk-phone-screen"
                        style={{ '--card-accent': item.accent || '#7c0a21' }}
                      >
                        <div className="jk-mini-arch">
                          <span className="jk-mini-eyebrow">{item.eventTitle || 'Walimatul Urus'}</span>
                          <span className="jk-mini-names font-script">
                            {item.groomShort || item.title.split('&')[0]?.trim()}
                            <span className="jk-mini-amp">&amp;</span>
                            {item.brideShort || item.title.split('&')[1]?.trim()}
                          </span>
                          <span className="jk-mini-divider" />
                          <span className="jk-mini-date">{item.dateLabel}</span>
                          <span className="jk-mini-theme">{item.themeName}</span>
                        </div>
                      </div>
                    </div>
                  </Link>

                  <div className="jk-col-actions">
                    <a
                      href={buildWaLink(
                        `Hai JomKahwin, saya berminat untuk menempah koleksi "${item.themeName}" di jomkahwin.muxxdev.com.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="jk-pill-order"
                    >
                      ORDER NOW
                    </a>

                    <Link to={`/w/${item.slug}`} className="jk-view-more">
                      <span>View More</span>
                      <ChevronRight size={14} strokeWidth={1.75} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Price List Section */}
        <section id="price-list" className="jk-section jk-price-section">
          <div className="jk-container">
            <p className="jk-eyebrow">PACKAGES &amp; PRICING</p>
            <h2 className="jk-section-title">PRICE LIST</h2>

            <div className="jk-price-grid">
              {PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`jk-price-card ${pkg.highlighted ? 'is-featured' : ''}`}
                >
                  <div>
                    <div className="jk-price-top">
                      <span className="jk-price-tag">{pkg.tag}</span>
                      <h3 className="jk-price-name">{pkg.name}</h3>
                      <div className="jk-price-amount">{pkg.price}</div>
                      <p className="jk-price-desc">{pkg.description}</p>
                    </div>

                    <ul className="jk-price-features">
                      {pkg.features.map((feat) => (
                        <li key={feat}>
                          <Check size={14} className="jk-check-icon" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={buildWaLink(
                      `Hai JomKahwin, saya berminat dengan ${pkg.name} (${pkg.price}) di jomkahwin.muxxdev.com.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className={pkg.highlighted ? 'jk-btn-solid jk-btn-full' : 'jk-btn-outline jk-btn-full'}
                  >
                    ORDER NOW
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Info / Features Section */}
        <section id="info" className="jk-section jk-info-section">
          <div className="jk-container">
            <p className="jk-eyebrow">CRAFTED FOR YOUR BIG DAY</p>
            <h2 className="jk-section-title">INFO &amp; FEATURES</h2>

            <div className="jk-info-grid">
              <div className="jk-info-card">
                <div className="jk-info-icon">
                  <Smartphone size={20} strokeWidth={1.6} />
                </div>
                <h3 className="jk-info-heading">Instant Mobile Experience</h3>
                <p className="jk-info-text">
                  Share one exclusive link via WhatsApp. Opens smoothly in any mobile browser with
                  zero app downloads required.
                </p>
              </div>

              <div className="jk-info-card">
                <div className="jk-info-icon">
                  <MapPin size={20} strokeWidth={1.6} />
                </div>
                <h3 className="jk-info-heading">One-Tap Maps &amp; Calendar</h3>
                <p className="jk-info-text">
                  Guests can navigate directly via Google Maps or Waze, save the wedding date to
                  their phone calendar, and view the full itinerary.
                </p>
              </div>

              <div className="jk-info-card">
                <div className="jk-info-icon">
                  <MessageSquareHeart size={20} strokeWidth={1.6} />
                </div>
                <h3 className="jk-info-heading">Live RSVP &amp; Guestbook</h3>
                <p className="jk-info-text">
                  Track confirmed attendance in real time, receive heartfelt wishes from loved ones,
                  and include digital Salam Kaut details seamlessly.
                </p>
              </div>
            </div>

            <div className="jk-steps-strip">
              <div className="jk-step-item">
                <span className="jk-step-num">01</span>
                <div>
                  <div className="jk-step-title">Choose Your Design</div>
                  <p className="jk-step-sub">Explore our curated collection and tap View More to preview live.</p>
                </div>
              </div>
              <div className="jk-step-item">
                <span className="jk-step-num">02</span>
                <div>
                  <div className="jk-step-title">Send Wedding Details</div>
                  <p className="jk-step-sub">Tap Order Now via WhatsApp and share your names, date &amp; venue.</p>
                </div>
              </div>
              <div className="jk-step-item">
                <span className="jk-step-num">03</span>
                <div>
                  <div className="jk-step-title">Ready Within 24 Hours</div>
                  <p className="jk-step-sub">Receive your personal jomkahwin.muxxdev.com link ready to share.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section id="faqs" className="jk-section jk-faq-section">
          <div className="jk-container">
            <p className="jk-eyebrow">NEED HELP?</p>
            <h2 className="jk-section-title">FAQS</h2>

            <div className="jk-faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className={`jk-faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="jk-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="jk-faq-icon" aria-hidden="true">
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>
                    {isOpen && <p className="jk-faq-answer">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Editorial Footer */}
      <footer className="jk-footer">
        <div className="jk-container jk-footer-inner">
          <div className="jk-footer-brand">
            <span className="jk-logo-wordmark jk-logo-wordmark-sm">
              <span className="jk-logo-jom">JOM</span>
              <span className="jk-logo-kahwin">KAHWIN.</span>
            </span>
            <p className="jk-footer-copy">
              &copy; {new Date().getFullYear()} <strong>jomkahwin.muxxdev.com</strong> &middot;
              Celebrate Love, Digitally.
            </p>
          </div>

          <Link to="/admin" className="jk-admin-link">
            <ShieldCheck size={14} />
            <span>Admin Dashboard</span>
          </Link>
        </div>
      </footer>
    </div>
  );
}
