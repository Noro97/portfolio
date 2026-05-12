'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
const bS = useState;
const bE = useEffect;
const bR = useRef;

// ====================================================================
// 1. SPOTLIGHT CURSOR — section that reveals text under a moving spotlight
// ====================================================================
function SpotlightSection({ accent }) {
  const ref = bR(null);
  const [pos, setPos] = bS({ x: -300, y: -300, active: false });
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

// ====================================================================
// 2. IMAGE TRAIL — colored circles trail behind cursor
// ====================================================================
function ImageTrail({ accent }) {
  const [trail, setTrail] = bS([]);
  const idRef = bR(0);
  const ref = bR(null);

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

// ====================================================================
// 3. HORIZONTAL SCROLL — mouse-wheel scrolls horizontally
// ====================================================================
function HorizontalShelf({ accent }) {
  const ref = bR(null);
  bE(() => {
    const el = ref.current;
    if (!el) return;
    const onWheel = (e) => {
      // Only hijack when section is genuinely in the viewport
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const max = el.scrollWidth - el.clientWidth;
      if ((e.deltaY > 0 && el.scrollLeft < max) || (e.deltaY < 0 && el.scrollLeft > 0)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const items = [
    { tag: "01", title: "Linear.Wave", note: "Marketing site · 2025", color: "#ff6b9d" },
    { tag: "02", title: "Spool iOS", note: "App refresh · 2024", color: "#7fffc4" },
    { tag: "03", title: "Atlas DS", note: "Design system · 2024", color: "#ffd47f" },
    { tag: "04", title: "Method Bank", note: "Fintech rebrand · 2023", color: "#7fcfff" },
    { tag: "05", title: "Cosmic FM", note: "Podcast network · 2023", color: "#c4a8ff" },
    { tag: "06", title: "Loom Garden", note: "Brand system · 2022", color: "#f5efe6" },
  ];

  return (
    <section className="hshelf" data-screen-label="Horizontal shelf">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>↔</span><span className="bar"></span><span>Scroll · uses your wheel horizontally</span>
        </div>
        <h2 className="section-title">
          Six more, <em style={{ color: accent }}>side by side</em>.
        </h2>
      </div>
      <div ref={ref} className="hshelf-track">
        {items.map((it, i) => (
          <div key={i} className="hshelf-card">
            <div className="hshelf-img" style={{ background: it.color }}>
              <span className="hshelf-num">{it.tag}</span>
            </div>
            <div className="hshelf-meta">
              <h3>{it.title}</h3>
              <p>{it.note}</p>
            </div>
          </div>
        ))}
        <div className="hshelf-end">
          <div className="hshelf-end-arrow">→</div>
          <p>That's all for now.<br/><a href="#">See archive</a></p>
        </div>
      </div>
      <p className="hshelf-hint">Scroll inside the row · or drag</p>
    </section>
  );
}

// ====================================================================
// 4. SPINNING STICKER + NOW PLAYING — fixed corner widgets
// ====================================================================
function SpinningSticker({ accent }) {
  const text = "AVAILABLE MAY 2026 · BROOKLYN STUDIO ·";
  const chars = text.split("");
  return (
    <a href="#contact" className="sticker" style={{ borderColor: accent }}>
      <div className="sticker-spin">
        {chars.map((c, i) => (
          <span
            key={i}
            className="sticker-char"
            style={{
              transform: `translate(-50%, -50%) rotate(${(360 / chars.length) * i}deg) translateY(-44px)`,
            }}
          >
            {c}
          </span>
        ))}
      </div>
      <div className="sticker-center" style={{ background: accent }}>
        <span>↗</span>
      </div>
    </a>
  );
}

function NowPlaying({ accent }) {
  const [bars, setBars] = bS([0.5, 0.8, 0.3]);
  bE(() => {
    const t = setInterval(() => {
      setBars([Math.random() * 0.8 + 0.2, Math.random() * 0.8 + 0.2, Math.random() * 0.8 + 0.2]);
    }, 240);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="now-playing">
      <div className="np-cover">
        <div className="np-cover-art" style={{ background: accent }}>
          <span>♪</span>
        </div>
      </div>
      <div className="np-info">
        <div className="np-status">
          <div className="np-bars">
            {bars.map((h, i) => (
              <span key={i} style={{ height: `${h * 100}%`, background: accent }}></span>
            ))}
          </div>
          <span>NOW PLAYING</span>
        </div>
        <div className="np-track">Drowsy — Banks</div>
        <div className="np-album">Studio mix · Vol. 14</div>
      </div>
    </div>
  );
}

// ====================================================================
// 5. PROJECT ROWS WITH HOVER PREVIEW — cursor-following thumbnail
// ====================================================================
function HoverPreviewRows({ accent }) {
  const projects = [
    { title: "Linear.Wave", year: "2025", role: "Marketing", color: "#ff6b9d" },
    { title: "Spool iOS", year: "2024", role: "App", color: "#7fffc4" },
    { title: "Atlas Design System", year: "2024", role: "System", color: "#ffd47f" },
    { title: "Method Bank", year: "2023", role: "Fintech", color: "#7fcfff" },
    { title: "Cosmic FM", year: "2023", role: "Brand", color: "#c4a8ff" },
    { title: "Loom Garden", year: "2022", role: "Identity", color: "#a4f5b8" },
  ];
  const [hover, setHover] = bS({ idx: -1, x: 0, y: 0 });
  const ref = bR(null);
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

// ====================================================================
// 6. GLITCH TEXT — distorted text on hover
// ====================================================================
function GlitchSection({ accent }) {
  const [hovered, setHovered] = bS(false);
  return (
    <section className="glitch" data-screen-label="Glitch">
      <div className="glitch-inner">
        <div className="section-eyebrow">
          <span>▰</span><span className="bar"></span><span>Don't get attached</span>
        </div>
        <h2
          className={`glitch-text ${hovered ? "active" : ""}`}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          data-text="REWRITE THE BRIEF"
          style={{ "--accent": accent }}
        >
          REWRITE<br/>THE BRIEF
        </h2>
        <p className="glitch-sub">
          Most kickoffs surface a question the original brief didn't answer. <br/>
          That's where the work starts. Hover the headline.
        </p>
      </div>
    </section>
  );
}

// ====================================================================
// 7. AVAILABILITY CALENDAR — mini calendar with live status
// ====================================================================
function AvailabilityCalendar({ accent }) {
  const months = [
    { name: "Jul", year: 2026, status: "booked", note: "Atlas Phase 2" },
    { name: "Aug", year: 2026, status: "booked", note: "Atlas Phase 2" },
    { name: "Sep", year: 2026, status: "available", note: "Open · 1 slot" },
    { name: "Oct", year: 2026, status: "available", note: "Open · 2 slots" },
    { name: "Nov", year: 2026, status: "tentative", note: "Holding for Method" },
    { name: "Dec", year: 2026, status: "off", note: "Studio break" },
  ];
  const colorFor = (s) => s === "available" ? accent : s === "booked" ? "#3a3a3a" : s === "tentative" ? "#6a5a3a" : "#2a2a2a";
  const labelFor = (s) => s === "available" ? "OPEN" : s === "booked" ? "BOOKED" : s === "tentative" ? "TENTATIVE" : "OFF";
  return (
    <section className="cal" data-screen-label="Calendar">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>◷</span><span className="bar"></span><span>Booking calendar · live</span>
        </div>
        <h2 className="section-title">
          Six months <em style={{ color: accent }}>at a glance</em>.
        </h2>
      </div>
      <div className="cal-grid">
        {months.map((m, i) => {
          const days = Array.from({ length: 30 }).map((_, di) => {
            const isOff = m.status === "off";
            const fill = m.status === "available" ? di < 14 : m.status === "tentative" ? di < 8 : di < 28;
            return fill && !isOff;
          });
          return (
            <div key={i} className="cal-month">
              <div className="cal-head">
                <div>
                  <div className="cal-name">{m.name}</div>
                  <div className="cal-year">{m.year}</div>
                </div>
                <span className="cal-status" style={{ background: colorFor(m.status), color: m.status === "available" ? "#1a1a1a" : "#fff" }}>
                  {labelFor(m.status)}
                </span>
              </div>
              <div className="cal-days">
                {days.map((d, di) => (
                  <span
                    key={di}
                    className="cal-day"
                    style={{ background: d ? colorFor(m.status) : "var(--line-soft)" }}
                  ></span>
                ))}
              </div>
              <div className="cal-note">{m.note}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ====================================================================
// 8. SCRATCH-TO-REVEAL — click and drag to reveal hidden message
// ====================================================================
function ScratchReveal({ accent }) {
  const canvasRef = bR(null);
  const [progress, setProgress] = bS(0);

  bE(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    c.width = c.offsetWidth * 2;
    c.height = c.offsetHeight * 2;
    ctx.scale(2, 2);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, c.offsetWidth, c.offsetHeight);
    ctx.font = "bold 14px JetBrains Mono, monospace";
    ctx.fillStyle = "rgba(0,0,0,0.4)";
    ctx.textAlign = "center";
    for (let y = 30; y < c.offsetHeight; y += 60) {
      for (let x = 0; x < c.offsetWidth; x += 180) {
        ctx.fillText("SCRATCH ME · SCRATCH ME ·", x, y);
      }
    }
  }, [accent]);

  const drawingRef = bR(false);
  const checkProgress = () => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    let cleared = 0;
    let samples = 0;
    for (let i = 3; i < data.length; i += 400) {
      samples++;
      if (data[i] < 50) cleared++;
    }
    setProgress(Math.min(100, (cleared / samples) * 100));
  };

  const scratch = (e) => {
    const c = canvasRef.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const cx = e.clientX ?? e.touches?.[0]?.clientX;
    const cy = e.clientY ?? e.touches?.[0]?.clientY;
    if (cx == null || cy == null) return;
    const x = cx - r.left;
    const y = cy - r.top;
    const ctx = c.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 32, 0, Math.PI * 2);
    ctx.fill();
  };

  const onDown = (e) => { drawingRef.current = true; scratch(e); };
  const onMove = (e) => { if (drawingRef.current) { scratch(e); checkProgress(); } };
  const onUp = () => { drawingRef.current = false; checkProgress(); };

  return (
    <section className="scratch" data-screen-label="Scratch reveal">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>✦</span><span className="bar"></span><span>Hidden offer · scratch to reveal</span>
        </div>
      </div>
      <div className="scratch-stage">
        <div className="scratch-bg">
          <div className="scratch-prize">
            <div className="scratch-prize-eyebrow">FIRST-TIME CLIENT</div>
            <h3>20% off the first phase.</h3>
            <p>Mention "scratch" in your first message — through end of Q3 only.</p>
            <div className="scratch-prize-code">CODE · STUDIO20</div>
          </div>
        </div>
        <canvas
          ref={canvasRef}
          className="scratch-canvas"
          onMouseDown={onDown}
          onMouseMove={onMove}
          onMouseUp={onUp}
          onMouseLeave={onUp}
          onTouchStart={onDown}
          onTouchMove={onMove}
          onTouchEnd={onUp}
        ></canvas>
        <div className="scratch-progress">
          <div className="scratch-progress-track">
            <div className="scratch-progress-fill" style={{ width: `${progress}%`, background: accent }}></div>
          </div>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>
    </section>
  );
}

export { SpotlightSection, ImageTrail, HorizontalShelf, SpinningSticker, NowPlaying, HoverPreviewRows, GlitchSection, AvailabilityCalendar, ScratchReveal };
