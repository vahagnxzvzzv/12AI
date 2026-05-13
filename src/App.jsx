import { useState, useEffect } from 'react';
import NameOverlay from './components/NameOverlay';
import InvitationPage from './components/InvitationPage';
import './index.css';

function getUrlParam(key) {
  return new URLSearchParams(window.location.search).get(key) || '';
}

export default function App() {
  const [name, setName]           = useState(null); // null = not yet decided
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    const urlName  = getUrlParam('name');
    const sessName = sessionStorage.getItem('guestName');

    if (urlName) {
      // Personalised link — show invitation straight away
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

  // While deciding, render nothing (avoids flash)
  if (name === null) return null;

  return (
    <>
      {/* Name overlay — only mounted when needed */}
      {showOverlay && (
        <NameOverlay onSubmit={handleNameSubmit} />
      )}

      {/* Main invitation page always in DOM */}
      <InvitationPage name={name} />
    </>
  );
}
