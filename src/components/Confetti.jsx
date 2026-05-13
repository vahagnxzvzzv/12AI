import { useEffect, useRef } from 'react';

const COLORS = [
  '#f5c842','#e8496a','#7c5cbf','#4a9edd',
  '#f97316','#10b981','#ec4899','#fbbf24'
];

export default function Confetti({ active }) {
  const launched = useRef(false);

  useEffect(() => {
    if (!active || launched.current) return;
    launched.current = true;

    for (let i = 0; i < 150; i++) {
      setTimeout(() => spawnPiece(), i * 16);
    }
  }, [active]);

  function spawnPiece() {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.left             = Math.random() * 100 + 'vw';
    el.style.width            = (5 + Math.random() * 9) + 'px';
    el.style.height           = (9 + Math.random() * 14) + 'px';
    el.style.background       = COLORS[Math.floor(Math.random() * COLORS.length)];
    el.style.opacity          = (.6 + Math.random() * .4).toString();
    el.style.borderRadius     = Math.random() > .5 ? '50%' : '3px';
    el.style.animationDuration = (2.5 + Math.random() * 3) + 's';
    el.style.animationDelay   = (Math.random() * .4) + 's';
    el.style.transform        = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 6500);
  }

  return null; // purely imperative
}
