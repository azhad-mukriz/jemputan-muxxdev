import React from 'react';
import { ChevronRight } from 'lucide-react';
import { CARD_TEMPLATES } from '../data/weddings.js';
import { MiniThemeIcon } from './ThemeOrnaments.jsx';

const WHATSAPP_NUMBER = '601164142959';

function buildWaLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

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

export default function CollectionCard({ item, onPreview }) {
  const tpl = item.designConfig?.palette
    ? { id: item.templateId, palette: item.designConfig.palette }
    : CARD_TEMPLATES[item.templateId] || CARD_TEMPLATES.WD001;
  const pal = tpl.palette;
  const hasCoverAsset = Boolean(item.coverImagePath);
  const is3D = Boolean(item.designConfig?.scene3dImage);
  const gInit = (item.groomShort || 'A').charAt(0).toUpperCase();
  const bInit = (item.brideShort || 'N').charAt(0).toUpperCase();

  return (
    <article className="jk-col-card">
      <div className="jk-col-code-row">
        <span className="jk-col-code">{item.templateId}</span>
        {is3D && <span className="jk-col-3d-badge">3D CINEMATIC</span>}
      </div>

      <button
        type="button"
        className="jk-phone-link jk-phone-trigger"
        onClick={() => onPreview(item.templateId)}
        aria-label={`Pratonton interaktif ${item.templateId} ${item.themeName}`}
      >
        <div className="jk-phone-shell">
          <div className="jk-phone-island" aria-hidden="true" />
          {is3D ? (
            <div className="jk-phone-screen jk-phone-screen-cover jk-phone-screen-3d">
              <img
                src={item.designConfig.scene3dImage}
                alt={`3D Scene ${item.templateId} ${item.themeName}`}
                className="jk-phone-cover-img"
                loading="lazy"
                draggable={false}
              />
              <div className="jk-phone-3d-overlay">
                <div className="jk-phone-3d-card" style={{ background: pal.surface || '#faf7f2' }}>
                  <span className="jk-phone-3d-monogram" style={{ color: pal.accentLight || pal.accent }}>
                    {gInit}&amp;{bInit}
                  </span>
                </div>
              </div>
            </div>
          ) : hasCoverAsset ? (
            <div className="jk-phone-screen jk-phone-screen-cover" style={{ background: pal.coverTop || pal.bg }}>
              <img
                src={item.coverImagePath}
                alt={`Muka hadapan kad ${item.templateId} ${item.themeName}`}
                className="jk-phone-cover-img"
                loading="lazy"
                draggable={false}
              />
            </div>
          ) : (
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
          )}
        </div>
      </button>

      <div className="jk-col-actions">
        <a
          href={buildWaLink(
            'Hai JomKahwin! Saya berminat nak tempah kad kahwin digital (Pakej Mahligai - RM40). Boleh bantu saya untuk langkah seterusnya? 💍'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="jk-pill-order"
        >
          ORDER NOW
        </a>

        <button
          type="button"
          className="jk-view-more jk-view-more-btn"
          onClick={() => onPreview(item.templateId)}
        >
          <span>View More</span>
          <ChevronRight size={14} strokeWidth={1.75} />
        </button>
      </div>
    </article>
  );
}
