'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

// ====================================================================
// 1. DRAGGABLE PRIORITY STACK — reorder services by dragging
// ====================================================================
function PriorityStack({ accent }) {
  const [items, setItems] = zS([
    { id: "a", title: "Brand systems", desc: "Identity, type, motion principles", color: "#ff7fbf" },
    { id: "b", title: "Product design", desc: "Web, mobile, dashboards", color: "#7fffc4" },
    { id: "c", title: "Marketing sites", desc: "Hero to footer, conversion-focused", color: "#ffd47f" },
    { id: "d", title: "Design systems", desc: "Tokens, components, docs", color: "#7fcfff" },
    { id: "e", title: "Motion design", desc: "Brand films, UI motion grammar", color: "#c4a8ff" },
  ]);
  const [dragId, setDragId] = zS(null);
  const [overId, setOverId] = zS(null);

  const onDragStart = (e, id) => {
    setDragId(id);
    e.dataTransfer.effectAllowed = "move";
  };
  const onDragOver = (e, id) => {
    e.preventDefault();
    if (id !== dragId) setOverId(id);
  };
  const onDrop = (e, id) => {
    e.preventDefault();
    if (!dragId || dragId === id) return;
    const next = [...items];
    const fromIdx = next.findIndex(i => i.id === dragId);
    const toIdx = next.findIndex(i => i.id === id);
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    setItems(next);
    setDragId(null);
    setOverId(null);
  };
  const onDragEnd = () => { setDragId(null); setOverId(null); };

  return (
    <section className="priority" data-screen-label="Priority stack">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>⇅</span><span className="bar"></span><span>Drag to rank · what matters most to you?</span>
        </div>
        <h2 className="section-title">
          What do you <em style={{ color: accent }}>actually</em> need?
        </h2>
      </div>
      <div className="priority-list">
        {items.map((it, i) => (
          <div
            key={it.id}
            className={`pri-row ${dragId === it.id ? "dragging" : ""} ${overId === it.id ? "over" : ""}`}
            draggable
            onDragStart={(e) => onDragStart(e, it.id)}
            onDragOver={(e) => onDragOver(e, it.id)}
            onDrop={(e) => onDrop(e, it.id)}
            onDragEnd={onDragEnd}
          >
            <div className="pri-handle">
              <span></span><span></span><span></span><span></span><span></span><span></span>
            </div>
            <div className="pri-rank" style={{ color: accent }}>0{i + 1}</div>
            <div className="pri-swatch" style={{ background: it.color }}></div>
            <div className="pri-body">
              <h3>{it.title}</h3>
              <p>{it.desc}</p>
            </div>
            <div className="pri-meta">
              {i === 0 && <span className="pri-badge" style={{ background: accent }}>Top priority</span>}
              {i === items.length - 1 && <span className="pri-badge pri-badge-muted">Skip</span>}
            </div>
          </div>
        ))}
      </div>
      <p className="priority-note">↕ Try dragging a row up or down. The order persists for your visit.</p>
    </section>
  );
}

// ====================================================================
// 2. STICKY NOTES BOARD — draggable sticky notes
// ====================================================================
function StickyBoard({ accent }) {
  const [notes, setNotes] = zS([
    { id: 1, x: 8, y: 12, text: "ship beats perfect", rot: -3, color: "#ffe28a" },
    { id: 2, x: 35, y: 8, text: "the brief is the product", rot: 2, color: "#ffb3d4" },
    { id: 3, x: 62, y: 22, text: "motion = meaning", rot: -2, color: "#9fe8ff" },
    { id: 4, x: 12, y: 50, text: "say no, often", rot: 4, color: "#c8ffb3" },
    { id: 5, x: 42, y: 58, text: "type before color", rot: -1, color: "#ffd49b" },
    { id: 6, x: 70, y: 58, text: "show your work", rot: 3, color: "#d4b8ff" },
  ]);
  const boardRef = zR(null);
  const dragRef = zR(null);

  const onMouseDown = (e, id) => {
    const board = boardRef.current.getBoundingClientRect();
    const note = e.currentTarget.getBoundingClientRect();
    dragRef.current = {
      id,
      offsetX: e.clientX - note.left,
      offsetY: e.clientY - note.top,
      boardW: board.width,
      boardH: board.height,
      boardLeft: board.left,
      boardTop: board.top,
    };
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };
  const onMouseMove = (e) => {
    const d = dragRef.current;
    if (!d) return;
    const x = ((e.clientX - d.boardLeft - d.offsetX) / d.boardW) * 100;
    const y = ((e.clientY - d.boardTop - d.offsetY) / d.boardH) * 100;
    setNotes(prev => prev.map(n => n.id === d.id ? { ...n, x: Math.max(0, Math.min(85, x)), y: Math.max(0, Math.min(80, y)) } : n));
  };
  const onMouseUp = () => {
    dragRef.current = null;
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
  };

  return (
    <section className="sticky-board" data-screen-label="Sticky board">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>✱</span><span className="bar"></span><span>Studio principles · drag the notes</span>
        </div>
        <h2 className="section-title">
          Six rules taped to <em style={{ color: accent }}>the wall</em>.
        </h2>
      </div>
      <div ref={boardRef} className="sticky-canvas">
        <div className="sticky-grid"></div>
        {notes.map(n => (
          <div
            key={n.id}
            className="sticky-note"
            style={{
              left: `${n.x}%`, top: `${n.y}%`, background: n.color,
              transform: `rotate(${n.rot}deg)`,
            }}
            onMouseDown={(e) => onMouseDown(e, n.id)}
          >
            {n.text}
          </div>
        ))}
        <div className="sticky-corner-tl">PRINCIPLES.BOARD</div>
        <div className="sticky-corner-br">{notes.length} notes · drag any</div>
      </div>
    </section>
  );
}

