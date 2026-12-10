import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  Edit3,
  ExternalLink,
  Heart,
  Lock,
  LogOut,
  Music,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  Users,
  X,
  AlertTriangle,
} from 'lucide-react';
import { TEMPLATE_LIST } from '../data/weddings.js';

const TOKEN_STORAGE_KEY = 'jemputan_admin_token';

const THEME_PRESETS = TEMPLATE_LIST.map((tpl) => ({
  templateId: tpl.id,
  name: `${tpl.id} · ${tpl.name}`,
  style: `${tpl.id} • ${tpl.subtitle}`,
  accent: tpl.palette.accent,
}));

function createEmptyForm() {
  return {
    slug: '',
    templateId: THEME_PRESETS[0].templateId,
    themeName: THEME_PRESETS[0].name,
    themeStyle: THEME_PRESETS[0].style,
    themeAccent: THEME_PRESETS[0].accent,
    badge: 'Kad Pelanggan',
    featuredOnHome: false,
    eventTitle: 'Walimatulurus',
    groomShort: '',
    brideShort: '',
    groomFull: '',
    brideFull: '',
    hosts: '',
    greeting:
      'Dengan penuh rasa kesyukuran ke hadrat Ilahi, kami menjemput Tuan/Puan/Encik/Cik sekeluarga ke majlis perkahwinan kami.',
    isoDate: '2027-08-21T11:30:00+08:00',
    dateText: 'Sabtu, 21 Ogos 2027',
    hijriText: '',
    timeText: '11:30 Pagi – 4:00 Petang',
    venueName: '',
    venueAddress: '',
    googleMapsUrl: '',
    wazeUrl: '',
    musicUrl: '',
    musicTitle: 'Satu Shaf Dibelakangku',
    schedule: [
      { time: '11:30 Pagi', title: 'Ketibaan Tetamu & Jamuan Makan' },
      { time: '1:00 Petang', title: 'Ketibaan Pengantin & Bersanding' },
      { time: '4:00 Petang', title: 'Majlis Bersurai' },
    ],
    contacts: [{ name: '', phone: '' }],
    giftBank: {
      bank: '',
      accountName: '',
      accountNumber: '',
    },
  };
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function formatDateTime(value) {
  if (!value) return '-';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString('ms-MY', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function AdminDashboardPage() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY) || '');
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [usingDefaultPassword, setUsingDefaultPassword] = useState(false);

  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [weddings, setWeddings] = useState([]);
  const [dbTemplates, setDbTemplates] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [toast, setToast] = useState('');

  const [activeTab, setActiveTab] = useState('cards'); // 'cards' | 'rsvp' | 'templates'
  const [tplModalOpen, setTplModalOpen] = useState(false);
  const [editingTplId, setEditingTplId] = useState(null);
  const [savingTpl, setSavingTpl] = useState(false);
  const [tplForm, setTplForm] = useState({
    id: '',
    name: '',
    slug: '',
    category: 'Moden',
    description: '',
    coverImagePath: '',
    accent: '#7c0a21',
    layout: 'arch',
    status: 'active',
  });
  const [selectedRsvpSlug, setSelectedRsvpSlug] = useState('');
  const [rsvpFilter, setRsvpFilter] = useState('all'); // 'all' | 'Hadir' | 'Tidak Dapat Hadir'
  const [rsvpSearch, setRsvpSearch] = useState('');
  const [copiedSlug, setCopiedSlug] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingSlug, setEditingSlug] = useState(null);
  const [cardForm, setCardForm] = useState(createEmptyForm);
  const [slugTouched, setSlugTouched] = useState(false);
  const [savingCard, setSavingCard] = useState(false);
  const [uploadingAudio, setUploadingAudio] = useState(false);
  const [audioUploadError, setAudioUploadError] = useState('');

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(''), 3200);
  }, []);

  const authFetch = useCallback(
    async (url, options = {}) => {
      const res = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          ...(options.headers || {}),
        },
      });
      if (res.status === 401) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        setToken('');
        setAuthenticated(false);
        throw new Error('Sesi admin tamat. Sila log masuk semula.');
      }
      return res;
    },
    [token]
  );

  const loadWeddings = useCallback(async () => {
    if (!token) return;
    setLoadingData(true);
    setErrorMsg('');
    try {
      const [res, tplRes] = await Promise.all([
        authFetch('/api/admin/weddings'),
        authFetch('/api/admin/templates').catch(() => null),
      ]);
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Gagal memuatkan data.');
      const list = data.weddings || [];
      setWeddings(list);
      setUsingDefaultPassword(Boolean(data.usingDefaultPassword));
      setSelectedRsvpSlug((prev) =>
        prev && list.some((w) => w.slug === prev) ? prev : list[0]?.slug || ''
      );
      if (tplRes && tplRes.ok) {
        const tplData = await tplRes.json();
        setDbTemplates(tplData.templates || []);
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Gagal memuatkan data admin.');
    } finally {
      setLoadingData(false);
    }
  }, [authFetch, token]);

  useEffect(() => {
    let active = true;
    if (!token) {
      setAuthenticated(false);
      setAuthChecked(true);
      return undefined;
    }

    fetch('/api/admin/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.authenticated) {
          setAuthenticated(true);
          setUsingDefaultPassword(Boolean(data.usingDefaultPassword));
        } else {
          localStorage.removeItem(TOKEN_STORAGE_KEY);
          setToken('');
          setAuthenticated(false);
        }
      })
      .catch(() => {
        if (active) setAuthenticated(false);
      })
      .finally(() => {
        if (active) setAuthChecked(true);
      });

    return () => {
      active = false;
    };
  }, [token]);

  useEffect(() => {
    if (authenticated) {
      loadWeddings();
    }
  }, [authenticated, loadWeddings]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!passwordInput.trim() || loggingIn) return;
    setLoggingIn(true);
    setLoginError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Log masuk gagal.');
      }
      localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
      setToken(data.token);
      setUsingDefaultPassword(Boolean(data.usingDefaultPassword));
      setAuthenticated(true);
      setPasswordInput('');
    } catch (err) {
      setLoginError(err?.message || 'Tidak dapat menyambung ke pelayan.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken('');
    setAuthenticated(false);
    setWeddings([]);
  };

  const allPresets = useMemo(() => {
    const map = new Map(THEME_PRESETS.map((p) => [p.templateId, p]));
    for (const t of dbTemplates) {
      map.set(t.id, {
        templateId: t.id,
        name: `${t.id} · ${t.name}`,
        style: `${t.id} • ${t.description || t.name}`,
        accent: t.designConfig?.palette?.accent || '#7c0a21',
      });
    }
    return Array.from(map.values());
  }, [dbTemplates]);

  const openCreateTplModal = () => {
    setEditingTplId(null);
    setTplForm({
      id: `WD0${51 + dbTemplates.length}`,
      name: '',
      slug: '',
      category: 'Moden',
      description: '',
      coverImagePath: '/covers/wd021.svg',
      accent: '#7c0a21',
      layout: 'arch',
      status: 'active',
    });
    setTplModalOpen(true);
  };

  const openEditTplModal = (tpl) => {
    setEditingTplId(tpl.id);
    setTplForm({
      id: tpl.id,
      name: tpl.name,
      slug: tpl.slug,
      category: tpl.category || 'Moden',
      description: tpl.description || '',
      coverImagePath: tpl.coverImagePath || '',
      accent: tpl.designConfig?.palette?.accent || '#7c0a21',
      layout: tpl.designConfig?.layout || 'arch',
      status: tpl.status === 'inactive' ? 'inactive' : 'active',
    });
    setTplModalOpen(true);
  };

  const handleSaveTemplate = async (e) => {
    e.preventDefault();
    if (savingTpl) return;
    setSavingTpl(true);
    setErrorMsg('');
    try {
      const existing = dbTemplates.find((t) => t.id === editingTplId);
      const basePalette = existing?.designConfig?.palette || {
        bg: '#faf8f5',
        surface: '#ffffff',
        coverTop: '#f5efe6',
        coverBottom: '#ece3d5',
        text: '#2c2520',
        muted: '#73685f',
        accent: tplForm.accent,
        accentLight: '#d8c2a0',
        border: 'rgba(124,10,33,0.28)',
        sealBg: tplForm.accent,
        sealRing: '#e5d4be',
        sealText: '#ffffff',
      };
      const payload = {
        id: tplForm.id,
        name: tplForm.name,
        slug: tplForm.slug || slugify(`${tplForm.id}-${tplForm.name}`),
        category: tplForm.category,
        description: tplForm.description,
        coverImagePath: tplForm.coverImagePath,
        previewImagePath: tplForm.coverImagePath,
        status: tplForm.status,
        designConfig: {
          ...(existing?.designConfig || {}),
          layout: tplForm.layout,
          palette: { ...basePalette, accent: tplForm.accent, sealBg: tplForm.accent },
        },
        animationConfig: existing?.animationConfig || {
          motion: 'gentle-sway',
          particle: 'gold-dust',
          swayAmplitude: 2,
          duration: 6,
          parallax: true,
        },
        demoData: existing?.demoData || {
          groomShort: 'Pengantin',
          brideShort: 'Mempelai',
          eventTitle: 'Walimatul Urus',
          dateText: 'Sabtu, 21 Ogos 2028',
          venueName: 'Dewan Seri Astana, Putrajaya',
        },
      };
      const url = editingTplId
        ? `/api/admin/templates/${encodeURIComponent(editingTplId)}`
        : '/api/admin/templates';
      const res = await authFetch(url, {
        method: editingTplId ? 'PUT' : 'POST',
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Gagal menyimpan template.');
      setTplModalOpen(false);
      showToast(editingTplId ? 'Template berjaya dikemas kini.' : 'Template baru berjaya ditambah.');
      await loadWeddings();
    } catch (err) {
      setErrorMsg(err?.message || 'Gagal menyimpan template.');
    } finally {
      setSavingTpl(false);
    }
  };

  const handleToggleTemplateStatus = async (tpl) => {
    const nextStatus = tpl.status === 'active' ? 'inactive' : 'active';
    try {
      const res = await authFetch(`/api/admin/templates/${encodeURIComponent(tpl.id)}`, {
        method: 'PUT',
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) throw new Error('Gagal menukar status template.');
      showToast(`Template ${tpl.id} kini ${nextStatus === 'active' ? 'Aktif' : 'Tidak Aktif'}.`);
      await loadWeddings();
    } catch (err) {
      setErrorMsg(err?.message || 'Gagal menukar status template.');
    }
  };

  const handleDeleteTemplate = async (tpl) => {
    if (!window.confirm(`Padam template ${tpl.id} (${tpl.name})?`)) return;
    try {
      const res = await authFetch(`/api/admin/templates/${encodeURIComponent(tpl.id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Gagal memadam template.');
      showToast(`Template ${tpl.id} telah dipadam.`);
      await loadWeddings();
    } catch (err) {
      setErrorMsg(err?.message || 'Gagal memadam template.');
    }
  };

  const stats = useMemo(() => {
    let totalRsvps = 0;
    let totalGuests = 0;
    let totalDeclined = 0;
    for (const w of weddings) {
      const list = w.wishes || [];
      totalRsvps += list.length;
      for (const item of list) {
        if (item.attendance === 'Hadir') {
          totalGuests += Number(item.guests || 1);
        } else {
          totalDeclined += 1;
        }
      }
    }
    return {
      totalCards: weddings.length,
      totalRsvps,
      totalGuests,
      totalDeclined,
    };
  }, [weddings]);

  const selectedWedding = useMemo(
    () => weddings.find((w) => w.slug === selectedRsvpSlug) || weddings[0] || null,
    [weddings, selectedRsvpSlug]
  );

  const filteredWishes = useMemo(() => {
    const list = selectedWedding?.wishes || [];
    return list.filter((w) => {
      if (rsvpFilter !== 'all' && w.attendance !== rsvpFilter) return false;
      if (rsvpSearch.trim()) {
        const q = rsvpSearch.trim().toLowerCase();
        const hay = `${w.name || ''} ${w.message || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedWedding, rsvpFilter, rsvpSearch]);

  const openCreateModal = () => {
    setEditingSlug(null);
    setCardForm(createEmptyForm());
    setSlugTouched(false);
    setAudioUploadError('');
    setModalOpen(true);
  };

  const openEditModal = (wedding) => {
    setEditingSlug(wedding.slug);
    setSlugTouched(true);
    setAudioUploadError('');
    setCardForm({
      slug: wedding.slug,
      templateId: wedding.templateId || 'WD001',
      themeName: wedding.themeName || THEME_PRESETS[0].name,
      themeStyle: wedding.themeStyle || THEME_PRESETS[0].style,
      themeAccent: wedding.themeAccent || '#9f7b4b',
      badge: wedding.badge || 'Kad Pelanggan',
      featuredOnHome: Boolean(wedding.featuredOnHome),
      eventTitle: wedding.eventTitle || 'Walimatulurus',
      groomShort: wedding.groomShort || '',
      brideShort: wedding.brideShort || '',
      groomFull: wedding.groomFull || '',
      brideFull: wedding.brideFull || '',
      hosts: wedding.hosts || '',
      greeting: wedding.greeting || '',
      isoDate: wedding.isoDate || '2027-08-21T11:30:00+08:00',
      dateText: wedding.dateText || '',
      hijriText: wedding.hijriText || '',
      timeText: wedding.timeText || '',
      venueName: wedding.venueName || '',
      venueAddress: wedding.venueAddress || '',
      googleMapsUrl: wedding.googleMapsUrl || '',
      wazeUrl: wedding.wazeUrl || '',
      musicUrl: wedding.musicUrl || '',
      musicTitle: wedding.musicTitle || 'Satu Shaf Dibelakangku',
      schedule:
        wedding.schedule?.length > 0
          ? wedding.schedule.map((s) => ({ ...s }))
          : [{ time: '', title: '' }],
      contacts:
        wedding.contacts?.length > 0
          ? wedding.contacts.map((c) => ({ ...c }))
          : [{ name: '', phone: '' }],
      giftBank: {
        bank: wedding.giftBank?.bank || '',
        accountName: wedding.giftBank?.accountName || '',
        accountNumber: wedding.giftBank?.accountNumber || '',
      },
    });
    setModalOpen(true);
  };

  const handleCoupleChange = (field, value) => {
    setCardForm((prev) => {
      const next = { ...prev, [field]: value };
      if (!editingSlug && !slugTouched) {
        next.slug = slugify(`${next.groomShort}-${next.brideShort}`);
      }
      return next;
    });
  };

  const handleAudioUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setAudioUploadError('');
    if (!file.name.toLowerCase().endsWith('.mp3')) {
      setAudioUploadError('Sila pilih fail audio dalam format .mp3 sahaja.');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setAudioUploadError('Saiz fail MP3 terlalu besar (maksimum 15MB).');
      return;
    }

    setUploadingAudio(true);
    try {
      const res = await fetch('/api/admin/upload-audio', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'audio/mpeg',
          'X-File-Name': encodeURIComponent(file.name),
        },
        body: file,
      });
      if (res.status === 401) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        setToken('');
        setAuthenticated(false);
        throw new Error('Sesi admin tamat. Sila log masuk semula.');
      }
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Gagal memuat naik fail MP3.');
      }
      setCardForm((prev) => ({
        ...prev,
        musicUrl: data.musicUrl,
        musicTitle:
          !prev.musicTitle || prev.musicTitle === 'Satu Shaf Dibelakangku'
            ? data.musicTitle || prev.musicTitle
            : prev.musicTitle,
      }));
      showToast('Lagu MP3 berjaya dimuat naik! Tekan Simpan Kad untuk mengaktifkan.');
    } catch (err) {
      setAudioUploadError(err?.message || 'Gagal memuat naik lagu MP3.');
    } finally {
      setUploadingAudio(false);
    }
  };

  const handleSaveCard = async (e) => {
    e.preventDefault();
    if (savingCard) return;
    setSavingCard(true);
    setErrorMsg('');

    try {
      const url = editingSlug
        ? `/api/admin/weddings/${encodeURIComponent(editingSlug)}`
        : '/api/admin/weddings';
      const method = editingSlug ? 'PUT' : 'POST';
      const res = await authFetch(url, {
        method,
        body: JSON.stringify(cardForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Gagal menyimpan kad.');

      setModalOpen(false);
      await loadWeddings();
      showToast(
        editingSlug
          ? `Kad /w/${editingSlug} berjaya dikemas kini.`
          : `Kad baru /w/${data.wedding.slug} berjaya dicipta!`
      );
    } catch (err) {
      setErrorMsg(err?.message || 'Gagal menyimpan kad.');
    } finally {
      setSavingCard(false);
    }
  };

  const handleDeleteCard = async (slug) => {
    if (!window.confirm(`Padam kad "/w/${slug}" bersama semua rekod RSVP?`)) return;
    try {
      const res = await authFetch(`/api/admin/weddings/${encodeURIComponent(slug)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Gagal memadam kad.');
      await loadWeddings();
      showToast(`Kad /w/${slug} telah dipadam.`);
    } catch (err) {
      setErrorMsg(err?.message || 'Gagal memadam kad.');
    }
  };

  const handleDeleteWish = async (slug, wishId) => {
    if (!window.confirm('Padam rekod RSVP / ucapan ini?')) return;
    try {
      const res = await authFetch(
        `/api/admin/weddings/${encodeURIComponent(slug)}/wishes/${encodeURIComponent(wishId)}`,
        { method: 'DELETE' }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Gagal memadam ucapan.');
      setWeddings((prev) =>
        prev.map((w) => (w.slug === slug ? { ...w, wishes: data.wishes || [] } : w))
      );
      showToast('Rekod RSVP telah dipadam.');
    } catch (err) {
      setErrorMsg(err?.message || 'Gagal memadam rekod RSVP.');
    }
  };

  const handleCopyLink = async (slug) => {
    const fullUrl = `${window.location.origin}/w/${slug}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedSlug(slug);
      showToast(`Pautan ${fullUrl} disalin.`);
      setTimeout(() => setCopiedSlug(''), 2000);
    } catch {
      showToast(fullUrl);
    }
  };

  const handleExportCsv = (slug) => {
    const url = `/api/admin/weddings/${encodeURIComponent(slug)}/export.csv?token=${encodeURIComponent(token)}`;
    window.open(url, '_blank');
  };

  if (!authChecked) {
    return (
      <main className="wedding-shell">
        <div className="wedding-container" style={{ textAlign: 'center', paddingTop: '80px' }}>
          <div className="card">Menyemak sesi admin...</div>
        </div>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="wedding-shell">
        <div className="wedding-container" style={{ paddingTop: '56px' }}>
          <div className="card" style={{ maxWidth: '420px', margin: '0 auto', width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div
                className="brand-mark"
                style={{ width: '48px', height: '48px', margin: '0 auto 12px', borderRadius: '16px' }}
              >
                <Lock size={22} />
              </div>
              <h1 className="font-serif" style={{ fontSize: '1.6rem', marginBottom: '6px' }}>
                Admin Dashboard
              </h1>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                jomkahwin.muxxdev.com — Pengurusan Kad &amp; RSVP
              </p>
            </div>

            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label htmlFor="admin-password">Kata Laluan Admin</label>
                <input
                  id="admin-password"
                  className="input"
                  type="password"
                  placeholder="Masukkan kata laluan admin"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  autoFocus
                  required
                />
              </div>

              {loginError && (
                <p style={{ color: '#b42318', fontSize: '0.88rem', marginBottom: '12px' }}>
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%' }}
                disabled={loggingIn}
              >
                {loggingIn ? 'Mengesahkan...' : 'Log Masuk Dashboard'}
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '18px' }}>
              <Link to="/" style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>
                &larr; Kembali ke Halaman Utama
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="admin-page">
      <header className="navbar">
        <div className="container navbar-inner">
          <div className="brand">
            <span className="brand-mark">
              <Heart size={18} />
            </span>
            <div>
              <div>Admin Dashboard</div>
              <div style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--muted)' }}>
                jomkahwin.muxxdev.com
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-outline btn-sm">
              <ArrowLeft size={15} /> Laman Utama
            </Link>
            <button type="button" className="btn btn-primary btn-sm" onClick={openCreateModal}>
              <Plus size={15} /> Cipta Kad Baru
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
              <LogOut size={15} /> Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="container" style={{ padding: '28px 20px 64px' }}>
        {usingDefaultPassword && (
          <div className="admin-alert">
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Peringatan Keselamatan:</strong> Anda sedang menggunakan kata laluan lalai
              (<code>muxxdev2026</code>). Sila tambah <code>ADMIN_PASSWORD=kata_laluan_rahsia</code>{' '}
              dalam <strong>Environment Variables</strong> di Homedroid dan tekan Redeploy.
            </div>
          </div>
        )}

        {toast && <div className="admin-toast">{toast}</div>}
        {errorMsg && <div className="admin-error">{errorMsg}</div>}

        <section className="admin-stats-grid">
          <div className="card admin-stat-card">
            <span className="stat-label">Jumlah Kad Aktif</span>
            <strong className="stat-value">{stats.totalCards}</strong>
          </div>
          <div className="card admin-stat-card">
            <span className="stat-label">Jumlah Rekod RSVP</span>
            <strong className="stat-value">{stats.totalRsvps}</strong>
          </div>
          <div className="card admin-stat-card">
            <span className="stat-label">Tetamu Disahkan Hadir</span>
            <strong className="stat-value">{stats.totalGuests} orang</strong>
          </div>
          <div className="card admin-stat-card">
            <span className="stat-label">Tidak Dapat Hadir</span>
            <strong className="stat-value">{stats.totalDeclined}</strong>
          </div>
        </section>

        <div className="admin-toolbar">
          <div className="admin-tabs">
            <button
              type="button"
              className={`admin-tab ${activeTab === 'cards' ? 'active' : ''}`}
              onClick={() => setActiveTab('cards')}
            >
              Senarai Kad Pelanggan ({weddings.length})
            </button>
            <button
              type="button"
              className={`admin-tab ${activeTab === 'rsvp' ? 'active' : ''}`}
              onClick={() => setActiveTab('rsvp')}
            >
              RSVP &amp; Eksport CSV ({stats.totalRsvps})
            </button>
            <button
              type="button"
              className={`admin-tab ${activeTab === 'templates' ? 'active' : ''}`}
              onClick={() => setActiveTab('templates')}
            >
              Template Pangkalan Data ({dbTemplates.length})
            </button>
          </div>

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={loadWeddings}
            disabled={loadingData}
          >
            <RefreshCw size={14} /> {loadingData ? 'Memuat...' : 'Segar Semula'}
          </button>
        </div>

        {activeTab === 'cards' && (
          <section className="admin-cards-list">
            {weddings.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '44px 20px' }}>
                <p style={{ color: 'var(--muted)', marginBottom: '16px' }}>
                  Belum ada kad kahwin dicipta.
                </p>
                <button type="button" className="btn btn-primary" onClick={openCreateModal}>
                  <Plus size={16} /> Cipta Kad Pelanggan Pertama
                </button>
              </div>
            ) : (
              weddings.map((w) => {
                const wishes = w.wishes || [];
                const attending = wishes
                  .filter((item) => item.attendance === 'Hadir')
                  .reduce((sum, item) => sum + Number(item.guests || 1), 0);

                return (
                  <article key={w.slug} className="card admin-wedding-row">
                    <div className="admin-wedding-info">
                      <span
                        className="theme-swatch"
                        style={{ background: w.themeAccent || '#1f4e43' }}
                        title={w.themeName}
                      />
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                          <h2 className="font-serif" style={{ fontSize: '1.25rem' }}>
                            {w.groomShort} &amp; {w.brideShort}
                          </h2>
                          <span className="slug-chip">/w/{w.slug}</span>
                          {w.featuredOnHome && <span className="pill-mini">Demo Utama</span>}
                        </div>
                        <p style={{ color: 'var(--muted)', fontSize: '0.88rem', marginTop: '4px' }}>
                          {w.dateText} • {w.venueName}
                        </p>
                        <p style={{ color: 'var(--primary)', fontSize: '0.84rem', marginTop: '4px', fontWeight: 600 }}>
                          <Users size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
                          {attending} tetamu hadir ({wishes.length} rekod RSVP) • Tema: {w.themeName}
                        </p>
                      </div>
                    </div>

                    <div className="admin-row-actions">
                      <a
                        href={`/w/${w.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline btn-sm"
                      >
                        <ExternalLink size={14} /> Buka
                      </a>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => handleCopyLink(w.slug)}
                      >
                        {copiedSlug === w.slug ? <Check size={14} /> : <Copy size={14} />}
                        {copiedSlug === w.slug ? 'Disalin' : 'Salin Link'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          setSelectedRsvpSlug(w.slug);
                          setActiveTab('rsvp');
                        }}
                      >
                        RSVP ({wishes.length})
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => openEditModal(w)}
                      >
                        <Edit3 size={14} /> Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteCard(w.slug)}
                        title="Padam Kad"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </section>
        )}

        {activeTab === 'rsvp' && (
          <section className="card">
            {!selectedWedding ? (
              <p style={{ color: 'var(--muted)' }}>Tiada kad dipilih.</p>
            ) : (
              <>
                <div className="admin-rsvp-controls">
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <select
                      className="select"
                      style={{ width: 'auto', minWidth: '220px' }}
                      value={selectedWedding.slug}
                      onChange={(e) => setSelectedRsvpSlug(e.target.value)}
                    >
                      {weddings.map((w) => (
                        <option key={w.slug} value={w.slug}>
                          {w.groomShort} &amp; {w.brideShort} (/w/{w.slug})
                        </option>
                      ))}
                    </select>

                    <select
                      className="select"
                      style={{ width: 'auto' }}
                      value={rsvpFilter}
                      onChange={(e) => setRsvpFilter(e.target.value)}
                    >
                      <option value="all">Semua Status</option>
                      <option value="Hadir">Hadir Sahaja</option>
                      <option value="Tidak Dapat Hadir">Tidak Dapat Hadir</option>
                    </select>

                    <div className="search-box">
                      <Search size={15} color="var(--muted)" />
                      <input
                        type="text"
                        placeholder="Cari nama atau ucapan..."
                        value={rsvpSearch}
                        onChange={(e) => setRsvpSearch(e.target.value)}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => handleExportCsv(selectedWedding.slug)}
                  >
                    <Download size={15} /> Eksport CSV (Excel)
                  </button>
                </div>

                <div className="table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Nama Tetamu</th>
                        <th>Status</th>
                        <th>Bil.</th>
                        <th>Ucapan &amp; Doa</th>
                        <th>Tarikh</th>
                        <th style={{ width: '64px' }}>Tindakan</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredWishes.length === 0 ? (
                        <tr>
                          <td colSpan="6" style={{ textAlign: 'center', color: 'var(--muted)', padding: '28px' }}>
                            Tiada rekod RSVP ditemui untuk penapis ini.
                          </td>
                        </tr>
                      ) : (
                        filteredWishes.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <strong>{item.name}</strong>
                              {item.phone && (
                                <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                                  {item.phone}
                                </div>
                              )}
                            </td>
                            <td>
                              <span
                                className={`status-pill ${
                                  item.attendance === 'Hadir' ? 'status-yes' : 'status-no'
                                }`}
                              >
                                {item.attendance}
                              </span>
                            </td>
                            <td>{item.attendance === 'Hadir' ? item.guests : 0}</td>
                            <td style={{ maxWidth: '340px' }}>{item.message}</td>
                            <td style={{ whiteSpace: 'nowrap', fontSize: '0.82rem', color: 'var(--muted)' }}>
                              {formatDateTime(item.createdAt)}
                            </td>
                            <td>
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                onClick={() => handleDeleteWish(selectedWedding.slug, item.id)}
                                title="Padam RSVP"
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </section>
        )}

        {activeTab === 'templates' && (
          <section className="card" style={{ padding: '20px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap',
                marginBottom: '18px',
              }}
            >
              <div>
                <h2 className="font-serif" style={{ fontSize: '1.25rem' }}>
                  Pengurusan Template Dinamik (D1)
                </h2>
                <p style={{ color: 'var(--muted)', fontSize: '0.86rem' }}>
                  Tambah, edit, padam atau aktif/nyahaktif template tanpa mengubah kod sumber.
                </p>
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={openCreateTplModal}>
                <Plus size={15} /> Tambah Template Baru
              </button>
            </div>

            {dbTemplates.length === 0 ? (
              <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '28px 0' }}>
                Tiada template dalam jadual <code>wedding_templates</code> lagi.
              </p>
            ) : (
              <div className="grid-3" style={{ gap: '14px' }}>
                {dbTemplates.map((tpl) => (
                  <div
                    key={tpl.id}
                    className="card"
                    style={{
                      padding: '14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                      opacity: tpl.status === 'inactive' ? 0.62 : 1,
                    }}
                  >
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <img
                        src={tpl.coverImagePath}
                        alt={tpl.name}
                        style={{
                          width: '54px',
                          height: '92px',
                          objectFit: 'cover',
                          borderRadius: '8px',
                          border: '1px solid var(--border)',
                          flexShrink: 0,
                        }}
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--primary)' }}>
                          {tpl.id} · {tpl.category}
                        </div>
                        <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{tpl.name}</div>
                        <p style={{ fontSize: '0.78rem', color: 'var(--muted)', margin: '4px 0 0' }}>
                          {tpl.description}
                        </p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => handleToggleTemplateStatus(tpl)}
                      >
                        {tpl.status === 'active' ? 'Aktif (Nyahaktif)' : 'Tidak Aktif (Aktifkan)'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => openEditTplModal(tpl)}
                      >
                        <Edit3 size={13} /> Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => handleDeleteTemplate(tpl)}
                        style={{ color: '#b42318' }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {tplModalOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h2 className="font-serif" style={{ fontSize: '1.3rem' }}>
                {editingTplId ? `Edit Template ${editingTplId}` : 'Tambah Template Baru'}
              </h2>
              <button type="button" className="icon-close" onClick={() => setTplModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSaveTemplate} className="modal-body">
              <div className="grid-2" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label>Kod Template *</label>
                  <input
                    className="input"
                    value={tplForm.id}
                    disabled={Boolean(editingTplId)}
                    onChange={(e) => setTplForm({ ...tplForm, id: e.target.value.toUpperCase() })}
                    placeholder="WD051"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Nama Template *</label>
                  <input
                    className="input"
                    value={tplForm.name}
                    onChange={(e) => setTplForm({ ...tplForm, name: e.target.value })}
                    placeholder="Contoh: Royal Ivory"
                    required
                  />
                </div>
              </div>
              <div className="grid-2" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label>Kategori</label>
                  <select
                    className="input"
                    value={tplForm.category}
                    onChange={(e) => setTplForm({ ...tplForm, category: e.target.value })}
                  >
                    {['Bunga', 'Tradisional', 'Klasik', 'Mewah', 'Romantik', 'Alam', 'Moden', 'Islamik', 'Editorial'].map(
                      (cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      )
                    )}
                  </select>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select
                    className="input"
                    value={tplForm.status}
                    onChange={(e) => setTplForm({ ...tplForm, status: e.target.value })}
                  >
                    <option value="active">Aktif</option>
                    <option value="inactive">Tidak Aktif</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Penerangan Ringkas</label>
                <input
                  className="input"
                  value={tplForm.description}
                  onChange={(e) => setTplForm({ ...tplForm, description: e.target.value })}
                />
              </div>
              <div className="grid-2" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label>Laluan Aset Muka Hadapan</label>
                  <input
                    className="input"
                    value={tplForm.coverImagePath}
                    onChange={(e) => setTplForm({ ...tplForm, coverImagePath: e.target.value })}
                    placeholder="/covers/wd021.svg"
                  />
                </div>
                <div className="form-group">
                  <label>Warna Utama (Hex)</label>
                  <input
                    className="input"
                    value={tplForm.accent}
                    onChange={(e) => setTplForm({ ...tplForm, accent: e.target.value })}
                    placeholder="#7c0a21"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setTplModalOpen(false)}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary" disabled={savingTpl}>
                  {savingTpl ? 'Menyimpan...' : 'Simpan Template'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modalOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h2 className="font-serif" style={{ fontSize: '1.35rem' }}>
                {editingSlug ? `Edit Kad /w/${editingSlug}` : 'Cipta Kad Pelanggan Baru'}
              </h2>
              <button type="button" className="icon-close" onClick={() => setModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveCard} className="modal-body">
              <div className="grid-2" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label>Nama Ringkas Pengantin Lelaki *</label>
                  <input
                    className="input"
                    value={cardForm.groomShort}
                    onChange={(e) => handleCoupleChange('groomShort', e.target.value)}
                    placeholder="Contoh: Hakim"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Nama Ringkas Pengantin Perempuan *</label>
                  <input
                    className="input"
                    value={cardForm.brideShort}
                    onChange={(e) => handleCoupleChange('brideShort', e.target.value)}
                    placeholder="Contoh: Sara"
                    required
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label>Slug URL (/w/...) *</label>
                  <input
                    className="input"
                    value={cardForm.slug}
                    disabled={Boolean(editingSlug)}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setCardForm({ ...cardForm, slug: slugify(e.target.value) });
                    }}
                    placeholder="contoh: hakim-sara"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Tajuk Majlis</label>
                  <input
                    className="input"
                    value={cardForm.eventTitle}
                    onChange={(e) => setCardForm({ ...cardForm, eventTitle: e.target.value })}
                    placeholder="Walimatulurus / Majlis Resepsi"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Pilih Template &amp; Tema Warna ({allPresets.length} Rekaan)</label>
                <div className="preset-grid">
                  {allPresets.map((preset) => (
                    <button
                      key={preset.templateId}
                      type="button"
                      className={`preset-btn ${
                        cardForm.templateId === preset.templateId ? 'selected' : ''
                      }`}
                      onClick={() =>
                        setCardForm({
                          ...cardForm,
                          templateId: preset.templateId,
                          themeName: preset.name,
                          themeStyle: preset.style,
                          themeAccent: preset.accent,
                        })
                      }
                    >
                      <span className="preset-dot" style={{ background: preset.accent }} />
                      <span>{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid-2" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label>Nama Penuh Pengantin Lelaki</label>
                  <input
                    className="input"
                    value={cardForm.groomFull}
                    onChange={(e) => setCardForm({ ...cardForm, groomFull: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Nama Penuh Pengantin Perempuan</label>
                  <input
                    className="input"
                    value={cardForm.brideFull}
                    onChange={(e) => setCardForm({ ...cardForm, brideFull: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Nama Tuan Rumah (Ibu Bapa)</label>
                <input
                  className="input"
                  value={cardForm.hosts}
                  onChange={(e) => setCardForm({ ...cardForm, hosts: e.target.value })}
                  placeholder="Contoh: En. Ahmad & Pn. Salmah"
                />
              </div>

              <div className="form-group">
                <label>Ayat Jemputan</label>
                <textarea
                  className="textarea"
                  rows="2"
                  value={cardForm.greeting}
                  onChange={(e) => setCardForm({ ...cardForm, greeting: e.target.value })}
                />
              </div>

              <div className="grid-2" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label>Paparan Tarikh Majlis</label>
                  <input
                    className="input"
                    value={cardForm.dateText}
                    onChange={(e) => setCardForm({ ...cardForm, dateText: e.target.value })}
                    placeholder="Sabtu, 21 Ogos 2027"
                  />
                </div>
                <div className="form-group">
                  <label>Tarikh Hijri (Pilihan)</label>
                  <input
                    className="input"
                    value={cardForm.hijriText}
                    onChange={(e) => setCardForm({ ...cardForm, hijriText: e.target.value })}
                    placeholder="18 Rabiulawal 1449H"
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label>Masa Majlis</label>
                  <input
                    className="input"
                    value={cardForm.timeText}
                    onChange={(e) => setCardForm({ ...cardForm, timeText: e.target.value })}
                    placeholder="11:30 Pagi – 4:00 Petang"
                  />
                </div>
                <div className="form-group">
                  <label>Tarikh Countdown (ISO)</label>
                  <input
                    className="input"
                    value={cardForm.isoDate}
                    onChange={(e) => setCardForm({ ...cardForm, isoDate: e.target.value })}
                    placeholder="2027-08-21T11:30:00+08:00"
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label>Nama Dewan / Lokasi *</label>
                  <input
                    className="input"
                    value={cardForm.venueName}
                    onChange={(e) => setCardForm({ ...cardForm, venueName: e.target.value })}
                    placeholder="Dewan Seri Astana, Putrajaya"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Alamat Penuh</label>
                  <input
                    className="input"
                    value={cardForm.venueAddress}
                    onChange={(e) => setCardForm({ ...cardForm, venueAddress: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label>Link Google Maps (Kosong = Auto)</label>
                  <input
                    className="input"
                    value={cardForm.googleMapsUrl}
                    onChange={(e) => setCardForm({ ...cardForm, googleMapsUrl: e.target.value })}
                    placeholder="https://maps.google.com/..."
                  />
                </div>
                <div className="form-group">
                  <label>Link Waze (Kosong = Auto)</label>
                  <input
                    className="input"
                    value={cardForm.wazeUrl}
                    onChange={(e) => setCardForm({ ...cardForm, wazeUrl: e.target.value })}
                    placeholder="https://waze.com/ul?..."
                  />
                </div>
              </div>

              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Music size={15} /> Lagu Latar Kad (Format MP3)
                </label>
                <div
                  style={{
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    padding: '14px',
                    background: 'var(--surface-alt)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <div className="grid-2" style={{ gap: '10px' }}>
                    <div>
                      <label style={{ fontSize: '0.8rem' }}>Tajuk Lagu Dipaparkan</label>
                      <input
                        className="input"
                        value={cardForm.musicTitle}
                        onChange={(e) => setCardForm({ ...cardForm, musicTitle: e.target.value })}
                        placeholder="Satu Shaf Dibelakangku"
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.8rem' }}>Muat Naik Fail (.mp3, maks 15MB)</label>
                      <label
                        className="btn btn-outline btn-sm"
                        style={{
                          width: '100%',
                          height: '42px',
                          cursor: uploadingAudio ? 'wait' : 'pointer',
                          justifyContent: 'center',
                        }}
                      >
                        <Upload size={15} />
                        <span>{uploadingAudio ? 'Memuat naik MP3...' : 'Pilih & Upload MP3'}</span>
                        <input
                          type="file"
                          accept=".mp3,audio/mpeg"
                          onChange={handleAudioUpload}
                          disabled={uploadingAudio}
                          style={{ display: 'none' }}
                        />
                      </label>
                    </div>
                  </div>

                  {audioUploadError && (
                    <p style={{ color: '#b42318', fontSize: '0.84rem', margin: 0 }}>
                      {audioUploadError}
                    </p>
                  )}

                  {cardForm.musicUrl ? (
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        paddingTop: '4px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>
                          Fail aktif: {cardForm.musicUrl.split('/').pop()}
                        </span>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => setCardForm({ ...cardForm, musicUrl: '' })}
                        >
                          <Trash2 size={13} /> Buang MP3
                        </button>
                      </div>
                      <audio
                        controls
                        src={cardForm.musicUrl}
                        style={{ width: '100%', height: '38px' }}
                      />
                    </div>
                  ) : (
                    <p style={{ fontSize: '0.8rem', color: 'var(--muted)', margin: 0 }}>
                      Tiada MP3 dimuat naik — kad akan memainkan melodi instrumental romantik lalai
                      apabila dibuka.
                    </p>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label>Salam Kaut / Akaun Bank (Pilihan)</label>
                <div className="grid-3" style={{ gap: '10px' }}>
                  <input
                    className="input"
                    placeholder="Nama Bank"
                    value={cardForm.giftBank.bank}
                    onChange={(e) =>
                      setCardForm({
                        ...cardForm,
                        giftBank: { ...cardForm.giftBank, bank: e.target.value },
                      })
                    }
                  />
                  <input
                    className="input"
                    placeholder="Nama Pemegang Akaun"
                    value={cardForm.giftBank.accountName}
                    onChange={(e) =>
                      setCardForm({
                        ...cardForm,
                        giftBank: { ...cardForm.giftBank, accountName: e.target.value },
                      })
                    }
                  />
                  <input
                    className="input"
                    placeholder="Nombor Akaun"
                    value={cardForm.giftBank.accountNumber}
                    onChange={(e) =>
                      setCardForm({
                        ...cardForm,
                        giftBank: { ...cardForm.giftBank, accountNumber: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label>Atur Cara Majlis</label>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() =>
                      setCardForm({
                        ...cardForm,
                        schedule: [...cardForm.schedule, { time: '', title: '' }],
                      })
                    }
                  >
                    + Tambah Baris
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                  {cardForm.schedule.map((item, idx) => (
                    <div key={idx} className="inline-pair">
                      <input
                        className="input"
                        placeholder="Masa (cth: 12:30 Tgh)"
                        value={item.time}
                        onChange={(e) => {
                          const next = [...cardForm.schedule];
                          next[idx] = { ...next[idx], time: e.target.value };
                          setCardForm({ ...cardForm, schedule: next });
                        }}
                      />
                      <input
                        className="input"
                        placeholder="Aktiviti"
                        value={item.title}
                        onChange={(e) => {
                          const next = [...cardForm.schedule];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setCardForm({ ...cardForm, schedule: next });
                        }}
                      />
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          setCardForm({
                            ...cardForm,
                            schedule: cardForm.schedule.filter((_, i) => i !== idx),
                          })
                        }
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label>Wakil Keluarga (Hubungi)</label>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() =>
                      setCardForm({
                        ...cardForm,
                        contacts: [...cardForm.contacts, { name: '', phone: '' }],
                      })
                    }
                  >
                    + Tambah Kenalan
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                  {cardForm.contacts.map((item, idx) => (
                    <div key={idx} className="inline-pair">
                      <input
                        className="input"
                        placeholder="Nama (cth: En. Ahmad - Bapa)"
                        value={item.name}
                        onChange={(e) => {
                          const next = [...cardForm.contacts];
                          next[idx] = { ...next[idx], name: e.target.value };
                          setCardForm({ ...cardForm, contacts: next });
                        }}
                      />
                      <input
                        className="input"
                        placeholder="No. Telefon (+6012...)"
                        value={item.phone}
                        onChange={(e) => {
                          const next = [...cardForm.contacts];
                          next[idx] = { ...next[idx], phone: e.target.value };
                          setCardForm({ ...cardForm, contacts: next });
                        }}
                      />
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          setCardForm({
                            ...cardForm,
                            contacts: cardForm.contacts.filter((_, i) => i !== idx),
                          })
                        }
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={cardForm.featuredOnHome}
                  onChange={(e) => setCardForm({ ...cardForm, featuredOnHome: e.target.checked })}
                />
                <span>Paparkan kad ini dalam senarai Demo di Halaman Utama</span>
              </label>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setModalOpen(false)}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary" disabled={savingCard}>
                  {savingCard ? 'Menyimpan...' : editingSlug ? 'Simpan Perubahan' : 'Cipta Kad'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
