import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { TEMPLATE_GROUPS, TEMPLATE_GROUP_ORDER, THEMES } from '../data/weddings.js';
import CollectionCard from '../components/CollectionCard.jsx';
import PreviewModal from '../components/PreviewModal.jsx';

function mapDbTemplateToCollection(tpl) {
  const demo = tpl.demoData || {};
  return {
    templateId: tpl.id,
    slug: tpl.slug,
    title: `${demo.groomShort || 'Pengantin'} & ${demo.brideShort || 'Mempelai'}`,
    groomShort: demo.groomShort || 'Pengantin',
    brideShort: demo.brideShort || 'Mempelai',
    eventTitle: demo.eventTitle || 'Walimatul Urus',
    themeName: tpl.name,
    category: tpl.category || 'Moden',
    description: tpl.description || '',
    style: `${tpl.id} • ${tpl.description || tpl.name}`,
    dateLabel: demo.dateText || 'Sabtu, 21 Ogos 2028',
    accent: tpl.designConfig?.palette?.accent || '#7c0a21',
    badge: tpl.id,
    coverImagePath: tpl.coverImagePath || '',
    previewImagePath: tpl.previewImagePath || tpl.coverImagePath || '',
    designConfig: tpl.designConfig || {},
    animationConfig: tpl.animationConfig || {},
    demoData: demo,
    musicUrl: demo.musicUrl || '',
    musicTitle: demo.musicTitle || 'Satu Shaf Dibelakangku',
  };
}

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
    Promise.all([
      fetch('/api/weddings').then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch('/api/templates').then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]).then(([weddingsData, templatesData]) => {
      if (!active) return;
      const apiBySlug = new Map((weddingsData?.weddings || []).map((w) => [w.slug, w]));

      const baseItems = THEMES.map((tpl) => {
        const live = apiBySlug.get(tpl.slug);
        return {
          ...tpl,
          category: TEMPLATE_GROUPS[tpl.templateId] || 'Moden',
          ...(live
            ? {
                title: `${live.groomShort} & ${live.brideShort}`,
                groomShort: live.groomShort,
                brideShort: live.brideShort,
                eventTitle: live.eventTitle || tpl.eventTitle,
                dateLabel: live.dateText || tpl.dateLabel,
                musicUrl: live.musicUrl || '',
                musicTitle: live.musicTitle || 'Satu Shaf Dibelakangku',
              }
            : {}),
        };
      });

      const dbItems = (templatesData?.templates || []).map((t) => {
        const mapped = mapDbTemplateToCollection(t);
        const live = apiBySlug.get(mapped.slug);
        if (!live) return mapped;
        return {
          ...mapped,
          musicUrl: live.musicUrl || mapped.musicUrl,
          musicTitle: live.musicTitle || mapped.musicTitle,
        };
      });

      const mergedMap = new Map(baseItems.map((i) => [i.templateId, i]));
      for (const dbItem of dbItems) {
        mergedMap.set(dbItem.templateId, dbItem);
      }
      setCollections(Array.from(mergedMap.values()));
    });
    return () => {
      active = false;
    };
  }, []);

  const categories = Array.from(
    new Set([
      ...TEMPLATE_GROUP_ORDER,
      ...collections.map((c) => c.category || TEMPLATE_GROUPS[c.templateId]).filter(Boolean),
    ])
  );

  const visibleCollections =
    selectedGroup === 'Semua'
      ? collections
      : collections.filter(
          (item) => (item.category || TEMPLATE_GROUPS[item.templateId]) === selectedGroup
        );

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
                  FULL CATALOG &middot; {collections.length} ANIMATED DESIGNS
                </p>
                <h1 className="jk-section-title">ALL COLLECTIONS</h1>
              </div>

              <div className="jk-filter-bar" role="tablist" aria-label="Tapis kategori tema">
                {categories.map((group) => {
                  const count =
                    group === 'Semua'
                      ? collections.length
                      : collections.filter(
                          (c) => (c.category || TEMPLATE_GROUPS[c.templateId]) === group
                        ).length;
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