// ====================================================================
// 3. SCRUBBABLE TIMELINE — slide to scrub through years of work
// ====================================================================
function ScrubReel({ accent }) {
  const [t, setT] = zS(50);
  const moments = [
    { year: 2018, label: "First client", scene: "🌱" },
    { year: 2020, label: "Atelier Six", scene: "▲" },
    { year: 2022, label: "Linear.Wave", scene: "◆" },
    { year: 2024, label: "Webby win", scene: "★" },
    { year: 2026, label: "Studio v04", scene: "◉" },
  ];
  const idx = Math.min(moments.length - 1, Math.floor((t / 100) * moments.length));
  const m = moments[idx];
  const yearDisplay = 2018 + Math.round((t / 100) * 8);

  return (
    <section className="scrub" data-screen-label="Scrub reel">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>↔</span><span className="bar"></span><span>Eight years, one slider</span>
        </div>
      </div>
      <div className="scrub-stage">
        <div className="scrub-year" style={{ color: accent }}>{yearDisplay}</div>
        <div className="scrub-scene" key={idx}>
          <span className="scrub-glyph">{m.scene}</span>
          <span className="scrub-label">{m.label}</span>
        </div>
        <div className="scrub-meter">
          <div className="scrub-track">
            <div className="scrub-fill" style={{ width: `${t}%`, background: accent }}></div>
            {moments.map((mm, i) => (
              <div
                key={i}
                className="scrub-tick"
                style={{ left: `${(i / (moments.length - 1)) * 100}%`, background: i <= idx ? accent : "var(--line)" }}
              ></div>
            ))}
            <input
              type="range"
              min="0"
              max="100"
              value={t}
              onChange={(e) => setT(Number(e.target.value))}
              className="scrub-input"
            />
            <div className="scrub-thumb" style={{ left: `${t}%`, borderColor: accent }}>
              <div className="scrub-thumb-dot" style={{ background: accent }}></div>
            </div>
          </div>
          <div className="scrub-labels">
            <span>2018</span>
            <span>2020</span>
            <span>2022</span>
            <span>2024</span>
            <span>2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ====================================================================
// 4. EXPANDING ACCORDION CARDS — click to expand
// ====================================================================
function ExpandingCards({ accent }) {
  const [open, setOpen] = zS(0);
  const cards = [
    {
      title: "I work alone, mostly.",
      excerpt: "But I have a network of trusted collaborators.",
      body: "When a project needs an engineer, an illustrator, or a copywriter, I bring in someone I've worked with before. You meet them on day one, and they bill through me. No procurement, no vendor onboarding — just one contract, one Slack channel.",
    },
    {
      title: "Fixed price, always.",
      excerpt: "No hourly billing. No surprise invoices.",
      body: "After the scoping call, you get a fixed quote tied to a milestone schedule. If scope expands, we agree on a written change order before any new work starts. The point is predictability — for you and for me.",
    },
    {
      title: "Async by default.",
      excerpt: "But I'll take calls when it matters.",
      body: "Most communication runs through Slack and Loom. Daily updates, weekly walkthroughs. Real-time meetings are reserved for kickoff, mid-point review, and handoff. This isn't laziness — it's how senior IC work gets done without context-switching damage.",
    },
    {
      title: "I stay through ship.",
      excerpt: "Implementation review is part of the engagement.",
      body: "After the final deliverable, I stay on-call for two weeks of implementation review. I'll pair with engineers, fix CSS, tweak motion, and ship the v1.1. This is where a lot of agency engagements fall apart — I won't.",
    },
  ];
  return (
    <section className="expand" data-screen-label="Expanding cards">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>⊞</span><span className="bar"></span><span>How I work — click to read</span>
        </div>
        <h2 className="section-title">
          Four things <em style={{ color: accent }}>worth knowing</em>.
        </h2>
      </div>
      <div className="expand-list">
        {cards.map((c, i) => (
          <div
            key={i}
            className={`expand-card ${i === open ? "open" : ""}`}
            onClick={() => setOpen(i === open ? -1 : i)}
            style={i === open ? { borderColor: accent } : {}}
          >
            <div className="expand-head">
              <div className="expand-num" style={i === open ? { color: accent, borderColor: accent } : {}}>{String(i + 1).padStart(2, "0")}</div>
              <div className="expand-titles">
                <h3>{c.title}</h3>
                <p className="expand-excerpt">{c.excerpt}</p>
              </div>
              <div className="expand-icon" style={i === open ? { background: accent, color: "#1a1a1a" } : {}}>
                {i === open ? "−" : "+"}
              </div>
            </div>
            <div className="expand-body">
              <p>{c.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ====================================================================
// 5. INFINITE LOGO MARQUEE — three rows, alternating directions
// ====================================================================
function LogoWall({ accent }) {
  const rows = [
    ["LINEAR", "FRAMER", "ARC", "VERCEL", "STRIPE", "RAYCAST", "LOOPS", "RESEND"],
    ["NOTION", "RAMP", "RETOOL", "PERPLEXITY", "OPENAI", "ANTHROPIC", "FIGMA", "POSTHOG"],
    ["MIDJOURNEY", "RUNWAY", "CURSOR", "WARP", "CRAFT", "SUPERHUMAN", "PITCH", "READYMAG"],
  ];
  return (
    <section className="logowall" data-screen-label="Logo wall">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>◎</span><span className="bar"></span><span>Sample of clients · 2018 — present</span>
        </div>
      </div>
      <div className="logowall-stack">
        {rows.map((row, ri) => {
          const all = [...row, ...row, ...row];
          return (
            <div key={ri} className={`logowall-row ${ri % 2 === 1 ? "reverse" : ""}`}>
              <div className="logowall-track">
                {all.map((logo, i) => (
                  <span key={i} className="logowall-logo">
                    {logo}
                    <span className="logowall-dot" style={{ background: accent }}></span>
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ====================================================================
// 6. INTERACTIVE COLOR PALETTE — click swatches to copy
// ====================================================================
function ColorPalette({ accent }) {
  const [copied, setCopied] = zS(null);
  const palette = [
    { name: "Bone", hex: "#F5EFE6", role: "Background" },
    { name: "Ink", hex: "#1A1A1A", role: "Foreground" },
    { name: "Cobalt", hex: "#3045FF", role: "Accent" },
    { name: "Punch", hex: "#FF4D7A", role: "Highlight" },
    { name: "Citrus", hex: "#FFD447", role: "Caution" },
    { name: "Mint", hex: "#12D3AD", role: "Confirm" },
    { name: "Ash", hex: "#6B6B6B", role: "Muted" },
    { name: "Smoke", hex: "#2E2E2E", role: "Surface 2" },
  ];
  const copy = (hex) => {
    navigator.clipboard?.writeText(hex);
    setCopied(hex);
    setTimeout(() => setCopied(null), 1400);
  };
  return (
    <section className="palette" data-screen-label="Color palette">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>◐</span><span className="bar"></span><span>Studio palette · click to copy</span>
        </div>
        <h2 className="section-title">
          Eight colors. <em style={{ color: accent }}>Used carefully.</em>
        </h2>
      </div>
      <div className="palette-grid">
        {palette.map((c, i) => (
          <button
            key={i}
            className="palette-swatch"
            style={{ background: c.hex }}
            onClick={() => copy(c.hex)}
          >
            <div className="palette-meta" style={{ color: c.hex === "#F5EFE6" || c.hex === "#FFD447" ? "#1a1a1a" : "#fff" }}>
              <div className="palette-name">{c.name}</div>
              <div className="palette-hex">{c.hex}</div>
              <div className="palette-role">{c.role}</div>
            </div>
            <div className={`palette-copied ${copied === c.hex ? "show" : ""}`}>Copied ✓</div>
          </button>
        ))}
      </div>
    </section>
  );
}

// ====================================================================
// 7. CURSOR FOLLOW — magnetic CTA panel
// ====================================================================
function MagneticCTA({ accent }) {
  const ref = zR(null);
  const [pos, setPos] = zS({ x: 0, y: 0 });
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

Object.assign(window, { PriorityStack, StickyBoard, ScrubReel, ExpandingCards, LogoWall, ColorPalette, MagneticCTA });


export { PriorityStack, StickyBoard, ScrubReel, ExpandingCards, LogoWall, ColorPalette, MagneticCTA };
