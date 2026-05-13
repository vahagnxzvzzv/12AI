import { useState, useEffect } from 'react';
import NameOverlay from './components/NameOverlay';
import InvitationPage from './components/InvitationPage';
import GuestListPage from './components/GuestListPage';
import './index.css';

function getUrlParam(key) {
  return new URLSearchParams(window.location.search).get(key) || '';
}

export default function App() {
  const [name, setName]               = useState(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const [page, setPage]               = useState('invitation'); // 'invitation' | 'guests'

  useEffect(() => {
    const urlName  = getUrlParam('name');
    const sessName = sessionStorage.getItem('guestName');

    if (urlName) {
      setName(decodeURIComponent(urlName));
      setShowOverlay(false);
    } else if (sessName) {
      setName(sessName);
      setShowOverlay(false);
    } else {
      setName('');
      setShowOverlay(true);
    }
  }, []);

  const handleNameSubmit = (submittedName) => {
    if (submittedName) sessionStorage.setItem('guestName', submittedName);
    setName(submittedName);
    setShowOverlay(false);
  };

  if (name === null) return null;

  if (page === 'guests') {
    return <GuestListPage onBack={() => setPage('invitation')} />;
  }

  return (
    <>
      {showOverlay && <NameOverlay onSubmit={handleNameSubmit} />}
      <InvitationPage name={name} />

      {/* Floating guest-list button */}
      <button
        id="openGuestListBtn"
        onClick={() => setPage('guests')}
        style={{
          position: 'fixed',
          bottom: '1.8rem',
          right: '1.8rem',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          gap: '.5rem',
          background: 'linear-gradient(135deg, #d97706, #f5c842)',
          color: '#fff',
          border: 'none',
          borderRadius: '50px',
          padding: '.75rem 1.4rem',
          fontFamily: "'Inter', sans-serif",
          fontWeight: 700,
          fontSize: '.9rem',
          cursor: 'pointer',
          boxShadow: '0 6px 24px rgba(200,140,20,.45)',
          transition: 'transform .2s, box-shadow .2s',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'translateY(-3px) scale(1.04)';
          e.currentTarget.style.boxShadow = '0 12px 32px rgba(200,140,20,.55)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = '';
          e.currentTarget.style.boxShadow = '0 6px 24px rgba(200,140,20,.45)';
        }}
      >
        🎓 Հրավիրվածներ
      </button>
    </>
  );
}
