'use client';

import { useRef, useState } from 'react';

export function SpotlightSection({ accent }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: -300, y: -300, active: false });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top, active: true });
  };
  const onLeave = () => setPos(p => ({ ...p, active: false }));
  return (
    <section
      ref={ref}
      className="spotlight"
      data-screen-label="Spotlight"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        "--mx": `${pos.x}px`,
        "--my": `${pos.y}px`,
      }}
    >
      <div className="spotlight-base">
        <div className="spotlight-static">A short manifesto for the studio</div>
      </div>
      <div
        className="spotlight-reveal"
        style={{
          maskImage: `radial-gradient(circle 220px at ${pos.x}px ${pos.y}px, #000 0%, transparent 70%)`,
          WebkitMaskImage: `radial-gradient(circle 220px at ${pos.x}px ${pos.y}px, #000 0%, transparent 70%)`,
          background: accent,
          opacity: pos.active ? 1 : 0,
        }}
      >
        <div className="spotlight-hidden">Make less, make it count</div>
      </div>
      <div className="spotlight-corner-tl">04 ／ MANIFESTO</div>
      <div className="spotlight-corner-br">↳ MOVE YOUR CURSOR</div>
    </section>
  );
}
