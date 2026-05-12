'use client';

import { useRef, useState } from 'react';

export function ImageTrail({ accent }) {
  const [trail, setTrail] = useState([]);
  const idRef = useRef(0);
  const ref = useRef(null);

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const colors = ["#ff7fbf","#7fffc4","#ffd47f","#7fcfff","#c4a8ff",accent];
    const id = idRef.current++;
    setTrail(t => [...t.slice(-15), {
      id,
      x: e.clientX - r.left,
      y: e.clientY - r.top,
      color: colors[id % colors.length],
    }]);
    setTimeout(() => setTrail(t => t.filter(p => p.id !== id)), 800);
  };

  return (
    <section className="trail" data-screen-label="Trail" ref={ref} onMouseMove={onMove}>
      <h2 className="trail-headline">
        Brooklyn-based.<br/>
        <em style={{ color: accent }}>Globally-shipped.</em>
      </h2>
      <p className="trail-sub">Move your cursor through the headline</p>
      {trail.map(p => (
        <div
          key={p.id}
          className="trail-blob"
          style={{ left: p.x, top: p.y, background: p.color }}
        ></div>
      ))}
    </section>
  );
}
