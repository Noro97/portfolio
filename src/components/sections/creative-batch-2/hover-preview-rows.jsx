'use client';

import { useRef, useState } from 'react';

export function HoverPreviewRows({ accent }) {
  const projects = [
    { title: "Linear.Wave", year: "2025", role: "Marketing", color: "#ff6b9d" },
    { title: "Spool iOS", year: "2024", role: "App", color: "#7fffc4" },
    { title: "Atlas Design System", year: "2024", role: "System", color: "#ffd47f" },
    { title: "Method Bank", year: "2023", role: "Fintech", color: "#7fcfff" },
    { title: "Cosmic FM", year: "2023", role: "Brand", color: "#c4a8ff" },
    { title: "Loom Garden", year: "2022", role: "Identity", color: "#a4f5b8" },
  ];
  const [hover, setHover] = useState({ idx: -1, x: 0, y: 0 });
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    setHover(h => ({ ...h, x: e.clientX - r.left, y: e.clientY - r.top }));
  };
  return (
    <section
      ref={ref}
      className="hover-rows"
      data-screen-label="Hover rows"
      onMouseMove={onMove}
    >
      <div className="section-head">
        <div className="section-eyebrow">
          <span>◐</span><span className="bar"></span><span>Hover any row</span>
        </div>
        <h2 className="section-title">
          The <em style={{ color: accent }}>full archive</em>.
        </h2>
      </div>
      <div className="hover-rows-list">
        {projects.map((p, i) => (
          <div
            key={i}
            className="hr-row"
            onMouseEnter={() => setHover(h => ({ ...h, idx: i }))}
            onMouseLeave={() => setHover(h => ({ ...h, idx: -1 }))}
          >
            <div className="hr-num">{String(i + 1).padStart(2, "0")}</div>
            <h3 className="hr-title" style={hover.idx === i ? { color: accent } : {}}>
              {p.title}
            </h3>
            <div className="hr-role">{p.role}</div>
            <div className="hr-year">{p.year}</div>
            <div className="hr-arrow" style={hover.idx === i ? { color: accent, transform: "translateX(8px)" } : {}}>→</div>
          </div>
        ))}
      </div>
      {hover.idx >= 0 && (
        <div
          className="hr-preview"
          style={{
            left: hover.x,
            top: hover.y,
            background: projects[hover.idx].color,
          }}
        >
          <span>{projects[hover.idx].title}</span>
        </div>
      )}
    </section>
  );
}
