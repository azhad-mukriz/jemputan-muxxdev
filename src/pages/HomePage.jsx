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
import {
  CARD_TEMPLATES,
  FAQS,
  PACKAGES,
  TEMPLATE_GROUPS,
  TEMPLATE_GROUP_ORDER,
  THEMES,
} from '../data/weddings.js';
import PreviewModal from '../components/PreviewModal.jsx';
import { MiniThemeIcon } from '../components/ThemeOrnaments.jsx';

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

/**
 * Pure SVG Miniature Ornament Accent inside each HomePage iPhone thumbnail (zero external images)
 */
function MiniCardAccentSvg({ templateId, accent, accentLight }) {
  const extraIcon = MiniThemeIcon({ templateId, accent, accentLight });
  if (extraIcon) return extraIcon;

  if (templateId === 'WD006') {
    return (
      <svg viewBox="0 0 60 20" className="jk-mini-orn-svg" aria-hidden="true">
        <g transform="translate(30, 10)">
          <rect x="-5" y="-5" width="10" height="10" fill="none" stroke={accent} strokeWidth="0.9" />
          <rect
            x="-5"
            y="-5"
            width="10"
            height="10"
            fill="none"
            stroke={accentLight}
            strokeWidth="0.9"
            transform="rotate(45)"
          />
        </g>
      </svg>
    );
  }
  if (templateId === 'WD002') {
    return (
      <svg viewBox="0 0 60 20" className="jk-mini-orn-svg" aria-hidden="true">
        <path d="M 10 12 Q 30 4 50 12" fill="none" stroke={accent} strokeWidth="0.9" />
        <ellipse cx="22" cy="9" rx="4.5" ry="2.2" transform="rotate(-20 22 9)" fill={accentLight} />
        <ellipse cx="38" cy="9" rx="4.5" ry="2.2" transform="rotate(20 38 9)" fill={accentLight} />
      </svg>
    );
  }
  if (templateId === 'WD003') {
    return (
      <svg viewBox="0 0 60 20" className="jk-mini-orn-svg" aria-hidden="true">
        <path d="M 12 16 Q 30 2 48 16" fill="none" stroke={accent} strokeWidth="1.1" />
        <path d="M 30 3 L 33 7 L 30 11 L 27 7 Z" fill={accentLight} stroke={accent} strokeWidth="0.6" />
      </svg>
    );
  }
  if (templateId === 'WD004') {
    return (
      <svg viewBox="0 0 60 20" className="jk-mini-orn-svg" aria-hidden="true">
        <circle cx="30" cy="10" r="3.5" fill={accentLight} stroke={accent} strokeWidth="0.7" />
        <circle cx="22" cy="11" r="2" fill={accentLight} opacity="0.75" />
        <circle cx="38" cy="11" r="2" fill={accentLight} opacity="0.75" />
      </svg>
    );
  }
  if (templateId === 'WD005') {
    return (
      <svg viewBox="0 0 60 12" className="jk-mini-orn-svg" aria-hidden="true">
        <line x1="12" y1="6" x2="48" y2="6" stroke={accent} strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 60 16" className="jk-mini-orn-svg" aria-hidden="true">
      <line x1="8" y1="8" x2="24" y2="8" stroke={accentLight} strokeWidth="0.9" />
      <path d="M 30 4 L 34 8 L 30 12 L 26 8 Z" fill="none" stroke={accent} strokeWidth="0.9" />
      <line x1="36" y1="8" x2="52" y2="8" stroke={accentLight} strokeWidth="0.9" />
    </svg>
  );
}

export default function HomePage() {
  const [collections, setCollections] = useState(THEMES);
  const [activeNav, setActiveNav] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [previewTemplateId, setPreviewTemplateId] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState('Semua');

  const visibleCollections =
    selectedGroup === 'Semua'
      ? collections
      : collections.filter((item) => TEMPLATE_GROUPS[item.templateId] === selectedGroup);

  useEffect(() => {
    let active = true;
    fetch('/api/weddings')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.weddings?.length) return;
        const apiBySlug = new Map(data.weddings.map((w) => [w.slug, w]));

        // Keep all 6 WD001-WD006 showcase templates in order, enriched with live API data if present
        const enriched = THEMES.map((tpl) => {
          const live = apiBySlug.get(tpl.slug);
          if (!live) return tpl;
          return {
            ...tpl,
            title: `${live.groomShort} & ${live.brideShort}`,
            groomShort: live.groomShort,
            brideShort: live.brideShort,
            eventTitle: live.eventTitle || tpl.eventTitle,
            dateLabel: live.dateText || tpl.dateLabel,
            musicUrl: live.musicUrl || '',
            musicTitle: live.musicTitle || 'Satu Shaf Dibelakangku',
          };
        });
        setCollections(enriched);
      })
      .catch(() => {
        // Fallback to static WD001-WD006 themes if API is unreachable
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

        {/* Latest Collections Section (All 20 Animated Templates: WD001 - WD020) */}
        <section id="collections" className="jk-section jk-collections">
          <div className="jk-container">
            <div className="jk-col-header-row">
              <div>
                <p className="jk-eyebrow">WEDDING INVITATIONS &middot; {collections.length} DESIGNS</p>
                <h2 className="jk-section-title">LATEST COLLECTIONS</h2>
              </div>

              <div className="jk-filter-bar" role="tablist" aria-label="Tapis kategori tema">
                {TEMPLATE_GROUP_ORDER.map((group) => {
                  const count =
                    group === 'Semua'
                      ? collections.length
                      : collections.filter((c) => TEMPLATE_GROUPS[c.templateId] === group).length;
                  return (
                    <button
                      key={group}
                      type="button"
                      role="tab"
                      aria-selected={selectedGroup === group}
                      className={`jk-filter-chip ${selectedGroup === group ? 'is-active' : ''}`}
                      onClick={() => setSelectedGroup(group)}
                    >
                      <span>{group}</span>
                      <small>{count}</small>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="jk-col-grid">
              {visibleCollections.map((item) => {
                const tpl = CARD_TEMPLATES[item.templateId] || CARD_TEMPLATES.WD001;
                const pal = tpl.palette;
                return (
                  <article key={item.templateId} className="jk-col-card">
                    <span className="jk-col-code">{item.templateId}</span>

                    <button
                      type="button"
                      className="jk-phone-link jk-phone-trigger"
                      onClick={() => setPreviewTemplateId(item.templateId)}
                      aria-label={`Pratonton interaktif ${item.templateId} ${item.themeName}`}
                    >
                      <div className="jk-phone-shell">
                        <div className="jk-phone-island" aria-hidden="true" />
                        <div
                          className="jk-phone-screen jk-paper-grain"
                          style={{
                            '--card-accent': pal.accent,
                            background: pal.bg,
                            color: pal.text,
                          }}
                        >
                          <div
                            className="jk-mini-arch"
                            style={{
                              borderColor: pal.border,
                              background: pal.surface,
                            }}
                          >
                            <MiniCardAccentSvg
                              templateId={item.templateId}
                              accent={pal.accent}
                              accentLight={pal.accentLight}
                            />
                            <span className="jk-mini-eyebrow" style={{ color: pal.accent }}>
                              {item.eventTitle || 'Walimatul Urus'}
                            </span>
                            <span className="jk-mini-names font-script" style={{ color: pal.text }}>
                              {item.groomShort || item.title.split('&')[0]?.trim()}
                              <span className="jk-mini-amp" style={{ color: pal.accent }}>
                                &amp;
                              </span>
                              {item.brideShort || item.title.split('&')[1]?.trim()}
                            </span>
                            <span className="jk-mini-divider" style={{ background: pal.accentLight }} />
                            <span className="jk-mini-date" style={{ color: pal.muted }}>
                              {item.dateLabel}
                            </span>
                            <span className="jk-mini-theme" style={{ color: pal.accent }}>
                              {item.themeName}
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>

                    <div className="jk-col-actions">
                      <a
                        href={buildWaLink(
                          `Hai JomKahwin, saya berminat untuk menempah koleksi ${item.templateId} "${item.themeName}" di jomkahwin.muxxdev.com.`
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="jk-pill-order"
                      >
                        ORDER NOW
                      </a>

                      <button
                        type="button"
                        className="jk-view-more jk-view-more-btn"
                        onClick={() => setPreviewTemplateId(item.templateId)}
                      >
                        <span>View More</span>
                        <ChevronRight size={14} strokeWidth={1.75} />
                      </button>
                    </div>
                  </article>
                );
              })}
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
                  <p className="jk-step-sub">Explore our 20 animated collections (WD001–WD020) and tap View More to preview live.</p>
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

      {/* Interactive Live Preview Modal with EnvelopeCover & Framer Motion SVG Templates */}
      <PreviewModal
        isOpen={Boolean(previewTemplateId)}
        initialTemplateId={previewTemplateId || 'WD001'}
        liveCollections={collections}
        onClose={() => setPreviewTemplateId(null)}
      />
    </div>
  );
}
