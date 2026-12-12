import React from 'react';

export default function SiteFooter() {
  return (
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
  );
}
