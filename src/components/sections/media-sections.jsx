'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

// ---------- STAT PILLS (ref 1) ----------
function StatPills({ accent }) {
  const stats = [
    { glyph: "◆", num: "205+", label: "Talks given" },
    { glyph: "▲", num: "1,062", label: "Screens shipped" },
    { glyph: "✦", num: "145+", label: "Mentees" },
    { glyph: "●", num: "387+", label: "Cups of coffee" },
  ];
  return (
    <section className="stat-pills" data-screen-label="Stat pills">
      <div className="stat-pills-row">
        {stats.map((s, i) => (
          <div key={i} className="stat-pill">
            <div className="stat-pill-icon" style={{ background: accent }}>
              <span>{s.glyph}</span>
            </div>
            <div className="stat-pill-num">{s.num}</div>
            <div className="stat-pill-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- MEDIA TILES (ref 1 four-up) ----------
function MediaTiles({ accent }) {
  const tiles = [
    {
      tag: "MOBILE",
      title: "Spool — iOS app",
      logo: "S",
      pattern: "phone",
      logoColor: "#ff7fbf",
    },
    {
      tag: "WEB APP",
      title: "Linear.Wave dashboard",
      logo: "LW",
      pattern: "dashboard",
      logoColor: "#c4a8ff",
    },
    {
      tag: "TOOLING",
      title: "Fieldnote OS desktop",
      logo: "FN",
      pattern: "desktop",
      logoColor: "#ffd47f",
    },
  ];
  return (
    <section className="media-tiles" data-screen-label="Media tiles">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>★</span><span className="bar"></span><span>Surfaces I've shipped</span>
        </div>
        <h2 className="section-title">
          Pick a screen, <em style={{ color: accent }}>any screen</em>.
          <br/><span className="muted">I've probably designed one like it.</span>
        </h2>
      </div>
      <div className="tiles-grid">
        {tiles.map((t, i) => (
          <div key={i} className="tile">
            <div className="tile-tag">{t.tag}</div>
            <div className="tile-frame">
              <TilePattern kind={t.pattern} accent={accent}/>
              <button className="tile-play" aria-label="View case">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M4 3l7 4-7 4V3z" fill="currentColor"/>
                </svg>
              </button>
            </div>
            <div className="tile-foot">
              <div className="tile-logo" style={{ background: t.logoColor }}>{t.logo}</div>
              <div className="tile-title">{t.title}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="tiles-cta">
        <button className="btn btn-secondary">See more →</button>
      </div>
    </section>
  );
}

function TilePattern({ kind, accent }) {
  if (kind === "phone") {
    return (
      <svg viewBox="0 0 220 280" preserveAspectRatio="xMidYMid slice">
        <rect width="220" height="280" fill="#1a1a1a"/>
        <rect x="70" y="24" width="80" height="232" rx="14" fill="#0a0a0a" stroke={accent} strokeWidth="1"/>
        <rect x="76" y="40" width="68" height="68" rx="4" fill={accent} opacity="0.3"/>
        <rect x="76" y="116" width="68" height="6" rx="2" fill="#fff" opacity="0.6"/>
        <rect x="76" y="128" width="48" height="4" rx="2" fill="#fff" opacity="0.3"/>
        <rect x="76" y="144" width="68" height="40" rx="4" fill="#fff" opacity="0.08"/>
        <rect x="76" y="192" width="68" height="40" rx="4" fill="#fff" opacity="0.08"/>
      </svg>
    );
  }
  if (kind === "dashboard") {
    return (
      <svg viewBox="0 0 220 280" preserveAspectRatio="xMidYMid slice">
        <rect width="220" height="280" fill="#1a1a1a"/>
        <rect x="16" y="20" width="188" height="240" rx="6" fill="#0a0a0a" stroke="#333" strokeWidth="1"/>
        <rect x="24" y="32" width="40" height="6" rx="2" fill="#fff" opacity="0.6"/>
        <rect x="24" y="50" width="172" height="60" rx="4" fill={accent} opacity="0.15"/>
        <polyline points="32,90 60,75 90,82 120,60 150,70 180,55" fill="none" stroke={accent} strokeWidth="1.5"/>
        <rect x="24" y="120" width="80" height="50" rx="4" fill="#fff" opacity="0.06"/>
        <rect x="116" y="120" width="80" height="50" rx="4" fill="#fff" opacity="0.06"/>
        <rect x="24" y="180" width="172" height="70" rx="4" fill="#fff" opacity="0.04"/>
        {[0,1,2,3,4,5,6].map(i => <rect key={i} x={32+i*22} y={245-i*5} width="14" height={5+i*5} fill={accent} opacity="0.7"/>)}
      </svg>
    );
  }
  if (kind === "desktop") {
    return (
      <svg viewBox="0 0 220 280" preserveAspectRatio="xMidYMid slice">
        <rect width="220" height="280" fill="#1a1a1a"/>
        <rect x="10" y="40" width="200" height="200" rx="6" fill="#0a0a0a" stroke="#333"/>
        <rect x="10" y="40" width="200" height="20" rx="6" fill="#222"/>
        <circle cx="22" cy="50" r="3" fill="#ff5f57"/>
        <circle cx="34" cy="50" r="3" fill="#ffbd2e"/>
        <circle cx="46" cy="50" r="3" fill="#28c940"/>
        <rect x="20" y="70" width="60" height="160" rx="3" fill="#fff" opacity="0.05"/>
        <rect x="26" y="80" width="48" height="6" rx="2" fill={accent} opacity="0.7"/>
        <rect x="26" y="94" width="38" height="4" rx="2" fill="#fff" opacity="0.3"/>
        <rect x="26" y="106" width="42" height="4" rx="2" fill="#fff" opacity="0.3"/>
        <rect x="90" y="70" width="110" height="80" rx="3" fill="#fff" opacity="0.08"/>
        <rect x="90" y="160" width="110" height="70" rx="3" fill={accent} opacity="0.15"/>
        <text x="100" y="195" fontFamily="serif" fontSize="20" fill={accent} fontStyle="italic">Aa</text>
      </svg>
    );
  }
  return null;
}

// ---------- BENTO MEDIA GRID (ref 2 mosaic) ----------
function BentoGrid({ accent }) {
  return (
    <section className="bento" data-screen-label="Bento">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>✦</span><span className="bar"></span><span>Inside the studio</span>
        </div>
        <h2 className="section-title">
          A peek at the <em style={{ color: accent }}>workshop</em>.
        </h2>
      </div>
      <div className="bento-grid">
        <div className="b-cell b-cell-typography">
          <div className="b-tag">FREE</div>
          <h3>Type<br/>specimens</h3>
          <div className="type-stack">
            <div className="type-row" style={{ fontWeight: 300 }}>Light</div>
            <div className="type-row" style={{ fontWeight: 400 }}>Regular</div>
            <div className="type-row" style={{ fontWeight: 500 }}>Medium</div>
            <div className="type-row" style={{ fontWeight: 600 }}>Semibold</div>
            <div className="type-row" style={{ fontWeight: 700 }}>Bold</div>
          </div>
          <div className="type-pill" style={{ background: accent }}>fonts</div>
          <div className="type-aa">Aa</div>
        </div>

        <div className="b-cell b-cell-portrait">
          <div className="portrait-stripes-2">
            <div className="portrait-label">Portrait</div>
            <div className="portrait-sub">A little about me</div>
            <div className="portrait-grid">
              {Array.from({length: 100}).map((_, i) => (
                <span key={i} style={{ opacity: ((i*7)%11)/10 + 0.1, background: i%17===0 ? accent : 'currentColor' }}/>
              ))}
            </div>
          </div>
        </div>

        <div className="b-cell b-cell-print">
          <div className="b-tag">FREE</div>
          <h3>Print<br/>guide</h3>
          <div className="print-mock">
            <div className="print-paper paper-1"></div>
            <div className="print-paper paper-2"></div>
            <div className="print-paper paper-3" style={{ background: accent }}>
              <span>Our Daily<br/>Bread</span>
            </div>
          </div>
        </div>

        <div className="b-cell b-cell-banners">
          <div className="b-cell-eyebrow">Design <span style={{ color: accent }}>banners</span></div>
          <div className="banner-row">
            <div className="banner-mock" style={{ background: '#2a2a2a' }}>
              <div className="banner-strip" style={{ background: accent }}></div>
            </div>
            <div className="banner-mock" style={{ background: '#1a1a1a' }}>
              <div className="banner-strip" style={{ background: '#fff' }}></div>
            </div>
            <div className="banner-mock" style={{ background: accent, color: '#1a1a1a' }}>
              <div className="banner-strip" style={{ background: '#1a1a1a' }}></div>
            </div>
          </div>
        </div>

        <div className="b-cell b-cell-decks">
          <div className="b-cell-eyebrow">Design <span style={{ color: accent }}>decks</span></div>
          <div className="deck-stack">
            <div className="deck-frame">
              <div className="deck-grid">
                {Array.from({length: 6}).map((_, i) => (
                  <div key={i} className="deck-thumb" style={{ background: i===2 ? accent : `oklch(${0.3 + i*0.08} 0.05 80)` }}/>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="b-cell b-cell-cards">
          <div className="b-cell-eyebrow">Design <span style={{ color: accent }}>cards</span></div>
          <div className="card-mock-row">
            <div className="card-mock"><div style={{ background: 'oklch(0.55 0.15 25)' }}></div></div>
            <div className="card-mock"><div style={{ background: 'oklch(0.45 0.12 200)' }}></div></div>
            <div className="card-mock"><div style={{ background: accent, color: '#1a1a1a' }}>♥</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- ILLUSTRATED CLASS GRID (ref 3) ----------
function MentorshipBlock({ accent }) {
  const classes = [
    { name: "Beginner", blurb: "For those who are just learning design.", featured: false },
    { name: "Expert", blurb: "For those who want to upgrade their skill.", featured: true },
    { name: "Senior IC", blurb: "For those who lead but want to make again.", featured: false },
  ];
  return (
    <section className="mentor" data-screen-label="Mentorship">
      <div className="mentor-card">
        <div className="mentor-headline">
          <div className="hash" style={{ color: accent }}>#</div>
          <h2>
            LEVEL UP YOUR<br/>
            DESIGN WITH OUR<br/>
            <span className="outline">MENTOR PROGRAM</span>
          </h2>
          <div className="doodle doodle-arrow" style={{ color: accent }}>
            <svg width="80" height="60" viewBox="0 0 80 60" fill="none">
              <path d="M5 30 Q 30 5, 60 25 T 75 50" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round"/>
              <path d="M70 45 L 75 50 L 70 55" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="doodle doodle-squiggle" style={{ color: accent }}>
            <svg width="60" height="40" viewBox="0 0 60 40" fill="none">
              <path d="M5 20 Q 15 5, 25 20 T 45 20 T 55 20" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
        <div className="mentor-meta">
          <div>
            <div className="mentor-stat">With more than</div>
            <div className="mentor-num">2K+ Members</div>
            <div className="mentor-num">500+ Tutorials</div>
          </div>
          <a href="#contact" className="mentor-join">
            Join us
            <span className="join-arrow" style={{ background: accent }}>→</span>
          </a>
        </div>
        <div className="mentor-illos">
          {[1,2,3].map(i => (
            <div key={i} className="illo">
              <svg viewBox="0 0 200 260" preserveAspectRatio="xMidYMid slice">
                <rect width="200" height="260" fill={i===2 ? accent + '22' : 'oklch(0.95 0.005 80)'} stroke="#222" strokeWidth="1"/>
                <circle cx="100" cy="80" r="28" fill="oklch(0.85 0.04 60)" stroke="#222" strokeWidth="1.5"/>
                <rect x="80" y="105" width="40" height="60" fill={i===1 ? accent : i===2 ? "#ffd47f" : "oklch(0.75 0.1 200)"} stroke="#222" strokeWidth="1.5"/>
                <rect x="40" y="180" width="120" height="6" fill="#222"/>
                <rect x="40" y="186" width="120" height="40" fill="oklch(0.8 0.04 60)" stroke="#222" strokeWidth="1"/>
                <rect x="60" y="200" width="40" height="20" fill="#fff" stroke="#222" strokeWidth="1"/>
                <text x="100" y="50" textAnchor="middle" fontSize="14" fill="#222" fontFamily="sans-serif" fontWeight="700">{["WORK","MAKE","LEARN"][i-1]}</text>
              </svg>
            </div>
          ))}
        </div>
        <div className="mentor-classes">
          <div className="mentor-classes-head">
            <h3>Our Classes</h3>
            <p>Three tiers — pick the one that meets you where you are.</p>
          </div>
          <div className="classes-row">
            {classes.map((c) => (
              <div key={c.name} className={`class-card ${c.featured ? "class-featured" : ""}`} style={c.featured ? { background: accent } : {}}>
                <div className="class-arrow" style={c.featured ? { color: '#1a1a1a' } : {}}>↗</div>
                <h4>{c.name}<br/>Class</h4>
                <p>{c.blurb}</p>
                <div className="class-illo">
                  <svg viewBox="0 0 100 60" fill="none">
                    <rect x="10" y="20" width="80" height="35" fill={c.featured ? '#1a1a1a' : '#222'} opacity="0.9"/>
                    <rect x="40" y="55" width="20" height="3" fill={c.featured ? '#1a1a1a' : '#222'}/>
                    <circle cx="30" cy="36" r="6" fill={c.featured ? accent : '#ffd47f'}/>
                  </svg>
                </div>
              </div>
            ))}
          </div>
          <div className="mentor-quote">
            KEEP <em style={{ color: accent }}>CREATING</em> UNTIL YOU
            <br/>FIND YOUR OWN <em style={{ color: accent }}>AUDIENCE</em>
          </div>
          <div className="mentor-attrib">— Maya Okafor, Studio founder</div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { StatPills, MediaTiles, BentoGrid, MentorshipBlock });


export { StatPills, MediaTiles, TilePattern, BentoGrid, MentorshipBlock };
