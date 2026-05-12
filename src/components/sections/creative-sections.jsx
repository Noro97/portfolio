'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

// ====================================================================
// 1. TYPEWRITER HEADLINE — auto-cycles through phrases with caret
// ====================================================================
function TypewriterBlock({ accent }) {
  const phrases = [
    "ship in six weeks",
    "design with motion",
    "stay through launch",
    "say no, often",
    "answer within 24h",
  ];
  const [phraseIdx, setPhraseIdx] = aS(0);
  const [text, setText] = aS("");
  const [deleting, setDeleting] = aS(false);

  aE(() => {
    const current = phrases[phraseIdx];
    if (!deleting && text === current) {
      const t = setTimeout(() => setDeleting(true), 1600);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setPhraseIdx((phraseIdx + 1) % phrases.length);
      return;
    }
    const speed = deleting ? 30 : 70;
    const t = setTimeout(() => {
      setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, phraseIdx]);

  return (
    <section className="typer" data-screen-label="Typewriter">
      <div className="typer-inner">
        <div className="section-eyebrow">
          <span>▮</span><span className="bar"></span><span>What I do, on repeat</span>
        </div>
        <h2 className="typer-line">
          <span className="typer-static">Hire me to </span>
          <span className="typer-dynamic" style={{ color: accent }}>{text}</span>
          <span className="typer-caret" style={{ background: accent }}></span>
          <span className="typer-static">.</span>
        </h2>
        <div className="typer-bullets">
          {phrases.map((p, i) => (
            <span
              key={i}
              className={`typer-bullet ${i === phraseIdx ? "active" : ""}`}
              style={i === phraseIdx ? { background: accent, color: "#1a1a1a" } : {}}
            >
              {String(i + 1).padStart(2, "0")} · {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ====================================================================
// 2. TILT CARDS — 3D tilt on hover
// ====================================================================
function TiltShowcase({ accent }) {
  const cards = [
    { title: "Linear.Wave", year: "2025", role: "Marketing site", tone: "#ff6b9d", glyph: "◆" },
    { title: "Spool iOS", year: "2024", role: "App refresh", tone: "#7fffc4", glyph: "▲" },
    { title: "Atlas DS", year: "2024", role: "Design system", tone: "#ffd47f", glyph: "●" },
  ];
  return (
    <section className="tilt-section" data-screen-label="Tilt cards">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>◰</span><span className="bar"></span><span>Featured · hover any card</span>
        </div>
        <h2 className="section-title">
          Three projects, <em style={{ color: accent }}>one feel</em>.
        </h2>
      </div>
      <div className="tilt-grid">
        {cards.map((c, i) => (
          <TiltCard key={i} card={c} accent={accent} />
        ))}
      </div>
    </section>
  );
}

function TiltCard({ card, accent }) {
  const ref = aR(null);
  const [tilt, setTilt] = aS({ x: 0, y: 0, gx: 50, gy: 50 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      x: (py - 0.5) * -16,
      y: (px - 0.5) * 16,
      gx: px * 100,
      gy: py * 100,
    });
  };
  const reset = () => setTilt({ x: 0, y: 0, gx: 50, gy: 50 });
  return (
    <div
      ref={ref}
      className="tilt-card"
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
    >
      <div className="tilt-bg" style={{ background: card.tone }}></div>
      <div
        className="tilt-shine"
        style={{
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.4), transparent 60%)`,
        }}
      ></div>
      <div className="tilt-glyph">{card.glyph}</div>
      <div className="tilt-meta">
        <div className="tilt-year">{card.year}</div>
        <h3 className="tilt-title">{card.title}</h3>
        <div className="tilt-role">{card.role}</div>
      </div>
      <div className="tilt-pill" style={{ background: accent }}>View case →</div>
    </div>
  );
}

// ====================================================================
// 3. ELASTIC SPLIT-FLAP COUNTER — animated metrics
// ====================================================================
function FlapCounter({ accent }) {
  const targets = [
    { label: "Projects shipped", value: 127, suffix: "" },
    { label: "Avg satisfaction", value: 4.9, suffix: "/5", decimals: 1 },
    { label: "Hours not billed", value: 0, suffix: "" },
    { label: "Years independent", value: 8, suffix: "" },
  ];
  const [animated, setAnimated] = aS(false);
  const [vals, setVals] = aS(targets.map(() => 0));
  const ref = aR(null);

  aE(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !animated) {
        setAnimated(true);
        targets.forEach((t, i) => {
          let start = 0;
          const dur = 1400;
          const startT = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - startT) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            const v = start + (t.value - start) * eased;
            setVals(prev => { const n = [...prev]; n[i] = v; return n; });
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      }
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [animated]);

  return (
    <section ref={ref} className="flap" data-screen-label="Counter">
      <div className="flap-grid">
        {targets.map((t, i) => (
          <div key={i} className="flap-cell">
            <div className="flap-value" style={{ color: accent }}>
              {t.decimals ? vals[i].toFixed(t.decimals) : Math.round(vals[i])}
              <span className="flap-suffix">{t.suffix}</span>
            </div>
            <div className="flap-label">{t.label}</div>
            <div className="flap-bar">
              <div className="flap-bar-fill" style={{ background: accent, width: `${animated ? 100 : 0}%` }}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ====================================================================
// 4. INTERACTIVE TYPE TESTER — change weight/size with sliders
// ====================================================================
function TypeTester({ accent }) {
  const [weight, setWeight] = aS(400);
  const [size, setSize] = aS(96);
  const [tracking, setTracking] = aS(-2);
  const [text, setText] = aS("Designed in Brooklyn");

  return (
    <section className="type-tester" data-screen-label="Type tester">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>Aa</span><span className="bar"></span><span>Type playground · drag the sliders</span>
        </div>
      </div>
      <div className="tt-stage">
        <div
          className="tt-canvas"
          contentEditable
          suppressContentEditableWarning
          onInput={(e) => setText(e.currentTarget.textContent)}
          style={{
            fontWeight: weight,
            fontSize: `${size}px`,
            letterSpacing: `${tracking / 100}em`,
          }}
        >
          {text}
        </div>
        <div className="tt-controls">
          <div className="tt-control">
            <div className="tt-label">
              <span>Weight</span>
              <span style={{ color: accent }}>{weight}</span>
            </div>
            <input type="range" min="100" max="900" step="100" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="tt-slider" style={{ accentColor: accent }} />
            <div className="tt-ticks">
              {[100, 300, 500, 700, 900].map(w => <span key={w}>{w}</span>)}
            </div>
          </div>
          <div className="tt-control">
            <div className="tt-label">
              <span>Size</span>
              <span style={{ color: accent }}>{size}px</span>
            </div>
            <input type="range" min="32" max="200" value={size} onChange={(e) => setSize(Number(e.target.value))} className="tt-slider" style={{ accentColor: accent }} />
          </div>
          <div className="tt-control">
            <div className="tt-label">
              <span>Tracking</span>
              <span style={{ color: accent }}>{(tracking / 100).toFixed(2)}em</span>
            </div>
            <input type="range" min="-8" max="20" value={tracking} onChange={(e) => setTracking(Number(e.target.value))} className="tt-slider" style={{ accentColor: accent }} />
          </div>
        </div>
        <div className="tt-foot">
          <span>↑ click the headline to edit</span>
          <span>·</span>
          <span>specimen: GT Sectra Display</span>
        </div>
      </div>
    </section>
  );
}

// ====================================================================
// 5. CHAT BUBBLE TESTIMONIALS — animated message stream
// ====================================================================
function ChatTestimonials({ accent }) {
  const messages = [
    { from: "client", name: "Lena R.", role: "VP Design, Linear.Wave", text: "Maya's first call had more clarity than three months with our previous studio.", time: "9:14" },
    { from: "studio", text: "Day one, we cut the scope by 40%. That was the call.", time: "9:15" },
    { from: "client", name: "Devon P.", role: "Founder, Spool", text: "The motion grammar she built has shipped on six surfaces. None of them feel busy.", time: "10:02" },
    { from: "studio", text: "Motion isn't decoration — it's how we tell users where they are.", time: "10:04" },
    { from: "client", name: "Priya N.", role: "PM, Atlas", text: "We expected a deck. We got a working component library and three engineers re-onboarded.", time: "14:48" },
    { from: "studio", text: "Decks are receipts. The library is the deliverable.", time: "14:50" },
  ];
  const [visible, setVisible] = aS(0);
  const ref = aR(null);

  aE(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && visible === 0) {
        messages.forEach((_, i) => {
          setTimeout(() => setVisible(v => v + 1), i * 350);
        });
      }
    }, { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="chat-test" data-screen-label="Chat testimonials">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>◌</span><span className="bar"></span><span>Recent threads · #studio-feedback</span>
        </div>
        <h2 className="section-title">
          What clients <em style={{ color: accent }}>actually say</em>.
        </h2>
      </div>
      <div className="chat-stream">
        {messages.slice(0, visible).map((m, i) => (
          <div key={i} className={`chat-msg chat-msg-${m.from}`}>
            {m.from === "client" && (
              <div className="chat-avatar" style={{ background: ["#ff7fbf","#7fffc4","#ffd47f"][i % 3] }}>
                {m.name?.[0]}
              </div>
            )}
            <div className="chat-bubble" style={m.from === "studio" ? { background: accent, color: "#1a1a1a" } : {}}>
              {m.from === "client" && (
                <div className="chat-meta">
                  <span className="chat-name">{m.name}</span>
                  <span className="chat-role">{m.role}</span>
                </div>
              )}
              <p>{m.text}</p>
              <span className="chat-time">{m.time}</span>
            </div>
          </div>
        ))}
        {visible < messages.length && (
          <div className="chat-typing">
            <span className="chat-dot" style={{ background: accent }}></span>
            <span className="chat-dot" style={{ background: accent, animationDelay: "0.15s" }}></span>
            <span className="chat-dot" style={{ background: accent, animationDelay: "0.3s" }}></span>
          </div>
        )}
      </div>
    </section>
  );
}

// ====================================================================
// 6. KEYBOARD CHEATSHEET — show keyboard shortcuts as keys
// ====================================================================
function KeyboardSheet({ accent }) {
  const shortcuts = [
    { keys: ["⌘", "K"], label: "Open command palette" },
    { keys: ["⌘", "/"], label: "Focus search" },
    { keys: ["G", "G"], label: "Go to gallery" },
    { keys: ["G", "A"], label: "Go to about" },
    { keys: ["G", "P"], label: "Go to pricing" },
    { keys: ["⌘", "E"], label: "Email Maya" },
    { keys: ["⌘", "."], label: "Toggle dark mode" },
    { keys: ["?"], label: "Show this sheet" },
  ];
  return (
    <section className="kbd-sheet" data-screen-label="Keyboard shortcuts">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>⌨</span><span className="bar"></span><span>Power user · keyboard shortcuts</span>
        </div>
        <h2 className="section-title">
          Eight keys <em style={{ color: accent }}>worth memorizing</em>.
        </h2>
      </div>
      <div className="kbd-grid">
        {shortcuts.map((s, i) => (
          <div key={i} className="kbd-row">
            <div className="kbd-keys">
              {s.keys.map((k, j) => (
                <React.Fragment key={j}>
                  <kbd className="kbd-key" style={{ borderBottomColor: accent }}>{k}</kbd>
                  {j < s.keys.length - 1 && <span className="kbd-plus">+</span>}
                </React.Fragment>
              ))}
            </div>
            <div className="kbd-line"></div>
            <div className="kbd-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

Object.assign(window, { TypewriterBlock, TiltShowcase, FlapCounter, TypeTester, ChatTestimonials, KeyboardSheet });


export { TypewriterBlock, TiltShowcase, TiltCard, FlapCounter, TypeTester, ChatTestimonials, KeyboardSheet };
