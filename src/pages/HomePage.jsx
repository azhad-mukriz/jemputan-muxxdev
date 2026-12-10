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
  Smartphone,
  X,
} from 'lucide-react';
import { FAQS, PACKAGES, THEMES } from '../data/weddings.js';
import CollectionCard from '../components/CollectionCard.jsx';
import PreviewModal from '../components/PreviewModal.jsx';

const WHATSAPP_NUMBER = '601164142959';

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
  const [previewTemplateId, setPreviewTemplateId] = useState(null);

  // Show only the 3 newest designs in Latest Collections (WD020, WD019, WD018)
  const latestThree = collections.slice(-3).reverse();

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/api/weddings').then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch('/api/templates').then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]).then(([weddingsData, templatesData]) => {
      if (!active) return;
      const apiBySlug = new Map((weddingsData?.weddings || []).map((w) => [w.slug, w]));

      const baseItems = THEMES.map((tpl) => {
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

      const dbItems = (templatesData?.templates || []).map((t) => {
        const demo = t.demoData || {};
        const live = apiBySlug.get(t.slug);
        return {
          templateId: t.id,
          slug: t.slug,
          title: `${demo.groomShort || 'Pengantin'} & ${demo.brideShort || 'Mempelai'}`,
          groomShort: demo.groomShort || 'Pengantin',
          brideShort: demo.brideShort || 'Mempelai',
          eventTitle: demo.eventTitle || 'Walimatul Urus',
          themeName: t.name,
          category: t.category || 'Moden',
          description: t.description || '',
          style: `${t.id} • ${t.description || t.name}`,
          dateLabel: demo.dateText || 'Sabtu, 21 Ogos 2028',
          accent: t.designConfig?.palette?.accent || '#7c0a21',
          badge: t.id,
          coverImagePath: t.coverImagePath || '',
          designConfig: t.designConfig || {},
          animationConfig: t.animationConfig || {},
          demoData: demo,
          musicUrl: live?.musicUrl || demo.musicUrl || '',
          musicTitle: live?.musicTitle || demo.musicTitle || 'Satu Shaf Dibelakangku',
        };
      });

      const merged = new Map(baseItems.map((i) => [i.templateId, i]));
      for (const dbItem of dbItems) merged.set(dbItem.templateId, dbItem);
      setCollections(Array.from(merged.values()));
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
                <Link to="/collections" className="jk-btn-solid">
                  VIEW COLLECTIONS
                </Link>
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

        {/* Latest Collections Section (3 Newest Designs Only) */}
        <section id="collections" className="jk-section jk-collections">
          <div className="jk-container">
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '16px',
                flexWrap: 'wrap',
                marginBottom: '28px',
              }}
            >
              <div>
                <p className="jk-eyebrow">WEDDING INVITATIONS</p>
                <h2 className="jk-section-title" style={{ marginBottom: 0 }}>
                  LATEST COLLECTIONS
                </h2>
              </div>

              <Link to="/collections" className="jk-view-more" style={{ fontWeight: 500 }}>
                <span>View All {collections.length} Collections</span>
                <ChevronRight size={15} strokeWidth={1.75} />
              </Link>
            </div>

            <div className="jk-col-grid">
              {latestThree.map((item) => (
                <CollectionCard
                  key={item.templateId}
                  item={item}
                  onPreview={setPreviewTemplateId}
                />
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
        </div>
      </footer>

      {/* Interactive Live Preview Modal with EnvelopeCover & Framer Motion SVG Templates */}
      <PreviewModal
        isOpen={Boolean(previewTemplateId)}
        initialTemplateId={previewTemplateId || 'WD020'}
        liveCollections={collections}
        onClose={() => setPreviewTemplateId(null)}
      />
    </div>
  );
}
