import { useState } from 'react';
import { supabase } from '../lib/supabase';
import './NameOverlay.css';

const BellSVG = () => (
  <svg width="80" height="80" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="oBell1" x1="38" y1="28" x2="122" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fde68a" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
      <linearGradient id="oBell2" x1="72" y1="105" x2="88" y2="115" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#c8952c" />
        <stop offset="100%" stopColor="#f5c842" />
      </linearGradient>
    </defs>
    <path d="M80 28 C55 28 38 50 38 78 L38 105 L122 105 L122 78 C122 50 105 28 80 28Z" fill="url(#oBell1)" />
    <rect x="72" y="105" width="16" height="10" rx="5" fill="url(#oBell2)" />
    <circle cx="80" cy="118" r="9" fill="#f5c842" />
    <circle cx="52" cy="52" r="3" fill="#fff" opacity=".55" />
    <circle cx="108" cy="56" r="2" fill="#fff" opacity=".45" />
    <circle cx="62" cy="90" r="2" fill="#fff" opacity=".35" />
  </svg>
);

export default function NameOverlay({ onSubmit }) {
  const [name, setName] = useState('');

  const handleSubmit = async () => {
    const trimmed = name.trim();
    if (trimmed) {
      // Add to DB only if not already present
      const { data } = await supabase
        .from('guests')
        .select('id')
        .ilike('name', trimmed)
        .limit(1);
      if (!data || data.length === 0) {
        await supabase.from('guests').insert({ name: trimmed });
      }
    }
    onSubmit(trimmed);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="overlay" id="nameOverlay">
      <div className="overlay-card">
        <div className="overlay-bell">
          <BellSVG />
        </div>

        <h2 className="overlay-title">Բարի՛ գալուստ 🎉</h2>
        <p className="overlay-sub">
          Ներկայացրու քո անունը, որ ստանաս<br />
          անձնական հրավերատոմս
        </p>

        <div className="overlay-row">
          <input
            id="guestNameInput"
            className="overlay-input"
            type="text"
            placeholder="Անուն Ազգանուն"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            autoComplete="off"
          />
          <button className="overlay-btn" onClick={handleSubmit} id="openInviteBtn">
            Բացել ✦
          </button>
        </div>


      </div>
    </div>
  );
}
