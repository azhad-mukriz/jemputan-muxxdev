import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Menu, ShieldCheck, X } from 'lucide-react';
import { TEMPLATE_GROUPS, TEMPLATE_GROUP_ORDER, THEMES } from '../data/weddings.js';
import CollectionCard from '../components/CollectionCard.jsx';
import PreviewModal from '../components/PreviewModal.jsx';

export default function CollectionsPage() {
  const [collections, setCollections] = useState(THEMES);
  const [selectedGroup, setSelectedGroup] = useState('Semua');
  const [previewTemplateId, setPreviewTemplateId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/weddings')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.weddings?.length) return;
        const apiBySlug = new Map(data.weddings.map((w) => [w.slug, w]));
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
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const visibleCollections =
    selectedGroup === 'Semua'
      ? collections
      : collections.filter((item) => TEMPLATE_GROUPS[item.templateId] === selectedGroup);

  return (
    <div className="jk-page">
      <header className="jk-header">
        <div className="jk-container jk-header-inner">
          <Link to="/" className="jk-logo">
            <span className="jk-logo-wordmark">
              <span className="jk-logo-jom">JOM</span>
              <span className="jk-logo-kahwin">KAHWIN.</span>
            </span>
            <span className="jk-logo-tagline">CELEBRATE LOVE, DIGITALLY.</span>
          </Link>

          <nav className="jk-nav" aria-label="Main navigation">
            <Link to="/" className="jk-nav-link">
              HOME
            </Link>
            <Link to="/collections" className="jk-nav-link is-active">
              COLLECTIONS
            </Link>
            <Link to="/#price-list" className="jk-nav-link">
              PRICE LIST
            </Link>
            <Link to="/#faqs" className="jk-nav-link">
              FAQS
            </Link>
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
              <Link to="/" className="jk-nav-link" onClick={() => setMobileMenuOpen(false)}>
                HOME
              </Link>
              <Link
                to="/collections"
                className="jk-nav-link is-active"
                onClick={() => setMobileMenuOpen(false)}
              >
                COLLECTIONS
              </Link>
              <Link to="/#price-list" className="jk-nav-link" onClick={() => setMobileMenuOpen(false)}>
                PRICE LIST
              </Link>
              <Link to="/#faqs" className="jk-nav-link" onClick={() => setMobileMenuOpen(false)}>
                FAQS
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section className="jk-section jk-collections">
          <div className="jk-container">
            <div style={{ marginBottom: '20px' }}>
              <Link to="/" className="jk-view-more" style={{ fontSize: '0.78rem' }}>
                <ArrowLeft size={14} />
                <span>Kembali ke Halaman Utama</span>
              </Link>
            </div>

            <div className="jk-col-header-row">
              <div>
                <p className="jk-eyebrow">
                  FULL CATALOG &middot; {collections.length} ANIMATED DESIGNS (WD001 – WD020)
                </p>
                <h1 className="jk-section-title">ALL COLLECTIONS</h1>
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
              {visibleCollections.map((item) => (
                <CollectionCard
                  key={item.templateId}
                  item={item}
                  onPreview={setPreviewTemplateId}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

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

      <PreviewModal
        isOpen={Boolean(previewTemplateId)}
        initialTemplateId={previewTemplateId || 'WD001'}
        liveCollections={collections}
        onClose={() => setPreviewTemplateId(null)}
      />
    </div>
  );
}
