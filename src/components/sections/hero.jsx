'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

function HeroCanvas({ accent, density }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0;
    let cells = [];

    const glyphs = ["+", "·", "—", "○", "△", "/", "\\", "×"];
    const cell = density; // px

    function resize() {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
      cells = [];
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          cells.push({
            x: i * cell + cell / 2,
            y: j * cell + cell / 2,
            g: glyphs[(i * 7 + j * 13) % glyphs.length],
            phase: ((i + j) % 8) / 8,
          });
        }
      }
    }
    resize();
    window.addEventListener("resize", resize);

    function onMove(e) {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    }
    function onLeave() {
      mouseRef.current.active = false;
      mouseRef.current.x = -9999; mouseRef.current.y = -9999;
    }
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);
    window.addEventListener("touchmove", (e) => {
      if (e.touches[0]) onMove(e.touches[0]);
    }, { passive: true });

    let t0 = performance.now();
    function tick(now) {
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.font = "11px 'JetBrains Mono', ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const radius = 180;

      for (const c of cells) {
        const dx = c.x - mx;
        const dy = c.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - dist / radius);
        const wobble = Math.sin(t * 0.6 + c.phase * Math.PI * 2) * 0.5 + 0.5;
        const baseAlpha = 0.06 + wobble * 0.04;
        const alpha = baseAlpha + influence * 0.55;
        const offsetX = influence * (dx / dist || 0) * -8;
        const offsetY = influence * (dy / dist || 0) * -8;

        if (influence > 0.05) {
          ctx.fillStyle = accent;
          ctx.globalAlpha = alpha;
        } else {
          ctx.fillStyle = "#f5efe6";
          ctx.globalAlpha = alpha;
        }
        ctx.fillText(c.g, c.x + offsetX, c.y + offsetY);
      }
      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, [accent, density]);

  return <canvas ref={canvasRef} className="hero-canvas" />;
}

function OrbitalVisual({ accent }) {
  // big circular generative "shard" composition inspired by ref 1
  const bars = [];
  for (let i = 0; i < 70; i++) {
    const angle = (i / 70) * Math.PI * 2;
    const len = 60 + ((i * 17) % 100);
    const thick = 1 + ((i * 3) % 4);
    bars.push({ angle, len, thick, delay: (i % 14) * 80 });
  }
  return (
    <div className="orbital">
      <div className="orbital-glow" style={{ background: `radial-gradient(circle, ${accent}33 0%, transparent 60%)` }}/>
      <svg viewBox="-200 -200 400 400" className="orbital-svg">
        <defs>
          <linearGradient id="shardGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.9"/>
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.5"/>
          </linearGradient>
        </defs>
        <circle cx="0" cy="0" r="155" fill="none" stroke={accent} strokeWidth="0.5" strokeDasharray="2 4" opacity="0.4"/>
        <circle cx="0" cy="0" r="180" fill="none" stroke="#ffffff" strokeWidth="0.3" strokeDasharray="1 6" opacity="0.3"/>
        {bars.map((b, i) => {
          const x1 = Math.cos(b.angle) * 30;
          const y1 = Math.sin(b.angle) * 30;
          const x2 = Math.cos(b.angle) * (30 + b.len);
          const y2 = Math.sin(b.angle) * (30 + b.len);
          return (
            <line key={i}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="url(#shardGrad)"
              strokeWidth={b.thick}
              strokeLinecap="round"
              opacity="0.7"
              style={{ animation: `shardPulse 4s ease-in-out ${b.delay}ms infinite` }}
            />
          );
        })}
        <circle cx="0" cy="0" r="12" fill={accent} opacity="0.9"/>
        <circle cx="0" cy="0" r="6" fill="#fff"/>
      </svg>
      <div className="orbital-ring orbital-ring-1"></div>
      <div className="orbital-ring orbital-ring-2" style={{ borderColor: `${accent}66` }}></div>
    </div>
  );
}

function Hero({ accent, density, headlineMode }) {
  const headlines = {
    bold: [["Design"], ["that moves"], ["the", "needle."]],
    poetic: [["Interfaces"], ["with a pulse"], ["and a", "point."]],
    direct: [["Senior product"], ["designer for"], ["ambitious", "teams."]],
  };
  const lines = headlines[headlineMode] || headlines.bold;

  return (
    <section className="hero" data-screen-label="01 Hero">
      <HeroCanvas accent={accent} density={density} />
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="dot" style={{ background: accent }}></span>
            <span>Available — May 2026</span>
            <span className="sep">/</span>
            <span>Brooklyn, NY</span>
          </div>
          <h1 className="hero-headline">
            {lines.map((words, i) => (
              <span key={i} className="hero-line" style={{ animationDelay: `${i * 120}ms` }}>
                {words.length === 1 ? words[0] : (
                  <>
                    {words[0]}{" "}<em style={{ color: accent }}>{words[1]}</em>
                  </>
                )}
              </span>
            ))}
          </h1>
          <p className="hero-sub">
            I'm Maya — an independent product &amp; motion designer.
            I help founders and creative directors ship interfaces that feel
            inevitable. Eight years, three IPOs, one Webby.
          </p>
          <div className="hero-ctas">
            <a href="#work" className="btn btn-primary" style={{ background: accent }}>
              <span>See selected work</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/>
              </svg>
            </a>
            <a href="#contact" className="btn btn-secondary">
              <span>Start a project</span>
            </a>
          </div>
          <div className="hero-meta">
            <div><span className="num">42</span><span className="lbl">shipped</span></div>
            <div><span className="num">8yr</span><span className="lbl">experience</span></div>
            <div><span className="num">11</span><span className="lbl">awards</span></div>
            <div><span className="num">∞</span><span className="lbl">curiosity</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <OrbitalVisual accent={accent} />
        </div>
      </div>
      <div className="hero-corner tl">N 40°41′ · W 73°59′</div>
      <div className="hero-corner bl">PORTFOLIO / 2026</div>
      <div className="hero-corner br">VOL. 04 — SCROLL ↓</div>
    </section>
  );
}



export { HeroCanvas, OrbitalVisual, Hero };
