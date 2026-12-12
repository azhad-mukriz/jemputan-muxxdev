import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Edit3,
  ExternalLink,
  Lock,
  LogOut,
  MessageSquarePlus,
  Music,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
  Trash2,
  Upload,
  Wallet,
  X,
} from 'lucide-react';
import { TEMPLATE_LIST } from '../data/weddings.js';
import SiteFooter from '../components/SiteFooter.jsx';

const TOKEN_STORAGE_KEY = 'jemputan_admin_token';
const ORDER_META_STORAGE_KEY = 'jemputan_admin_order_meta';

const THEME_PRESETS = TEMPLATE_LIST.map((tpl) => ({
  templateId: tpl.id,
  name: `${tpl.id} · ${tpl.name}`,
  displayName: tpl.name,
  style: `${tpl.id} • ${tpl.subtitle}`,
  accent: tpl.palette.accent,
  coverImagePath: tpl.coverImagePath || '',
  category: tpl.category || 'Boutique',
}));

const ORDER_STATUSES = ['All', 'Pending', 'In Progress', 'Completed'];

function loadOrderMeta() {
  try {
    const raw = localStorage.getItem(ORDER_META_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveOrderMeta(meta) {
  try {
    localStorage.setItem(ORDER_META_STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // ignore storage quota errors
  }
}

function createEmptyForm() {
  return {
    slug: '',
    templateId: THEME_PRESETS[0].templateId,
    themeName: THEME_PRESETS[0].name,
    themeStyle: THEME_PRESETS[0].style,
    themeAccent: THEME_PRESETS[0].accent,
    badge: 'Client Card',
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
  return d.toLocaleString('en-MY', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatRm(amount) {
  const num = Number(amount);
  const safe = Number.isFinite(num) ? num : 0;
  return `RM ${safe.toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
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
  const [latestCollectionIds, setLatestCollectionIds] = useState([]);
  const [savingLatest, setSavingLatest] = useState(false);
  const [latestSearch, setLatestSearch] = useState('');
  const [orderMeta, setOrderMeta] = useState(loadOrderMeta);
  const [loadingData, setLoadingData] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [toast, setToast] = useState('');

  const [activeTab, setActiveTab] = useState('cards'); // 'cards' | 'rsvp' | 'templates'
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');

  const [selectedRsvpSlug, setSelectedRsvpSlug] = useState('');
  const [rsvpFilter, setRsvpFilter] = useState('all'); // 'all' | 'Hadir' | 'Tidak Dapat Hadir'
  const [rsvpSearch, setRsvpSearch] = useState('');
  const [copiedSlug, setCopiedSlug] = useState('');

  // Create / Edit Card Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSlug, setEditingSlug] = useState(null);
  const [cardForm, setCardForm] = useState(createEmptyForm);
  const [slugTouched, setSlugTouched] = useState(false);
  const [savingCard, setSavingCard] = useState(false);
  const [uploadingAudio, setUploadingAudio] = useState(false);
  const [audioUploadError, setAudioUploadError] = useState('');

  // Quick New Order Modal
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [savingOrder, setSavingOrder] = useState(false);
  const [newOrderForm, setNewOrderForm] = useState({
    clientName: '',
    whatsapp: '',
    groomShort: '',
    brideShort: '',
    templateId: 'WD001',
    price: '69.00',
    status: 'Pending',
    dateText: 'Sabtu, 21 Ogos 2027',
    venueName: 'Dewan Seri Astana, Putrajaya',
  });

  // Template Manager Modal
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
    accent: '#721c24',
    layout: 'arch',
    status: 'active',
  });

  // Clean Delete Confirmation Modal
  const [deleteDialog, setDeleteDialog] = useState(null); // { type: 'card'|'wish'|'template', title, message, payload }
  const [deleting, setDeleting] = useState(false);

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
        throw new Error('Admin session expired. Please sign in again.');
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
      const [res, tplRes, latestRes] = await Promise.all([
        authFetch('/api/admin/weddings'),
        authFetch('/api/admin/templates').catch(() => null),
        fetch('/api/settings/latest-collections').catch(() => null),
      ]);
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed to load dashboard data.');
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
      if (latestRes && latestRes.ok) {
        const latestData = await latestRes.json();
        if (Array.isArray(latestData?.templateIds)) {
          setLatestCollectionIds(latestData.templateIds);
        }
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to load admin data.');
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
        throw new Error(data?.error || 'Invalid admin password.');
      }
      localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
      setToken(data.token);
      setUsingDefaultPassword(Boolean(data.usingDefaultPassword));
      setAuthenticated(true);
      setPasswordInput('');
    } catch (err) {
      setLoginError(err?.message || 'Unable to connect to the server.');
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
    const map = new Map(
      THEME_PRESETS.map((p) => [
        p.templateId,
        {
          ...p,
          coverImagePath: p.coverImagePath || '',
          category: p.category || 'Boutique',
        },
      ])
    );
    for (const t of dbTemplates) {
      map.set(t.id, {
        templateId: t.id,
        name: `${t.id} · ${t.name}`,
        displayName: t.name,
        style: `${t.id} • ${t.description || t.name}`,
        accent: t.designConfig?.palette?.accent || '#721c24',
        coverImagePath: t.coverImagePath || '',
        category: t.category || 'Moden',
      });
    }
    return Array.from(map.values()).sort((a, b) =>
      String(a.templateId).localeCompare(String(b.templateId), undefined, { numeric: true })
    );
  }, [dbTemplates]);

  const presetById = useMemo(
    () => new Map(allPresets.map((p) => [p.templateId, p])),
    [allPresets]
  );

  const saveLatestCollectionIds = async (nextIds, successMessage) => {
    setSavingLatest(true);
    setErrorMsg('');
    try {
      const res = await authFetch('/api/admin/settings/latest-collections', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ templateIds: nextIds }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed to update Latest Collections.');
      setLatestCollectionIds(data.templateIds || nextIds);
      showToast(successMessage || 'Latest Collections updated on homepage.');
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to save Latest Collections.');
    } finally {
      setSavingLatest(false);
    }
  };

  const handleAddToLatest = (templateId) => {
    if (latestCollectionIds.includes(templateId)) return;
    saveLatestCollectionIds(
      [...latestCollectionIds, templateId],
      `${templateId} added to Latest Collections.`
    );
  };

  const handleRemoveFromLatest = (templateId) => {
    saveLatestCollectionIds(
      latestCollectionIds.filter((id) => id !== templateId),
      `${templateId} removed from Latest Collections.`
    );
  };

  const handleMoveLatest = (templateId, direction) => {
    const idx = latestCollectionIds.indexOf(templateId);
    if (idx === -1) return;
    const swapIdx = idx + direction;
    if (swapIdx < 0 || swapIdx >= latestCollectionIds.length) return;
    const next = [...latestCollectionIds];
    [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
    saveLatestCollectionIds(next, `Reordered Latest Collections.`);
  };

  const filteredLatestCatalog = useMemo(() => {
    const q = latestSearch.trim().toLowerCase();
    if (!q) return allPresets;
    return allPresets.filter((item) =>
      [item.templateId, item.name, item.category, item.style]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [allPresets, latestSearch]);

  // Enrich weddings with order display fields (Order ID, Client, Price, Status)
  const orderRows = useMemo(() => {
    return weddings.map((w, idx) => {
      const meta = orderMeta[w.slug] || {};
      const firstContact = (w.contacts || [])[0] || {};
      const orderId = meta.orderId || `ORD-${String(weddings.length - idx).padStart(3, '0')}`;
      const clientName =
        meta.clientName ||
        (w.hosts ? w.hosts.split('&')[0].trim() : firstContact.name || `${w.groomShort} & ${w.brideShort}`);
      const whatsapp = meta.whatsapp || firstContact.phone || '+601164142959';
      const price = Number.isFinite(Number(meta.price)) ? Number(meta.price) : 69;
      const status = meta.status || 'Completed';
      const packageLabel = `${w.templateId || 'WD001'} • ${w.themeName || 'Classic'}`;
      return {
        wedding: w,
        orderId,
        clientName,
        whatsapp,
        coupleName: `${w.groomShort} & ${w.brideShort}`,
        packageLabel,
        price,
        status,
      };
    });
  }, [weddings, orderMeta]);

  const filteredOrders = useMemo(() => {
    return orderRows.filter((row) => {
      if (orderStatusFilter !== 'All' && row.status !== orderStatusFilter) return false;
      if (orderSearch.trim()) {
        const q = orderSearch.trim().toLowerCase();
        const hay = `${row.orderId} ${row.clientName} ${row.whatsapp} ${row.coupleName} ${row.packageLabel} ${row.wedding.slug}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [orderRows, orderStatusFilter, orderSearch]);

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
    const totalOrders = orderRows.length;
    const completedOrders = orderRows.filter((r) => r.status === 'Completed').length;
    const pendingOrProgress = totalOrders - completedOrders;
    const totalProfit = orderRows.reduce((sum, r) => sum + r.price, 0);
    return {
      totalOrders,
      completedOrders,
      pendingOrProgress,
      totalProfit,
      totalRsvps,
      totalGuests,
      totalDeclined,
    };
  }, [weddings, orderRows]);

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

  const updateSingleOrderMeta = (slug, patch) => {
    setOrderMeta((prev) => {
      const next = { ...prev, [slug]: { ...(prev[slug] || {}), ...patch } };
      saveOrderMeta(next);
      return next;
    });
  };

  const handleQuickToggleStatus = (row) => {
    const nextStatus =
      row.status === 'Pending'
        ? 'In Progress'
        : row.status === 'In Progress'
        ? 'Completed'
        : 'Pending';
    updateSingleOrderMeta(row.wedding.slug, { status: nextStatus });
    showToast(`${row.orderId} marked as ${nextStatus}.`);
  };

  const openNewOrderModal = () => {
    setNewOrderForm({
      clientName: '',
      whatsapp: '',
      groomShort: '',
      brideShort: '',
      templateId: allPresets[0]?.templateId || 'WD001',
      price: '69.00',
      status: 'Pending',
      dateText: 'Sabtu, 21 Ogos 2027',
      venueName: 'Dewan Seri Astana, Putrajaya',
    });
    setOrderModalOpen(true);
  };

  const handleCreateNewOrder = async (e) => {
    e.preventDefault();
    if (savingOrder) return;
    setSavingOrder(true);
    setErrorMsg('');
    try {
      const preset =
        allPresets.find((p) => p.templateId === newOrderForm.templateId) || allPresets[0];
      const slug = slugify(`${newOrderForm.groomShort}-${newOrderForm.brideShort}`);
      const payload = {
        ...createEmptyForm(),
        slug,
        templateId: preset.templateId,
        themeName: preset.name.replace(/^WD\d+\s*·\s*/, ''),
        themeStyle: preset.style,
        themeAccent: preset.accent,
        groomShort: newOrderForm.groomShort.trim(),
        brideShort: newOrderForm.brideShort.trim(),
        groomFull: newOrderForm.groomShort.trim(),
        brideFull: newOrderForm.brideShort.trim(),
        hosts: newOrderForm.clientName.trim(),
        dateText: newOrderForm.dateText.trim() || 'Sabtu, 21 Ogos 2027',
        venueName: newOrderForm.venueName.trim() || 'Dewan Majlis',
        contacts: newOrderForm.whatsapp.trim()
          ? [{ name: newOrderForm.clientName.trim() || 'Client', phone: newOrderForm.whatsapp.trim() }]
          : [],
      };
      const res = await authFetch('/api/admin/weddings', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed to create order.');

      const createdSlug = data.wedding.slug;
      updateSingleOrderMeta(createdSlug, {
        orderId: `ORD-${String(weddings.length + 1).padStart(3, '0')}`,
        clientName: newOrderForm.clientName.trim(),
        whatsapp: newOrderForm.whatsapp.trim(),
        price: Number(newOrderForm.price) || 69,
        status: newOrderForm.status,
      });

      setOrderModalOpen(false);
      await loadWeddings();
      showToast(`Order created for ${payload.groomShort} & ${payload.brideShort}!`);
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to create order.');
    } finally {
      setSavingOrder(false);
    }
  };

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
      badge: wedding.badge || 'Client Card',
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
      setAudioUploadError('Please select a valid .mp3 audio file.');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setAudioUploadError('MP3 file is too large (maximum 15 MB).');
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
        throw new Error('Admin session expired. Please sign in again.');
      }
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Failed to upload MP3 file.');
      }
      setCardForm((prev) => ({
        ...prev,
        musicUrl: data.musicUrl,
        musicTitle:
          !prev.musicTitle || prev.musicTitle === 'Satu Shaf Dibelakangku'
            ? data.musicTitle || prev.musicTitle
            : prev.musicTitle,
      }));
      showToast('MP3 uploaded! Click Save Changes to apply it to this card.');
    } catch (err) {
      setAudioUploadError(err?.message || 'Failed to upload MP3 song.');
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
      if (!res.ok) throw new Error(data?.error || 'Failed to save wedding card.');

      setModalOpen(false);
      await loadWeddings();
      showToast(
        editingSlug
          ? `Card /w/${editingSlug} updated successfully.`
          : `New card /w/${data.wedding.slug} created!`
      );
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to save card.');
    } finally {
      setSavingCard(false);
    }
  };

  const openCreateTplModal = () => {
    setEditingTplId(null);
    setTplForm({
      id: `WD0${51 + dbTemplates.length}`,
      name: '',
      slug: '',
      category: 'Moden',
      description: '',
      coverImagePath: '/covers/wd021.svg',
      accent: '#721c24',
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
      accent: tpl.designConfig?.palette?.accent || '#721c24',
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
        border: 'rgba(114,28,36,0.28)',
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
          groomShort: 'Couple',
          brideShort: 'Name',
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
      if (!res.ok) throw new Error(data?.error || 'Failed to save template.');
      setTplModalOpen(false);
      showToast(editingTplId ? 'Template updated successfully.' : 'New template added.');
      await loadWeddings();
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to save template.');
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
      if (!res.ok) throw new Error('Failed to update template status.');
      showToast(`Template ${tpl.id} is now ${nextStatus === 'active' ? 'Active' : 'Inactive'}.`);
      await loadWeddings();
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to update template status.');
    }
  };

  const confirmDeleteAction = async () => {
    if (!deleteDialog || deleting) return;
    setDeleting(true);
    setErrorMsg('');
    try {
      if (deleteDialog.type === 'card') {
        const { slug } = deleteDialog.payload;
        const res = await authFetch(`/api/admin/weddings/${encodeURIComponent(slug)}`, {
          method: 'DELETE',
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || 'Failed to delete card.');
        await loadWeddings();
        showToast(`Card /w/${slug} has been deleted.`);
      } else if (deleteDialog.type === 'wish') {
        const { slug, wishId } = deleteDialog.payload;
        const res = await authFetch(
          `/api/admin/weddings/${encodeURIComponent(slug)}/wishes/${encodeURIComponent(wishId)}`,
          { method: 'DELETE' }
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || 'Failed to delete RSVP record.');
        setWeddings((prev) =>
          prev.map((w) => (w.slug === slug ? { ...w, wishes: data.wishes || [] } : w))
        );
        showToast('RSVP record deleted.');
      } else if (deleteDialog.type === 'template') {
        const { id } = deleteDialog.payload;
        const res = await authFetch(`/api/admin/templates/${encodeURIComponent(id)}`, {
          method: 'DELETE',
        });
        if (!res.ok) throw new Error('Failed to delete template.');
        await loadWeddings();
        showToast(`Template ${id} has been deleted.`);
      }
      setDeleteDialog(null);
    } catch (err) {
      setErrorMsg(err?.message || 'Delete operation failed.');
    } finally {
      setDeleting(false);
    }
  };

  const handleCopyLink = async (slug) => {
    const fullUrl = `${window.location.origin}/w/${slug}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedSlug(slug);
      showToast(`Copied link: ${fullUrl}`);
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
      <main className="adm-shell" style={{ display: 'grid', placeItems: 'center', padding: '24px' }}>
        <div className="adm-kpi-card" style={{ padding: '24px 36px', textAlign: 'center' }}>
          <span style={{ color: '#71717a', fontSize: '0.9rem' }}>Verifying admin session...</span>
        </div>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="adm-shell" style={{ display: 'grid', placeItems: 'center', padding: '24px' }}>
        <div
          className="adm-surface-card"
          style={{ width: '100%', maxWidth: '420px', padding: '32px 28px' }}
        >
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div
              className="adm-kpi-icon adm-kpi-icon-burgundy"
              style={{ width: '50px', height: '50px', margin: '0 auto 14px', borderRadius: '14px' }}
            >
              <Lock size={22} />
            </div>
            <h1 className="adm-page-title" style={{ fontSize: '1.45rem' }}>
              Admin Overview
            </h1>
            <p className="adm-page-subtitle">
              Jemputan by MuxxDev &middot; jomkahwin.muxxdev.com
            </p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="admin-password">Admin Password</label>
              <input
                id="admin-password"
                className="input"
                type="password"
                placeholder="Enter admin password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                autoFocus
                required
              />
            </div>

            {loginError && (
              <p style={{ color: '#b91c1c', fontSize: '0.84rem', marginBottom: '14px' }}>
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="adm-btn adm-btn-primary"
              style={{ width: '100%' }}
              disabled={loggingIn}
            >
              {loggingIn ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '18px' }}>
            <Link to="/" style={{ fontSize: '0.84rem', color: '#71717a' }}>
              &larr; Back to Storefront
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="adm-shell">
      {/* Executive Top Navigation Bar */}
      <header className="adm-topbar">
        <div className="adm-container adm-topbar-inner">
          <div className="adm-brand">
            <img src="/images/logo.png" alt="JomKahwin logo" className="adm-brand-logo" />
            <div>
              <div className="adm-brand-name">Jemputan by MuxxDev</div>
              <div className="adm-brand-sub">jomkahwin.muxxdev.com</div>
            </div>
          </div>

          <div className="adm-topbar-actions">
            <Link to="/" className="adm-btn adm-btn-ghost">
              <ArrowLeft size={15} /> Storefront
            </Link>
            <button type="button" className="adm-btn adm-btn-ghost" onClick={handleLogout}>
              <LogOut size={15} /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="adm-main">
        <div className="adm-container">
          {/* Refined Page Header & Top Action Bar */}
          <div className="adm-page-header">
            <div>
              <h1 className="adm-page-title">Admin Overview</h1>
              <p className="adm-page-subtitle">
                Manage wedding card orders, client details, and revenue.
              </p>
            </div>

            <div className="adm-header-actions">
              <button
                type="button"
                className="adm-btn adm-btn-secondary"
                onClick={openNewOrderModal}
              >
                <MessageSquarePlus size={16} /> + New Order
              </button>
              <button
                type="button"
                className="adm-btn adm-btn-primary"
                onClick={openCreateModal}
              >
                <Plus size={16} /> + Create New Card
              </button>
            </div>
          </div>

          {usingDefaultPassword && (
            <div className="adm-banner-warn">
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '1px' }} />
              <div>
                <strong>Security Notice:</strong> You are currently using the default password (
                <code>muxxdev2026</code>). Set an encrypted <code>ADMIN_PASSWORD</code> secret in
                Cloudflare Workers Settings &rarr; Variables and Secrets.
              </div>
            </div>
          )}

          {toast && <div className="adm-toast">{toast}</div>}
          {errorMsg && <div className="adm-error">{errorMsg}</div>}

          {/* Executive KPI Summary Cards (3-Column Grid) */}
          <section className="adm-kpi-grid" aria-label="Key metrics">
            <div className="adm-kpi-card">
              <div className="adm-kpi-head">
                <span className="adm-kpi-label">Total Orders</span>
                <span className="adm-kpi-icon adm-kpi-icon-burgundy">
                  <ShoppingBag size={18} />
                </span>
              </div>
              <div className="adm-kpi-value">{stats.totalOrders}</div>
              <div className="adm-kpi-sub">
                {stats.totalGuests} confirmed RSVP guests across {stats.totalRsvps} responses
              </div>
            </div>

            <div className="adm-kpi-card">
              <div className="adm-kpi-head">
                <span className="adm-kpi-label">Orders Placed</span>
                <span className="adm-kpi-icon adm-kpi-icon-emerald">
                  <CheckCircle2 size={18} />
                </span>
              </div>
              <div className="adm-kpi-value">{stats.completedOrders}</div>
              <div className="adm-kpi-sub">
                {stats.completedOrders} completed &middot; {stats.pendingOrProgress} pending / in
                progress
              </div>
            </div>

            <div className="adm-kpi-card">
              <div className="adm-kpi-head">
                <span className="adm-kpi-label">Total Profit</span>
                <span className="adm-kpi-icon adm-kpi-icon-gold">
                  <Wallet size={18} />
                </span>
              </div>
              <div className="adm-kpi-value">{formatRm(stats.totalProfit)}</div>
              <div className="adm-kpi-sub">
                {stats.totalOrders > 0
                  ? `Avg ${formatRm(stats.totalProfit / stats.totalOrders)} per wedding card`
                  : 'No orders recorded yet'}
              </div>
            </div>
          </section>

          {/* Navigation Tabs & Refresh */}
          <div className="adm-nav-bar">
            <div className="adm-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'cards'}
                className={`adm-tab ${activeTab === 'cards' ? 'active' : ''}`}
                onClick={() => setActiveTab('cards')}
              >
                Orders &amp; Cards ({weddings.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'rsvp'}
                className={`adm-tab ${activeTab === 'rsvp' ? 'active' : ''}`}
                onClick={() => setActiveTab('rsvp')}
              >
                RSVPs &amp; CSV ({stats.totalRsvps})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'templates'}
                className={`adm-tab ${activeTab === 'templates' ? 'active' : ''}`}
                onClick={() => setActiveTab('templates')}
              >
                Templates ({dbTemplates.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'latest'}
                className={`adm-tab ${activeTab === 'latest' ? 'active' : ''}`}
                onClick={() => setActiveTab('latest')}
              >
                Latest Collections ({latestCollectionIds.length})
              </button>
            </div>

            <button
              type="button"
              className="adm-btn adm-btn-secondary adm-btn-sm"
              onClick={loadWeddings}
              disabled={loadingData}
            >
              <RefreshCw size={14} /> {loadingData ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>

          {/* TAB 1: Polished Orders Management Table */}
          {activeTab === 'cards' && (
            <section className="adm-surface-card">
              <div className="adm-table-toolbar">
                <div className="adm-search-input">
                  <Search size={15} color="#71717a" />
                  <input
                    type="text"
                    placeholder="Search Order ID, client, couple, or package..."
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                  />
                </div>

                <div className="adm-filter-pills" role="tablist" aria-label="Filter by status">
                  {ORDER_STATUSES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`adm-filter-pill ${orderStatusFilter === st ? 'active' : ''}`}
                      onClick={() => setOrderStatusFilter(st)}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Client Name</th>
                      <th>Couple Name</th>
                      <th>Selected Package</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th style={{ textAlign: 'right' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td
                          colSpan="7"
                          style={{ textAlign: 'center', padding: '44px 20px', color: '#71717a' }}
                        >
                          {weddings.length === 0
                            ? 'No wedding card orders yet. Click "+ New Order" or "+ Create New Card" to begin.'
                            : 'No orders match your current search or filter.'}
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((row) => {
                        const w = row.wedding;
                        const statusClass =
                          row.status === 'Pending'
                            ? 'adm-status-pending'
                            : row.status === 'In Progress'
                            ? 'adm-status-progress'
                            : 'adm-status-completed';
                        return (
                          <tr key={w.slug}>
                            <td>
                              <span className="adm-order-id">{row.orderId}</span>
                            </td>
                            <td>
                              <div className="adm-client-name">{row.clientName}</div>
                              <div className="adm-client-phone">{row.whatsapp}</div>
                            </td>
                            <td>
                              <div className="adm-couple-name">{row.coupleName}</div>
                              <span className="adm-couple-slug">/w/{w.slug}</span>
                            </td>
                            <td>
                              <span className="adm-pkg-pill">
                                <span
                                  className="adm-pkg-dot"
                                  style={{ background: w.themeAccent || '#721c24' }}
                                />
                                {row.packageLabel}
                              </span>
                            </td>
                            <td className="adm-price-cell">{formatRm(row.price)}</td>
                            <td>
                              <span className={`adm-status ${statusClass}`}>{row.status}</span>
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              <div className="adm-actions-group">
                                <button
                                  type="button"
                                  className="adm-icon-action adm-icon-action-complete"
                                  onClick={() => handleQuickToggleStatus(row)}
                                  title="Cycle order status (Pending → In Progress → Completed)"
                                  aria-label={`Update status for ${row.orderId}`}
                                >
                                  <CheckCircle2 size={15} />
                                </button>
                                <button
                                  type="button"
                                  className="adm-icon-action adm-icon-action-edit"
                                  onClick={() => openEditModal(w)}
                                  title="Edit / Build Card"
                                  aria-label={`Edit ${row.coupleName}`}
                                >
                                  <Edit3 size={15} />
                                </button>
                                <button
                                  type="button"
                                  className="adm-icon-action"
                                  onClick={() => handleCopyLink(w.slug)}
                                  title="Copy Invitation Link"
                                  aria-label={`Copy link for ${row.coupleName}`}
                                >
                                  {copiedSlug === w.slug ? <Check size={15} color="#059669" /> : <Copy size={15} />}
                                </button>
                                <a
                                  href={`/w/${w.slug}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="adm-icon-action"
                                  title="Open Live Card"
                                  aria-label={`Open live card for ${row.coupleName}`}
                                >
                                  <ExternalLink size={15} />
                                </a>
                                <button
                                  type="button"
                                  className="adm-icon-action adm-icon-action-delete"
                                  onClick={() =>
                                    setDeleteDialog({
                                      type: 'card',
                                      title: 'Delete Wedding Card',
                                      message: `Are you sure you want to delete "${row.coupleName}" (/w/${w.slug}) and all its RSVP records? This action cannot be undone.`,
                                      payload: { slug: w.slug },
                                    })
                                  }
                                  title="Delete Order & Card"
                                  aria-label={`Delete ${row.coupleName}`}
                                >
                                  <Trash2 size={15} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* TAB 2: RSVPs & CSV Export */}
          {activeTab === 'rsvp' && (
            <section className="adm-surface-card">
              {!selectedWedding ? (
                <div style={{ padding: '40px 20px', textAlign: 'center', color: '#71717a' }}>
                  No wedding card selected.
                </div>
              ) : (
                <>
                  <div className="adm-table-toolbar">
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                      <select
                        className="select"
                        style={{ width: 'auto', minWidth: '220px', height: '38px', padding: '0 12px' }}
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
                        style={{ width: 'auto', height: '38px', padding: '0 12px' }}
                        value={rsvpFilter}
                        onChange={(e) => setRsvpFilter(e.target.value)}
                      >
                        <option value="all">All Statuses</option>
                        <option value="Hadir">Attending Only</option>
                        <option value="Tidak Dapat Hadir">Not Attending</option>
                      </select>

                      <div className="adm-search-input" style={{ minWidth: '210px' }}>
                        <Search size={15} color="#71717a" />
                        <input
                          type="text"
                          placeholder="Search guest or wish..."
                          value={rsvpSearch}
                          onChange={(e) => setRsvpSearch(e.target.value)}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      className="adm-btn adm-btn-primary adm-btn-sm"
                      onClick={() => handleExportCsv(selectedWedding.slug)}
                    >
                      <Download size={14} /> Export Excel CSV
                    </button>
                  </div>

                  <div className="adm-table-wrap">
                    <table className="adm-table">
                      <thead>
                        <tr>
                          <th>Guest Name</th>
                          <th>Status</th>
                          <th>Guests</th>
                          <th>Message / Wish</th>
                          <th>Submitted</th>
                          <th style={{ textAlign: 'right' }}>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredWishes.length === 0 ? (
                          <tr>
                            <td
                              colSpan="6"
                              style={{ textAlign: 'center', padding: '36px 20px', color: '#71717a' }}
                            >
                              No RSVP records found.
                            </td>
                          </tr>
                        ) : (
                          filteredWishes.map((item) => (
                            <tr key={item.id}>
                              <td>
                                <div className="adm-client-name">{item.name}</div>
                                {item.phone && <div className="adm-client-phone">{item.phone}</div>}
                              </td>
                              <td>
                                <span
                                  className={`adm-status ${
                                    item.attendance === 'Hadir'
                                      ? 'adm-status-completed'
                                      : 'adm-status-pending'
                                  }`}
                                >
                                  {item.attendance === 'Hadir' ? 'Attending' : 'Not Attending'}
                                </span>
                              </td>
                              <td className="adm-price-cell">
                                {item.attendance === 'Hadir' ? `${item.guests || 1} pax` : '—'}
                              </td>
                              <td style={{ maxWidth: '320px', color: '#52525b' }}>
                                {item.message || '—'}
                              </td>
                              <td style={{ fontSize: '0.78rem', color: '#71717a', whiteSpace: 'nowrap' }}>
                                {formatDateTime(item.createdAt)}
                              </td>
                              <td style={{ textAlign: 'right' }}>
                                <button
                                  type="button"
                                  className="adm-icon-action adm-icon-action-delete"
                                  onClick={() =>
                                    setDeleteDialog({
                                      type: 'wish',
                                      title: 'Delete RSVP Record',
                                      message: `Remove RSVP entry from "${item.name}"?`,
                                      payload: { slug: selectedWedding.slug, wishId: item.id },
                                    })
                                  }
                                  title="Delete RSVP"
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

          {/* TAB 3: Database Templates Manager (D1) */}
          {activeTab === 'templates' && (
            <section className="adm-surface-card" style={{ padding: '20px' }}>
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
                  <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#18181b' }}>
                    Dynamic Template Catalog (Cloudflare D1)
                  </h2>
                  <p style={{ color: '#71717a', fontSize: '0.84rem', marginTop: '2px' }}>
                    Add, edit, delete, or activate/deactivate templates without modifying source code.
                  </p>
                </div>
                <button
                  type="button"
                  className="adm-btn adm-btn-primary adm-btn-sm"
                  onClick={openCreateTplModal}
                >
                  <Plus size={14} /> Add Template
                </button>
              </div>

              {dbTemplates.length === 0 ? (
                <p style={{ color: '#71717a', textAlign: 'center', padding: '28px 0' }}>
                  No records in <code>wedding_templates</code> yet.
                </p>
              ) : (
                <div className="grid-3" style={{ gap: '14px' }}>
                  {dbTemplates.map((tpl) => (
                    <div
                      key={tpl.id}
                      style={{
                        border: '1px solid #e4e4e7',
                        borderRadius: '12px',
                        padding: '14px',
                        background: '#ffffff',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                        opacity: tpl.status === 'inactive' ? 0.6 : 1,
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
                            border: '1px solid #e4e4e7',
                            flexShrink: 0,
                          }}
                        />
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#721c24' }}>
                            {tpl.id} &middot; {tpl.category}
                          </div>
                          <div style={{ fontWeight: 600, fontSize: '0.94rem', color: '#18181b' }}>
                            {tpl.name}
                          </div>
                          <p style={{ fontSize: '0.76rem', color: '#71717a', margin: '4px 0 0' }}>
                            {tpl.description}
                          </p>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="adm-btn adm-btn-secondary adm-btn-sm"
                          onClick={() => handleToggleTemplateStatus(tpl)}
                        >
                          {tpl.status === 'active' ? 'Active' : 'Inactive'}
                        </button>
                        <button
                          type="button"
                          className="adm-btn adm-btn-secondary adm-btn-sm"
                          onClick={() => openEditTplModal(tpl)}
                        >
                          <Edit3 size={13} /> Edit
                        </button>
                        <button
                          type="button"
                          className="adm-icon-action adm-icon-action-delete"
                          onClick={() =>
                            setDeleteDialog({
                              type: 'template',
                              title: 'Delete Template',
                              message: `Delete template ${tpl.id} (${tpl.name}) from the database?`,
                              payload: { id: tpl.id },
                            })
                          }
                          title="Delete Template"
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

          {/* TAB 4: Custom Latest Collections Manager (Homepage Curated Showcase) */}
          {activeTab === 'latest' && (
            <section className="adm-surface-card" style={{ padding: '22px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '14px',
                  flexWrap: 'wrap',
                  marginBottom: '20px',
                }}
              >
                <div>
                  <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#18181b', margin: 0 }}>
                    Homepage Latest Collections Manager
                  </h2>
                  <p style={{ color: '#71717a', fontSize: '0.84rem', marginTop: '4px', marginBottom: 0 }}>
                    Choose exactly which wedding cards appear in the <strong>Latest Collections</strong> section on the homepage. New templates will no longer overwrite your selection automatically.
                  </p>
                </div>
                {latestCollectionIds.length > 0 && (
                  <button
                    type="button"
                    className="adm-btn adm-btn-secondary adm-btn-sm"
                    disabled={savingLatest}
                    onClick={() =>
                      saveLatestCollectionIds([], 'Cleared custom list (homepage will auto-show 3 newest).')
                    }
                  >
                    Reset to Auto (3 Newest)
                  </button>
                )}
              </div>

              {/* Currently Featured in Latest Collections */}
              <div
                style={{
                  background: '#faf9f6',
                  border: '1px solid #e4e4e7',
                  borderRadius: '12px',
                  padding: '16px',
                  marginBottom: '22px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px',
                    flexWrap: 'wrap',
                    gap: '8px',
                  }}
                >
                  <strong style={{ fontSize: '0.86rem', color: '#18181b' }}>
                    Currently Displayed on Homepage ({latestCollectionIds.length} selected)
                  </strong>
                  <span style={{ fontSize: '0.76rem', color: '#71717a' }}>
                    Tip: 3 cards fit cleanly in one desktop row.
                  </span>
                </div>

                {latestCollectionIds.length === 0 ? (
                  <p style={{ fontSize: '0.84rem', color: '#71717a', margin: '8px 0' }}>
                    No custom cards selected yet — homepage currently shows the 3 newest templates automatically. Click <strong>+ Add to Latest</strong> below to curate your own list.
                  </p>
                ) : (
                  <div className="grid-3" style={{ gap: '12px' }}>
                    {latestCollectionIds.map((id, index) => {
                      const tpl = presetById.get(id);
                      return (
                        <div
                          key={id}
                          style={{
                            background: '#ffffff',
                            border: '1.5px solid rgba(114, 28, 36, 0.28)',
                            borderRadius: '10px',
                            padding: '12px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '10px',
                          }}
                        >
                          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            {tpl?.coverImagePath ? (
                              <img
                                src={tpl.coverImagePath}
                                alt={tpl.name}
                                style={{
                                  width: '44px',
                                  height: '72px',
                                  objectFit: 'cover',
                                  borderRadius: '6px',
                                  border: '1px solid #e4e4e7',
                                  flexShrink: 0,
                                }}
                              />
                            ) : (
                              <span
                                style={{
                                  width: '44px',
                                  height: '72px',
                                  borderRadius: '6px',
                                  background: tpl?.accent || '#721c24',
                                  color: '#ffffff',
                                  fontSize: '0.68rem',
                                  fontWeight: 700,
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  flexShrink: 0,
                                }}
                              >
                                {id}
                              </span>
                            )}
                            <div style={{ minWidth: 0 }}>
                              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#721c24' }}>
                                #{index + 1} &middot; {id}
                              </div>
                              <div
                                style={{
                                  fontWeight: 600,
                                  fontSize: '0.88rem',
                                  color: '#18181b',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {tpl?.displayName || tpl?.name || id}
                              </div>
                              <div style={{ fontSize: '0.74rem', color: '#71717a' }}>
                                {tpl?.category || 'Collection'}
                              </div>
                            </div>
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '6px' }}>
                            <div style={{ display: 'flex', gap: '4px' }}>
                              <button
                                type="button"
                                className="adm-btn adm-btn-secondary adm-btn-sm"
                                disabled={savingLatest || index === 0}
                                onClick={() => handleMoveLatest(id, -1)}
                                title="Move Left"
                              >
                                &larr;
                              </button>
                              <button
                                type="button"
                                className="adm-btn adm-btn-secondary adm-btn-sm"
                                disabled={savingLatest || index === latestCollectionIds.length - 1}
                                onClick={() => handleMoveLatest(id, 1)}
                                title="Move Right"
                              >
                                &rarr;
                              </button>
                            </div>
                            <button
                              type="button"
                              className="adm-btn adm-btn-secondary adm-btn-sm"
                              style={{ color: '#b91c1c', borderColor: '#fecaca' }}
                              disabled={savingLatest}
                              onClick={() => handleRemoveFromLatest(id)}
                            >
                              <Trash2 size={13} /> Remove
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Search & Add from Full Catalog */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  flexWrap: 'wrap',
                  marginBottom: '14px',
                }}
              >
                <strong style={{ fontSize: '0.9rem', color: '#18181b' }}>
                  Add Cards from Full Catalog ({filteredLatestCatalog.length})
                </strong>
                <div className="adm-search-input" style={{ minWidth: '260px' }}>
                  <Search size={15} color="#71717a" />
                  <input
                    type="text"
                    placeholder="Search template ID, name, or category..."
                    value={latestSearch}
                    onChange={(e) => setLatestSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid-3" style={{ gap: '12px' }}>
                {filteredLatestCatalog.map((tpl) => {
                  const isAdded = latestCollectionIds.includes(tpl.templateId);
                  return (
                    <div
                      key={tpl.templateId}
                      style={{
                        border: isAdded
                          ? '1.5px solid #721c24'
                          : '1px solid #e4e4e7',
                        borderRadius: '10px',
                        padding: '12px',
                        background: isAdded ? '#fdf2f4' : '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                        {tpl.coverImagePath ? (
                          <img
                            src={tpl.coverImagePath}
                            alt={tpl.name}
                            style={{
                              width: '36px',
                              height: '58px',
                              objectFit: 'cover',
                              borderRadius: '5px',
                              border: '1px solid #e4e4e7',
                              flexShrink: 0,
                            }}
                          />
                        ) : (
                          <span
                            style={{
                              width: '36px',
                              height: '58px',
                              borderRadius: '5px',
                              background: tpl.accent || '#721c24',
                              color: '#ffffff',
                              fontSize: '0.62rem',
                              fontWeight: 700,
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            {tpl.templateId}
                          </span>
                        )}
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#721c24' }}>
                            {tpl.templateId}
                          </div>
                          <div
                            style={{
                              fontSize: '0.83rem',
                              fontWeight: 600,
                              color: '#18181b',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {tpl.displayName || tpl.name}
                          </div>
                          <div style={{ fontSize: '0.72rem', color: '#71717a' }}>
                            {tpl.category || 'Boutique'}
                          </div>
                        </div>
                      </div>

                      {isAdded ? (
                        <button
                          type="button"
                          className="adm-btn adm-btn-secondary adm-btn-sm"
                          style={{ color: '#b91c1c', borderColor: '#fecaca', flexShrink: 0 }}
                          disabled={savingLatest}
                          onClick={() => handleRemoveFromLatest(tpl.templateId)}
                        >
                          Remove
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="adm-btn adm-btn-primary adm-btn-sm"
                          style={{ flexShrink: 0 }}
                          disabled={savingLatest}
                          onClick={() => handleAddToLatest(tpl.templateId)}
                        >
                          <Plus size={13} /> Add
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </main>

      <SiteFooter />

      {/* MODAL 1: New Order Modal */}
      {orderModalOpen && (
        <div
          className="adm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setOrderModalOpen(false)}
        >
          <div
            className="adm-modal-card adm-modal-sm"
            style={{ maxWidth: '540px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="adm-modal-header">
              <h2 className="adm-modal-title">New Wedding Card Order</h2>
              <button
                type="button"
                className="adm-icon-action"
                onClick={() => setOrderModalOpen(false)}
              >
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleCreateNewOrder}>
              <div className="adm-modal-body">
                <div className="grid-2" style={{ gap: '12px' }}>
                  <div className="form-group">
                    <label>Client Name *</label>
                    <input
                      className="input"
                      value={newOrderForm.clientName}
                      onChange={(e) => setNewOrderForm({ ...newOrderForm, clientName: e.target.value })}
                      placeholder="e.g., Encik Ahmad"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>WhatsApp Number *</label>
                    <input
                      className="input"
                      value={newOrderForm.whatsapp}
                      onChange={(e) => setNewOrderForm({ ...newOrderForm, whatsapp: e.target.value })}
                      placeholder="e.g., +601164142959"
                      required
                    />
                  </div>
                </div>

                <div className="grid-2" style={{ gap: '12px' }}>
                  <div className="form-group">
                    <label>Groom Short Name *</label>
                    <input
                      className="input"
                      value={newOrderForm.groomShort}
                      onChange={(e) => setNewOrderForm({ ...newOrderForm, groomShort: e.target.value })}
                      placeholder="e.g., Ahmad"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Bride Short Name *</label>
                    <input
                      className="input"
                      value={newOrderForm.brideShort}
                      onChange={(e) => setNewOrderForm({ ...newOrderForm, brideShort: e.target.value })}
                      placeholder="e.g., Nisa"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Selected Package / Template</label>
                  <select
                    className="select"
                    value={newOrderForm.templateId}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, templateId: e.target.value })}
                  >
                    {allPresets.map((p) => (
                      <option key={p.templateId} value={p.templateId}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid-2" style={{ gap: '12px' }}>
                  <div className="form-group">
                    <label>Price (RM)</label>
                    <input
                      className="input"
                      type="number"
                      step="0.01"
                      min="0"
                      value={newOrderForm.price}
                      onChange={(e) => setNewOrderForm({ ...newOrderForm, price: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Order Status</label>
                    <select
                      className="select"
                      value={newOrderForm.status}
                      onChange={(e) => setNewOrderForm({ ...newOrderForm, status: e.target.value })}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>

                <div className="grid-2" style={{ gap: '12px' }}>
                  <div className="form-group">
                    <label>Event Date</label>
                    <input
                      className="input"
                      value={newOrderForm.dateText}
                      onChange={(e) => setNewOrderForm({ ...newOrderForm, dateText: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Venue</label>
                    <input
                      className="input"
                      value={newOrderForm.venueName}
                      onChange={(e) => setNewOrderForm({ ...newOrderForm, venueName: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="adm-modal-footer">
                <button
                  type="button"
                  className="adm-btn adm-btn-secondary"
                  onClick={() => setOrderModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="adm-btn adm-btn-primary" disabled={savingOrder}>
                  {savingOrder ? 'Creating...' : 'Create Order'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Create / Edit Wedding Card Modal */}
      {modalOpen && (
        <div
          className="adm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalOpen(false)}
        >
          <div className="adm-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-header">
              <h2 className="adm-modal-title">
                {editingSlug ? `Edit Card /w/${editingSlug}` : 'Create New Wedding Card'}
              </h2>
              <button
                type="button"
                className="adm-icon-action"
                onClick={() => setModalOpen(false)}
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveCard} style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <div className="adm-modal-body">
                <div className="grid-2" style={{ gap: '12px' }}>
                  <div className="form-group">
                    <label>Groom Short Name *</label>
                    <input
                      className="input"
                      value={cardForm.groomShort}
                      onChange={(e) => handleCoupleChange('groomShort', e.target.value)}
                      placeholder="e.g., Hakim"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Bride Short Name *</label>
                    <input
                      className="input"
                      value={cardForm.brideShort}
                      onChange={(e) => handleCoupleChange('brideShort', e.target.value)}
                      placeholder="e.g., Sara"
                      required
                    />
                  </div>
                </div>

                <div className="grid-2" style={{ gap: '12px' }}>
                  <div className="form-group">
                    <label>URL Slug (/w/...) *</label>
                    <input
                      className="input"
                      value={cardForm.slug}
                      disabled={Boolean(editingSlug)}
                      onChange={(e) => {
                        setSlugTouched(true);
                        setCardForm({ ...cardForm, slug: slugify(e.target.value) });
                      }}
                      placeholder="e.g., hakim-sara"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Event Title</label>
                    <input
                      className="input"
                      value={cardForm.eventTitle}
                      onChange={(e) => setCardForm({ ...cardForm, eventTitle: e.target.value })}
                      placeholder="Walimatulurus / Reception"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Select Template &amp; Theme ({allPresets.length} Designs)</label>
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
                            themeName: preset.name.replace(/^WD\d+\s*·\s*/, ''),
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
                    <label>Groom Full Name</label>
                    <input
                      className="input"
                      value={cardForm.groomFull}
                      onChange={(e) => setCardForm({ ...cardForm, groomFull: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Bride Full Name</label>
                    <input
                      className="input"
                      value={cardForm.brideFull}
                      onChange={(e) => setCardForm({ ...cardForm, brideFull: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Hosts / Parents Name</label>
                  <input
                    className="input"
                    value={cardForm.hosts}
                    onChange={(e) => setCardForm({ ...cardForm, hosts: e.target.value })}
                    placeholder="e.g., En. Ahmad & Pn. Salmah"
                  />
                </div>

                <div className="form-group">
                  <label>Invitation Greeting</label>
                  <textarea
                    className="textarea"
                    rows="2"
                    value={cardForm.greeting}
                    onChange={(e) => setCardForm({ ...cardForm, greeting: e.target.value })}
                  />
                </div>

                <div className="grid-2" style={{ gap: '12px' }}>
                  <div className="form-group">
                    <label>Display Date</label>
                    <input
                      className="input"
                      value={cardForm.dateText}
                      onChange={(e) => setCardForm({ ...cardForm, dateText: e.target.value })}
                      placeholder="Sabtu, 21 Ogos 2027"
                    />
                  </div>
                  <div className="form-group">
                    <label>Hijri Date (Optional)</label>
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
                    <label>Event Time</label>
                    <input
                      className="input"
                      value={cardForm.timeText}
                      onChange={(e) => setCardForm({ ...cardForm, timeText: e.target.value })}
                      placeholder="11:30 Pagi – 4:00 Petang"
                    />
                  </div>
                  <div className="form-group">
                    <label>Countdown ISO Timestamp</label>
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
                    <label>Venue Name *</label>
                    <input
                      className="input"
                      value={cardForm.venueName}
                      onChange={(e) => setCardForm({ ...cardForm, venueName: e.target.value })}
                      placeholder="Dewan Seri Astana, Putrajaya"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Full Address</label>
                    <input
                      className="input"
                      value={cardForm.venueAddress}
                      onChange={(e) => setCardForm({ ...cardForm, venueAddress: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid-2" style={{ gap: '12px' }}>
                  <div className="form-group">
                    <label>Google Maps Link (Blank = Auto)</label>
                    <input
                      className="input"
                      value={cardForm.googleMapsUrl}
                      onChange={(e) => setCardForm({ ...cardForm, googleMapsUrl: e.target.value })}
                      placeholder="https://maps.google.com/..."
                    />
                  </div>
                  <div className="form-group">
                    <label>Waze Link (Blank = Auto)</label>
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
                    <Music size={15} /> Background Music (MP3)
                  </label>
                  <div
                    style={{
                      border: '1px solid #e4e4e7',
                      borderRadius: '12px',
                      padding: '14px',
                      background: '#fafafa',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                    }}
                  >
                    <div className="grid-2" style={{ gap: '10px' }}>
                      <div>
                        <label style={{ fontSize: '0.78rem' }}>Song Title</label>
                        <input
                          className="input"
                          value={cardForm.musicTitle}
                          onChange={(e) => setCardForm({ ...cardForm, musicTitle: e.target.value })}
                          placeholder="Satu Shaf Dibelakangku"
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.78rem' }}>Upload MP3 (max 15 MB)</label>
                        <label
                          className="adm-btn adm-btn-secondary"
                          style={{ width: '100%', cursor: uploadingAudio ? 'wait' : 'pointer' }}
                        >
                          <Upload size={15} />
                          <span>{uploadingAudio ? 'Uploading MP3...' : 'Choose & Upload MP3'}</span>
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
                      <p style={{ color: '#b91c1c', fontSize: '0.82rem', margin: 0 }}>
                        {audioUploadError}
                      </p>
                    )}

                    {cardForm.musicUrl ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px',
                            flexWrap: 'wrap',
                          }}
                        >
                          <span style={{ fontSize: '0.78rem', color: '#721c24', fontWeight: 600 }}>
                            Active file: {cardForm.musicUrl.split('/').pop()}
                          </span>
                          <button
                            type="button"
                            className="adm-btn adm-btn-secondary adm-btn-sm"
                            onClick={() => setCardForm({ ...cardForm, musicUrl: '' })}
                          >
                            <Trash2 size={13} /> Remove MP3
                          </button>
                        </div>
                        <audio controls src={cardForm.musicUrl} style={{ width: '100%', height: '36px' }} />
                      </div>
                    ) : (
                      <p style={{ fontSize: '0.78rem', color: '#71717a', margin: 0 }}>
                        No custom MP3 uploaded — default song &ldquo;Satu Shaf Dibelakangku&rdquo;
                        will play automatically.
                      </p>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label>Salam Kaut / Bank Details (Optional)</label>
                  <div className="grid-3" style={{ gap: '10px' }}>
                    <input
                      className="input"
                      placeholder="Bank Name"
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
                      placeholder="Account Holder"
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
                      placeholder="Account Number"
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
                    <label>Event Itinerary</label>
                    <button
                      type="button"
                      className="adm-btn adm-btn-secondary adm-btn-sm"
                      onClick={() =>
                        setCardForm({
                          ...cardForm,
                          schedule: [...cardForm.schedule, { time: '', title: '' }],
                        })
                      }
                    >
                      + Add Row
                    </button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                    {cardForm.schedule.map((item, idx) => (
                      <div key={idx} className="inline-pair">
                        <input
                          className="input"
                          placeholder="Time (e.g., 12:30 PM)"
                          value={item.time}
                          onChange={(e) => {
                            const next = [...cardForm.schedule];
                            next[idx] = { ...next[idx], time: e.target.value };
                            setCardForm({ ...cardForm, schedule: next });
                          }}
                        />
                        <input
                          className="input"
                          placeholder="Activity"
                          value={item.title}
                          onChange={(e) => {
                            const next = [...cardForm.schedule];
                            next[idx] = { ...next[idx], title: e.target.value };
                            setCardForm({ ...cardForm, schedule: next });
                          }}
                        />
                        <button
                          type="button"
                          className="adm-icon-action adm-icon-action-delete"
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
                    <label>Family Contacts</label>
                    <button
                      type="button"
                      className="adm-btn adm-btn-secondary adm-btn-sm"
                      onClick={() =>
                        setCardForm({
                          ...cardForm,
                          contacts: [...cardForm.contacts, { name: '', phone: '' }],
                        })
                      }
                    >
                      + Add Contact
                    </button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                    {cardForm.contacts.map((item, idx) => (
                      <div key={idx} className="inline-pair">
                        <input
                          className="input"
                          placeholder="Name (e.g., En. Ahmad - Father)"
                          value={item.name}
                          onChange={(e) => {
                            const next = [...cardForm.contacts];
                            next[idx] = { ...next[idx], name: e.target.value };
                            setCardForm({ ...cardForm, contacts: next });
                          }}
                        />
                        <input
                          className="input"
                          placeholder="Phone (+6012...)"
                          value={item.phone}
                          onChange={(e) => {
                            const next = [...cardForm.contacts];
                            next[idx] = { ...next[idx], phone: e.target.value };
                            setCardForm({ ...cardForm, contacts: next });
                          }}
                        />
                        <button
                          type="button"
                          className="adm-icon-action adm-icon-action-delete"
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
                  <span>Feature this card on the storefront demo list</span>
                </label>
              </div>

              <div className="adm-modal-footer">
                <button
                  type="button"
                  className="adm-btn adm-btn-secondary"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="adm-btn adm-btn-primary" disabled={savingCard}>
                  {savingCard ? 'Saving...' : editingSlug ? 'Save Changes' : 'Create Card'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Template Manager Modal */}
      {tplModalOpen && (
        <div
          className="adm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setTplModalOpen(false)}
        >
          <div className="adm-modal-card" style={{ maxWidth: '540px' }} onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-header">
              <h2 className="adm-modal-title">
                {editingTplId ? `Edit Template ${editingTplId}` : 'Add New Template'}
              </h2>
              <button
                type="button"
                className="adm-icon-action"
                onClick={() => setTplModalOpen(false)}
              >
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSaveTemplate}>
              <div className="adm-modal-body">
                <div className="grid-2" style={{ gap: '12px' }}>
                  <div className="form-group">
                    <label>Template Code *</label>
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
                    <label>Template Name *</label>
                    <input
                      className="input"
                      value={tplForm.name}
                      onChange={(e) => setTplForm({ ...tplForm, name: e.target.value })}
                      placeholder="e.g., Royal Ivory"
                      required
                    />
                  </div>
                </div>
                <div className="grid-2" style={{ gap: '12px' }}>
                  <div className="form-group">
                    <label>Category</label>
                    <select
                      className="select"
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
                      className="select"
                      value={tplForm.status}
                      onChange={(e) => setTplForm({ ...tplForm, status: e.target.value })}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Short Description</label>
                  <input
                    className="input"
                    value={tplForm.description}
                    onChange={(e) => setTplForm({ ...tplForm, description: e.target.value })}
                  />
                </div>
                <div className="grid-2" style={{ gap: '12px' }}>
                  <div className="form-group">
                    <label>Cover Asset Path</label>
                    <input
                      className="input"
                      value={tplForm.coverImagePath}
                      onChange={(e) => setTplForm({ ...tplForm, coverImagePath: e.target.value })}
                      placeholder="/covers/wd021.svg"
                    />
                  </div>
                  <div className="form-group">
                    <label>Primary Accent (Hex)</label>
                    <input
                      className="input"
                      value={tplForm.accent}
                      onChange={(e) => setTplForm({ ...tplForm, accent: e.target.value })}
                      placeholder="#721c24"
                    />
                  </div>
                </div>
              </div>
              <div className="adm-modal-footer">
                <button
                  type="button"
                  className="adm-btn adm-btn-secondary"
                  onClick={() => setTplModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="adm-btn adm-btn-primary" disabled={savingTpl}>
                  {savingTpl ? 'Saving...' : 'Save Template'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: Delete Confirmation Modal */}
      {deleteDialog && (
        <div
          className="adm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => !deleting && setDeleteDialog(null)}
        >
          <div className="adm-modal-card adm-modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    background: '#fef2f2',
                    color: '#dc2626',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <AlertTriangle size={18} />
                </span>
                <h2 className="adm-modal-title">{deleteDialog.title}</h2>
              </div>
              <button
                type="button"
                className="adm-icon-action"
                onClick={() => !deleting && setDeleteDialog(null)}
              >
                <X size={16} />
              </button>
            </div>
            <div className="adm-modal-body">
              <p style={{ fontSize: '0.9rem', color: '#52525b', lineHeight: 1.6 }}>
                {deleteDialog.message}
              </p>
            </div>
            <div className="adm-modal-footer">
              <button
                type="button"
                className="adm-btn adm-btn-secondary"
                disabled={deleting}
                onClick={() => setDeleteDialog(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="adm-btn adm-btn-danger"
                disabled={deleting}
                onClick={confirmDeleteAction}
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
