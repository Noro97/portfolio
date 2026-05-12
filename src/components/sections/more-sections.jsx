'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
const xS = useState;
const xE = useEffect;
const xR = useRef;

// ---------- TIMELINE ----------
function Timeline({ accent }) {
  const items = [
    { year: "2026", title: "Launched studio v04", note: "Independent practice, year eight" },
    { year: "2025", title: "Webby for Linear.Wave", note: "Best Financial Services site" },
    { year: "2024", title: "Joined IxDA board", note: "NYC chapter co-chair" },
    { year: "2023", title: "Spool hits 60k installs", note: "Self-funded indie iOS app" },
    { year: "2021", title: "Atelier Six co-lead", note: "Brooklyn, NY — full-time" },
    { year: "2018", title: "Started independent", note: "First client: a one-person bakery" },
  ];
  return (
    <section className="timeline" data-screen-label="Timeline">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>★</span><span className="bar"></span><span>The road here</span>
        </div>
        <h2 className="section-title">A short <em style={{ color: accent }}>timeline</em>.</h2>
      </div>
      <div className="tl-list">
        {items.map((it, i) => (
          <div key={i} className="tl-row">
            <div className="tl-year" style={{ color: accent }}>{it.year}</div>
            <div className="tl-bullet"><span style={{ background: accent }}></span></div>
            <div className="tl-body">
              <h3>{it.title}</h3>
              <p>{it.note}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- TOOLS GRID ----------
function ToolStack({ accent }) {
  const tools = [
    { name: "Figma", note: "Daily driver", glyph: "F" },
    { name: "Origami", note: "Motion prototypes", glyph: "Or" },
    { name: "After Effects", note: "Brand motion", glyph: "Ae" },
    { name: "Cursor", note: "Engineering handoffs", glyph: "C" },
    { name: "Notion", note: "Briefs & docs", glyph: "N" },
    { name: "Linear", note: "Project tracking", glyph: "L" },
    { name: "Loom", note: "Async reviews", glyph: "Lm" },
    { name: "Arc", note: "Browser of choice", glyph: "Ar" },
  ];
  return (
    <section className="tools" data-screen-label="Tools">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>◇</span><span className="bar"></span><span>Tool stack</span>
        </div>
        <h2 className="section-title">Eight tools, <em style={{ color: accent }}>used daily</em>.</h2>
      </div>
      <div className="tools-grid">
        {tools.map((t, i) => (
          <div key={i} className="tool-cell">
            <div className="tool-glyph" style={{ borderColor: accent, color: accent }}>{t.glyph}</div>
            <div>
              <div className="tool-name">{t.name}</div>
              <div className="tool-note">{t.note}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- COMPARE TABLE ----------
function CompareTable({ accent }) {
  const rows = [
    { feat: "Senior IC + system thinking", a: true, b: true },
    { feat: "Motion grammar built in", a: true, b: false },
    { feat: "Embeds in your team's tools", a: true, b: false },
    { feat: "Fixed pricing — no hourly", a: true, b: false },
    { feat: "Daily Loom updates", a: true, b: false },
    { feat: "PM-style scope discipline", a: true, b: true },
    { feat: "Hands you a 60-page deck", a: false, b: true },
  ];
  return (
    <section className="compare" data-screen-label="Compare">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>⚖</span><span className="bar"></span><span>Studio vs. agency</span>
        </div>
        <h2 className="section-title">
          Two ways to get design done. <br/>
          <span className="muted">Here's how they differ.</span>
        </h2>
      </div>
      <div className="compare-table">
        <div className="cmp-head">
          <div className="cmp-cell"></div>
          <div className="cmp-cell cmp-self" style={{ borderColor: accent }}>
            <div className="cmp-tag" style={{ background: accent }}>THIS STUDIO</div>
            <h4>Maya, independent</h4>
          </div>
          <div className="cmp-cell">
            <div className="cmp-tag cmp-tag-muted">TYPICAL</div>
            <h4>50-person agency</h4>
          </div>
        </div>
        {rows.map((r, i) => (
          <div key={i} className="cmp-row">
            <div className="cmp-cell cmp-feat">{r.feat}</div>
            <div className="cmp-cell cmp-self" style={{ borderColor: accent }}>
              <span className={r.a ? "yes" : "no"} style={r.a ? { color: accent } : {}}>{r.a ? "✓" : "—"}</span>
            </div>
            <div className="cmp-cell">
              <span className={r.b ? "yes" : "no"}>{r.b ? "✓" : "—"}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- AWARDS / RECOGNITION ----------
function Awards({ accent }) {
  const awards = [
    { org: "Awwwards", count: "11", label: "Site of the Day" },
    { org: "Webby", count: "1", label: "Winner · Financial" },
    { org: "FWA", count: "4", label: "Site of the Day" },
    { org: "Communication Arts", count: "2", label: "Featured" },
    { org: "Type Directors Club", count: "1", label: "Certificate of Excellence" },
  ];
  return (
    <section className="awards" data-screen-label="Awards">
      <div className="awards-inner">
        <div className="awards-side">
          <div className="section-eyebrow">
            <span>♢</span><span className="bar"></span><span>Recognition</span>
          </div>
          <h2 className="section-title">Trophies <em style={{ color: accent }}>collect dust</em>.</h2>
          <p className="awards-blurb">
            But they're a useful proxy. Here's what the work has picked up over the years — included for the recruiters and creative directors who skim.
          </p>
        </div>
        <div className="awards-list">
          {awards.map((a, i) => (
            <div key={i} className="award-row">
              <div className="award-count" style={{ color: accent }}>×{a.count}</div>
              <div className="award-meta">
                <div className="award-org">{a.org}</div>
                <div className="award-label">{a.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- VIDEO REEL CARD ----------
function ShowReel({ accent }) {
  const [playing, setPlaying] = xS(false);
  return (
    <section className="reel" data-screen-label="Showreel">
      <div className="reel-frame" role="button" tabIndex={0} aria-label={playing ? "Pause reel" : "Play reel"} onClick={() => setPlaying((p) => !p)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setPlaying((p) => !p); } }}>
        <div className="reel-bg">
          <div className="reel-rings">
            {[0,1,2,3,4].map(i => (
              <div key={i} className="reel-ring" style={{
                borderColor: i === 0 ? accent : `${accent}55`,
                animationDelay: `${i * 0.4}s`,
              }}/>
            ))}
          </div>
        </div>
        <div className="reel-content">
          <div className="reel-eyebrow">
            <span className="dot" style={{ background: accent }}></span>
            <span>2026 SHOWREEL · 02:14</span>
          </div>
          <button className={`reel-play ${playing ? "playing" : ""}`} style={{ background: accent }}>
            {playing ? (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <rect x="6" y="4" width="3" height="14" fill="currentColor"/>
                <rect x="13" y="4" width="3" height="14" fill="currentColor"/>
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M6 4 L18 11 L6 18 Z" fill="currentColor"/>
              </svg>
            )}
          </button>
          <h2 className="reel-title">A two-minute<br/>tour of the work.</h2>
          <p className="reel-sub">Cut from 11 case studies. Soundtracked.</p>
        </div>
        <div className="reel-corner-tl">REEL · 04</div>
        <div className="reel-corner-tr">{playing ? "● PLAYING" : "○ PAUSED"}</div>
        <div className="reel-corner-bl">{playing ? "00:32" : "00:00"} / 02:14</div>
        <div className="reel-corner-br">SHOT IN BROOKLYN</div>
      </div>
    </section>
  );
}

// ---------- BLOG / WRITING ----------
function Writing({ accent }) {
  const posts = [
    { date: "Apr 2026", reads: "8 min", title: "Why I stopped charging hourly", excerpt: "After eight years of design contracts, the hourly model finally broke. Here's what replaced it." },
    { date: "Feb 2026", reads: "12 min", title: "Motion grammar for product teams", excerpt: "A short manual for designers and engineers who want their interfaces to feel intentional in motion." },
    { date: "Dec 2025", reads: "5 min", title: "The brief that wrote itself", excerpt: "Anatomy of a Slack message that turned into a six-month engagement and a Webby." },
  ];
  return (
    <section className="writing" data-screen-label="Writing">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>✎</span><span className="bar"></span><span>Field notes — recent writing</span>
        </div>
        <h2 className="section-title">
          Three pieces <em style={{ color: accent }}>worth your time</em>.
        </h2>
      </div>
      <div className="writing-grid">
        {posts.map((p, i) => (
          <a key={i} href="#" className="post" onClick={(e) => e.preventDefault()}>
            <div className="post-meta">
              <span>{p.date}</span><span className="dot-sep">·</span><span>{p.reads}</span>
            </div>
            <h3>{p.title}</h3>
            <p>{p.excerpt}</p>
            <div className="post-link" style={{ color: accent }}>
              Read essay <span>→</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

// ---------- INSTA / VISUAL FEED ----------
function VisualFeed({ accent }) {
  const colors = ["#ff7fbf","#7fffc4","#ffd47f","#7fcfff","#c4a8ff","#f5efe6"];
  return (
    <section className="feed" data-screen-label="Feed">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>◉</span><span className="bar"></span><span>Live from the studio · @maya.okafor</span>
        </div>
      </div>
      <div className="feed-row">
        {Array.from({length: 6}).map((_, i) => (
          <div key={i} className="feed-cell">
            <div className="feed-thumb" style={{ background: colors[i] }}>
              <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
                <rect width="100" height="100" fill={colors[i]}/>
                {i % 3 === 0 && <circle cx="50" cy="50" r="28" fill="rgba(0,0,0,0.7)"/>}
                {i % 3 === 1 && <rect x="20" y="20" width="60" height="60" fill="rgba(0,0,0,0.7)" transform="rotate(45 50 50)"/>}
                {i % 3 === 2 && (
                  <g>
                    <rect x="10" y="40" width="80" height="20" fill="rgba(0,0,0,0.8)"/>
                    <text x="50" y="55" textAnchor="middle" fontSize="14" fill={colors[i]} fontFamily="serif" fontStyle="italic">Aa</text>
                  </g>
                )}
              </svg>
            </div>
            <div className="feed-meta">
              <span>♡ {((i+1)*47) % 999}</span>
              <span className="dot-sep">·</span>
              <span>{i+1}d</span>
            </div>
          </div>
        ))}
      </div>
      <div className="feed-cta">
        <a href="#" className="feed-follow" style={{ borderColor: accent, color: accent }}>
          Follow on Instagram →
        </a>
      </div>
    </section>
  );
}

// ---------- BIG MARQUEE WORDS ----------
function BigMarquee({ accent }) {
  const words = ["available", "for hire", "May 2026", "Brooklyn", "remote OK", "EU friendly"];
  const all = [...words, ...words, ...words];
  return (
    <section className="big-marq" data-screen-label="Big marquee">
      <div className="big-marq-track">
        {all.map((w, i) => (
          <span key={i} className="big-marq-word">
            {w}
            <span className="big-marq-star" style={{ color: accent }}>✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}

export { Timeline, ToolStack, CompareTable, Awards, ShowReel, Writing, VisualFeed, BigMarquee };
