'use client';

import { useRef, useState } from 'react';

export function MagneticCTA({ accent }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 24;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 24;
    setPos({ x, y });
  };
  const reset = () => setPos({ x: 0, y: 0 });
  return (
    <section className="magnetic" data-screen-label="Magnetic CTA">
      <div
        ref={ref}
        className="magnetic-panel"
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ borderColor: accent }}
      >
        <div className="magnetic-bg">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="magnetic-line"
              style={{
                top: `${i * 9}%`,
                background: accent,
                transform: `translateX(${pos.x * (i % 3 ? 1.5 : -1)}px)`,
              }}
            ></div>
          ))}
        </div>
        <div className="magnetic-content" style={{ transform: `translate(${pos.x * 0.3}px, ${pos.y * 0.3}px)` }}>
          <div className="magnetic-eye">
            <div className="magnetic-eyeball" style={{ background: accent, transform: `translate(${pos.x * 0.4}px, ${pos.y * 0.4}px)` }}></div>
          </div>
          <h2 className="magnetic-title">
            Still here?<br/>
            <em style={{ color: accent }}>Let's talk.</em>
          </h2>
          <p className="magnetic-sub">
            One link. One reply within 24 hours. <br />
            Move your cursor — the panel follows.
          </p>
          <button className="magnetic-btn" style={{ background: accent }}>
            Start a brief →
          </button>
        </div>
      </div>
    </section>
  );
}
