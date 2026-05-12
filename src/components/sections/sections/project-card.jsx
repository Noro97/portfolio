'use client';

import { useRef, useState } from 'react';
import { ProjectPattern } from './project-pattern';

export function ProjectCard({ p, accent, onHover }) {
  const ref = useRef(null);
  const [hover, setHover] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  function onMove(e) {
    const r = ref.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    setParallax({ x, y });
  }

  return (
    <a
      ref={ref}
      href="#"
      className={`card ${hover ? "card-hover" : ""}`}
      onMouseEnter={() => {setHover(true);onHover && onHover(p);}}
      onMouseLeave={() => {setHover(false);setParallax({ x: 0, y: 0 });}}
      onMouseMove={onMove}
      onClick={(e) => e.preventDefault()}>

      <div className="card-thumb">
        <div
          className="card-thumb-inner"
          style={{ transform: `scale(${hover ? 1.06 : 1.01}) translate(${parallax.x * -6}px, ${parallax.y * -6}px)` }}>

          <ProjectPattern kind={p.pattern} color={p.color} accentColor={p.accentColor} />
        </div>
        <div className="card-overlay" style={{ opacity: hover ? 1 : 0 }}>
          <div className="card-overlay-tag">
            <span style={{ background: accent }}></span>
            View case study
          </div>
          <div className="card-overlay-arrow">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <path d="M10 18h16M18 10l8 8-8 8" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
        <div className="card-num">{p.n}</div>
      </div>
      <div className="card-meta">
        <div className="card-line">
          <h3 className="card-title">{p.title}</h3>
          <span className="card-year">{p.year}</span>
        </div>
        <div className="card-line">
          <span className="card-client">{p.client}</span>
          <div className="card-tags">
            {p.tags.map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
      </div>
    </a>);

}
