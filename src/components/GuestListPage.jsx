import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import './GuestListPage.css';

function getInitials(name) {
  return name
    .trim()
    .split(' ')
    .map((w) => w[0]?.toUpperCase())
    .slice(0, 2)
    .join('');
}

const AVATAR_COLORS = [
  ['#fde68a', '#d97706'],
  ['#fbcfe8', '#db2777'],
  ['#c4b5fd', '#7c3aed'],
  ['#a5f3fc', '#0891b2'],
  ['#bbf7d0', '#15803d'],
  ['#fed7aa', '#ea580c'],
];

function avatarColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export default function GuestListPage({ onBack }) {
  const [guests, setGuests]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState('');

  /* ── Fetch guests ── */
  useEffect(() => {
    fetchGuests();
  }, []);

  async function fetchGuests() {
    setLoading(true);
    const { data, error } = await supabase
      .from('guests')
      .select('*')
      .order('created_at', { ascending: true });
    if (!error) setGuests(data || []);
    setLoading(false);
  }

  /* ── Delete guest ── */
  async function handleDelete(id) {
    await supabase.from('guests').delete().eq('id', id);
    setGuests((prev) => prev.filter((g) => g.id !== id));
  }

  const filtered = guests.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="gl-page">
      {/* Background blobs (reuse same feel) */}
      <div className="gl-bg" aria-hidden="true">
        <div className="gl-blob gl-blob-1" />
        <div className="gl-blob gl-blob-2" />
      </div>

      <div className="gl-content">
        {/* Header */}
        <div className="gl-header">
          <button className="gl-back-btn" onClick={onBack} aria-label="Back">
            ← Հետ
          </button>
          <div className="gl-title-wrap">
            <span className="gl-badge">✦ Հյուրերի ցուցակ ✦</span>
            <h1 className="gl-title">Հրավիրվածներ</h1>
            <p className="gl-subtitle">12AI · Վերջին Դաս · 2026</p>
          </div>
          <div className="gl-count-badge">{guests.length} հոգի</div>
        </div>

        {/* Search */}
        <input
          id="guestSearchInput"
          className="gl-search"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍  Որոնել..."
        />

        {/* Guest grid */}
        {loading ? (
          <div className="gl-loading">
            <div className="gl-spinner" />
            <p>Բեռնվում է...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="gl-empty">
            <span>🎓</span>
            <p>{search ? 'Չի գտնվել' : 'Դեռ ոչ ոք չի ավելացվել'}</p>
          </div>
        ) : (
          <div className="gl-grid">
            {filtered.map((guest, i) => {
              const [bg, fg] = avatarColor(guest.name);
              return (
                <div className="gl-card" key={guest.id} style={{ animationDelay: `${i * 0.04}s` }}>
                  <div
                    className="gl-avatar"
                    style={{ background: `linear-gradient(135deg, ${bg}, ${fg})` }}
                  >
                    {getInitials(guest.name)}
                  </div>
                  <div className="gl-name">{guest.name}</div>
                  <button
                    className="gl-delete-btn"
                    onClick={() => handleDelete(guest.id)}
                    aria-label={`Remove ${guest.name}`}
                    title="Հեռացնել"
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
