import { useState, useEffect } from 'react';
import Confetti from './Confetti';
import './InvitationPage.css';

/* ── Petal colours ── */
const PETALS = [
  { color: '#fbbf24', size: 14, delay: 0,  dur: 7,  left: 8  },
  { color: '#f9a8d4', size: 10, delay: 1.2, dur: 9,  left: 22 },
  { color: '#c4b5fd', size: 12, delay: 2.5, dur: 8,  left: 40 },
  { color: '#fde68a', size: 9,  delay: 0.5, dur: 10, left: 58 },
  { color: '#fbcfe8', size: 13, delay: 3.1, dur: 7.5,left: 72 },
  { color: '#fbbf24', size: 8,  delay: 1.8, dur: 9.5,left: 85 },
  { color: '#a5f3fc', size: 11, delay: 4,   dur: 8,  left: 93 },
];

const BellSVG = () => (
  <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="pBell1" x1="38" y1="28" x2="122" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fde68a" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
      <linearGradient id="pBell2" x1="72" y1="105" x2="88" y2="115" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#c8952c" />
        <stop offset="100%" stopColor="#f5c842" />
      </linearGradient>
      <radialGradient id="pGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fde68a" stopOpacity=".6" />
        <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* Glow circle */}
    <circle cx="80" cy="75" r="55" fill="url(#pGlow)" />
    {/* Bell body */}
    <path d="M80 26 C54 26 36 49 36 78 L36 107 L124 107 L124 78 C124 49 106 26 80 26Z" fill="url(#pBell1)" />
    {/* Highlight */}
    <path d="M60 42 C56 52 54 62 54 72" stroke="rgba(255,255,255,.45)" strokeWidth="4" strokeLinecap="round" />
    {/* Clapper stem */}
    <rect x="72" y="107" width="16" height="11" rx="5" fill="url(#pBell2)" />
    {/* Clapper ball */}
    <circle cx="80" cy="121" r="10" fill="#f5c842" />
    <circle cx="77" cy="119" r="3" fill="#fff" opacity=".4" />
    {/* Top hook */}
    <path d="M75 26 L75 20 Q80 16 85 20 L85 26" fill="none" stroke="#c8952c" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const DETAIL_TILES = [
  { icon: '📅', label: 'Ամսաթիվ',  value: '18 Մայիս 2026' },
  { icon: '⏰', label: 'Ժամ',       value: '9:00' },
  { icon: '📍', label: 'Վայր',      value: '190 Ավագ Դպրոց' },
  { icon: '🎓', label: 'Դաս',       value: '12ԱԲ' },
];

export default function InvitationPage({ name }) {
  const [confettiOn, setConfettiOn] = useState(false);

  // Auto-launch gentle confetti on mount
  useEffect(() => {
    const t = setTimeout(() => setConfettiOn(true), 500);
    return () => clearTimeout(t);
  }, []);

  const handleCTA = () => {
    setConfettiOn(false);
    setTimeout(() => setConfettiOn(true), 50);
  };

  const displayName = name || 'հյուր';

  return (
    <div className="page" lang="hy">
      {/* Background blobs */}
      <div className="page-bg" aria-hidden="true">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      {/* Floating petals */}
      <div className="petals" aria-hidden="true">
        {PETALS.map((p, i) => (
          <div
            key={i}
            className="petal"
            style={{
              left:              `${p.left}%`,
              width:             `${p.size}px`,
              height:            `${p.size}px`,
              background:        p.color,
              animationDuration: `${p.dur}s`,
              animationDelay:    `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Confetti */}
      <Confetti active={confettiOn} />

      {/* Main content */}
      <div className="page-content">
        {/* Bell */}
        <div className="bell-wrap" aria-hidden="true">
          <BellSVG />
        </div>

        {/* Badge */}
        <div className="badge-pill">
          <span>✦</span>
          <span>Պաշտոնական Հրավիրատոմս</span>
          <span>✦</span>
        </div>

        {/* Headline */}
        <h1 className="headline">
          <span className="headline-main">Վերջին</span>
          <span className="headline-accent">Դաս</span>
        </h1>

        {/* Personal greeting */}
        <p className="greeting">
          Բարի՛ գալուստ,{' '}
          <span className="greeting-name">{displayName}</span>
        </p>

        {/* Ornament */}
        <div className="ornament" aria-hidden="true">
          <span className="ornament-line" />
          <span className="ornament-star">✦</span>
          <span className="ornament-star" style={{ fontSize: '1.3rem' }}>❀</span>
          <span className="ornament-star">✦</span>
          <span className="ornament-line" />
        </div>

        {/* Invitation card */}
        <div className="invite-card" role="main">
          <p className="invite-text">
            Հարգելի՛{' '}
            <span className="hl-name">{displayName}</span>,<br />
            մեծ ուրախությամբ Ձեզ հրավիրում ենք{' '}
            <span className="hl">Վերջին Դաս</span>-ի հանդիսավոր
            արարողությանը։ Սա այն օրն է, երբ դպրոցական
            տարիները փակում են իրենց ոսկե էջը — ժպիտ,
            արցունք, հպարտություն ու անմոռանալի հիշողություններ։
          </p>

          {/* Details grid */}
          <div className="details-grid">
            {DETAIL_TILES.map((tile) => (
              <div className="detail-tile" key={tile.label}>
                <span className="tile-icon" aria-hidden="true">{tile.icon}</span>
                <div className="tile-label">{tile.label}</div>
                <div className="tile-value">{tile.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        {/* <button
          className="cta-btn"
          id="confirmAttendanceBtn"
          onClick={handleCTA}
          aria-label="Հաստատել մասնակցությունը"
        >
          🎉 Ես կգամ!
        </button> */}
      </div>

      <footer className="page-footer">
        <p>Շրջանավարտներ &nbsp;•&nbsp; <strong>2026</strong> &nbsp;•&nbsp; Վերջին Դաս</p>
      </footer>
    </div>
  );
}
