import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import CollectionsPage from './pages/CollectionsPage.jsx';
import WeddingCardPage from './pages/WeddingCardPage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';

function NotFoundPage() {
  return (
    <main className="wedding-shell">
      <div className="wedding-container" style={{ textAlign: 'center', paddingTop: '64px' }}>
        <div className="card">
          <p className="pill" style={{ marginBottom: '12px' }}>
            404 • Halaman Tidak Dijumpai
          </p>
          <h1 className="font-serif" style={{ marginBottom: '12px' }}>
            Kad jemputan tidak ditemui
          </h1>
          <p style={{ color: 'var(--muted)', marginBottom: '24px' }}>
            Pautan yang anda masukkan mungkin tidak sah atau majlis telah tamat.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-primary">
              Ke Halaman Utama
            </Link>
            <Link to="/w/aiman-nurul" className="btn btn-outline">
              Lihat Demo Kad
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/collections" element={<CollectionsPage />} />
      <Route path="/w/:slug" element={<WeddingCardPage />} />
      <Route path="/admin" element={<AdminDashboardPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
