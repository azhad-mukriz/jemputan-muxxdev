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

const ITEMS_PER_PAGE = 9;

export default function CollectionsPage() {
  const [collections, setCollections] = useState(THEMES);
  const [selectedGroup, setSelectedGroup] = useState('Semua');
  const [currentPage, setCurrentPage] = useState(1);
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

  const totalPages = Math.max(1, Math.ceil(visibleCollections.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedCollections = visibleCollections.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Sliding window of up to 5 page numbers (matching << < 1 2 3 4 5 > >>)
  const maxVisiblePages = 5;
  let windowStart = Math.max(1, safePage - Math.floor(maxVisiblePages / 2));
  let windowEnd = Math.min(totalPages, windowStart + maxVisiblePages - 1);
  if (windowEnd - windowStart + 1 < maxVisiblePages) {
    windowStart = Math.max(1, windowEnd - maxVisiblePages + 1);
  }
  const pageNumbers = [];
  for (let p = windowStart; p <= windowEnd; p += 1) {
    pageNumbers.push(p);
  }

  const handleGroupChange = (group) => {
    setSelectedGroup(group);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    const next = Math.max(1, Math.min(totalPages, page));
    if (next === safePage) return;
    setCurrentPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
                      onClick={() => handleGroupChange(group)}
                    >
                      <span>{group}</span>
                      <small>{count}</small>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="jk-col-grid">
              {paginatedCollections.map((item) => (
                <CollectionCard
                  key={item.templateId}
                  item={item}
                  onPreview={setPreviewTemplateId}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <nav className="jk-pagination-wrap" aria-label="Collection pagination">
                <div className="jk-pagination" role="group">
                  <button
                    type="button"
                    className="jk-page-btn"
                    onClick={() => handlePageChange(1)}
                    disabled={safePage === 1}
                    aria-label="First page"
                  >
                    &laquo;
                  </button>
                  <button
                    type="button"
                    className="jk-page-btn"
                    onClick={() => handlePageChange(safePage - 1)}
                    disabled={safePage === 1}
                    aria-label="Previous page"
                  >
                    &lsaquo;
                  </button>

                  {pageNumbers.map((num) => (
                    <button
                      key={num}
                      type="button"
                      className={`jk-page-btn ${safePage === num ? 'is-active' : ''}`}
                      onClick={() => handlePageChange(num)}
                      aria-current={safePage === num ? 'page' : undefined}
                    >
                      {num}
                    </button>
                  ))}

                  <button
                    type="button"
                    className="jk-page-btn"
                    onClick={() => handlePageChange(safePage + 1)}
                    disabled={safePage === totalPages}
                    aria-label="Next page"
                  >
                    &rsaquo;
                  </button>
                  <button
                    type="button"
                    className="jk-page-btn"
                    onClick={() => handlePageChange(totalPages)}
                    disabled={safePage === totalPages}
                    aria-label="Last page"
                  >
                    &raquo;
                  </button>
                </div>
                <p className="jk-pagination-meta">
                  Showing {startIndex + 1}&ndash;
                  {Math.min(startIndex + ITEMS_PER_PAGE, visibleCollections.length)} of{' '}
                  {visibleCollections.length} designs
                </p>
              </nav>
            )}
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
