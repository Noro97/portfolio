'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

// ---------- MARQUEE STATS BAR ----------
function StatsMarquee({ accent }) {
  const items = [
    "42 SHIPPED PROJECTS",
    "$420M IN FUNDING RAISED BY CLIENTS",
    "11 AWWWARDS",
    "3 WEBBY NOMINATIONS",
    "8 YEARS INDEPENDENT",
    "100% NDA-FRIENDLY",
    "AVERAGE NPS 9.6 / 10",
  ];
  const repeated = [...items, ...items, ...items];
  return (
    <div className="marquee" style={{ "--accent": accent }}>
      <div className="marquee-track">
        {repeated.map((it, i) => (
          <span key={i} className="marquee-item">
            <span className="marquee-glyph" style={{ color: accent }}>✦</span>
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

// ---------- SERVICES ----------
function Services({ accent }) {
  const services = [
    {
      n: "01",
      title: "Product design sprints",
      blurb: "Two- to six-week engagements where I plug into your team and ship a defined surface end-to-end.",
      tags: ["Research", "IA", "IxD", "Visual"],
    },
    {
      n: "02",
      title: "Fractional design lead",
      blurb: "I run your design org one or two days a week. Hiring, rituals, system, taste calibration.",
      tags: ["Strategy", "Hiring", "Systems", "Reviews"],
    },
    {
      n: "03",
      title: "Brand &amp; motion identity",
      blurb: "Wordmark, motion grammar, and the system that lets your team apply it without me.",
      tags: ["Identity", "Motion", "Print", "Guidelines"],
    },
    {
      n: "04",
      title: "Design audits",
      blurb: "Five working days. I tear the surface apart and hand back a prioritized list with mockups.",
      tags: ["Audit", "Heuristics", "Roadmap"],
    },
  ];
  return (
    <section id="services" className="services" data-screen-label="03 Services">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>02</span><span className="bar"></span><span>What I do</span>
        </div>
        <h2 className="section-title">
          Four ways we can <em style={{ color: accent }}>work together</em>.
        </h2>
      </div>
      <div className="services-grid">
        {services.map((s) => (
          <div key={s.n} className="svc">
            <div className="svc-num" style={{ color: accent }}>{s.n}</div>
            <h3 className="svc-title" dangerouslySetInnerHTML={{ __html: s.title }}></h3>
            <p className="svc-blurb">{s.blurb}</p>
            <div className="svc-tags">
              {s.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
            <div className="svc-arrow">→</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- PROCESS ----------
function Process({ accent }) {
  const steps = [
    { n: "01", title: "Listen", blurb: "A 45-minute call. No deck, no pitch. Just the problem, the team, and the constraints." },
    { n: "02", title: "Frame", blurb: "I write a short brief back to you within 48 hours. We agree on shape, scope, and price — fixed, not hourly." },
    { n: "03", title: "Make", blurb: "Daily Loom updates, a shared Figma, and weekly working sessions. You see everything as it's made." },
    { n: "04", title: "Hand off", blurb: "Pixel-perfect specs, motion prototypes, a Notion doc your engineers will actually open. I stay on Slack for two weeks after." },
  ];
  return (
    <section className="process" data-screen-label="04 Process">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>04</span><span className="bar"></span><span>How it works</span>
        </div>
        <h2 className="section-title">
          A four-step process. <br/>
          <span className="muted">Boring on paper, rigorous in practice.</span>
        </h2>
      </div>
      <div className="process-track">
        {steps.map((s, i) => (
          <div key={s.n} className="step">
            <div className="step-head">
              <span className="step-num" style={{ color: accent }}>{s.n}</span>
              {i < steps.length - 1 && <span className="step-line"></span>}
            </div>
            <h3>{s.title}</h3>
            <p>{s.blurb}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- PRICING ----------
function Pricing({ accent }) {
  const tiers = [
    {
      n: "PKG/01",
      name: "Audit",
      price: "$4,800",
      cycle: "fixed · 5 days",
      blurb: "A full review of one product surface with prioritized fixes.",
      features: ["Up to 30 screens reviewed", "Heuristic write-up + Loom walkthrough", "10 prioritized mockups", "60-min handoff call"],
      cta: "Book audit",
    },
    {
      n: "PKG/02",
      name: "Sprint",
      price: "$22,000",
      cycle: "fixed · 4 weeks",
      blurb: "Ship one significant feature or surface, end-to-end.",
      features: ["Discovery + research", "Full IxD + visual design", "Motion prototype", "Engineering handoff doc", "Two weeks Slack support"],
      cta: "Reserve sprint",
      featured: true,
    },
    {
      n: "PKG/03",
      name: "Fractional",
      price: "$12k/mo",
      cycle: "monthly · 3-month min",
      blurb: "Embedded design lead, two days a week.",
      features: ["Hiring + interviewing", "Weekly design crit", "Roadmap + system work", "Anything else you need"],
      cta: "Start retainer",
    },
  ];
  return (
    <section id="pricing" className="pricing" data-screen-label="05 Pricing">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>05</span><span className="bar"></span><span>Engagement &amp; pricing</span>
        </div>
        <h2 className="section-title">
          Honest pricing. <em style={{ color: accent }}>No hourly games.</em>
        </h2>
      </div>
      <div className="pricing-grid">
        {tiers.map((t) => (
          <div key={t.n} className={`tier ${t.featured ? "tier-featured" : ""}`}>
            {t.featured && <div className="tier-tag" style={{ background: accent }}>MOST CHOSEN</div>}
            <div className="tier-meta">
              <span className="tier-n">{t.n}</span>
              <span className="tier-cycle">{t.cycle}</span>
            </div>
            <h3 className="tier-name">{t.name}</h3>
            <div className="tier-price" style={t.featured ? { color: accent } : {}}>{t.price}</div>
            <p className="tier-blurb">{t.blurb}</p>
            <ul className="tier-features">
              {t.features.map((f) => (
                <li key={f}><span className="tick" style={{ color: accent }}>✓</span>{f}</li>
              ))}
            </ul>
            <a href="#contact" className={`btn ${t.featured ? "btn-primary" : "btn-secondary"}`} style={t.featured ? { background: accent } : {}}>
              {t.cta} →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- PRESS / FEATURED IN ----------
function Press({ accent }) {
  const features = [
    { name: "Bloomberg Green", note: "Atlas of carbon flows — Aug 2024" },
    { name: "Fast Company", note: "Innovation by Design finalist — 2024" },
    { name: "It's Nice That", note: "Interview + studio visit — 2025" },
    { name: "The Webby Awards", note: "Winner, Financial Services — 2025" },
    { name: "Sidebar.io", note: "Featured five times" },
  ];
  return (
    <section className="press" data-screen-label="06 Press">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>06</span><span className="bar"></span><span>Recent press</span>
        </div>
      </div>
      <div className="press-list">
        {features.map((f, i) => (
          <div key={i} className="press-row">
            <span className="press-idx">{String(i+1).padStart(2,"0")}</span>
            <span className="press-name">{f.name}</span>
            <span className="press-note">{f.note}</span>
            <span className="press-arrow" style={{ color: accent }}>↗</span>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- FAQ ----------
function FAQ({ accent }) {
  const items = [
    { q: "Do you work with early-stage startups?", a: "Yes — about half my engagements are pre-Series A. I take a small number of these per year at reduced rates if the work is interesting and the team is real." },
    { q: "Can you embed with our existing design team?", a: "That's most of what I do. I plug in as a senior IC or fractional lead, run crit, and unblock specific surfaces. I work in your Figma, your Slack, your rituals." },
    { q: "What if we need engineering too?", a: "I work alongside two trusted dev shops and a handful of independent engineers. Happy to introduce or co-quote when it makes sense." },
    { q: "How do you handle NDAs?", a: "Standard mutual NDA, signed before the first call. Around half the work in my portfolio is unshowable publicly — happy to walk you through it privately." },
    { q: "What does ownership look like?", a: "You own everything I make for you, full stop. I keep the right to show approved work in my portfolio after launch." },
    { q: "Can you start next week?", a: "Sometimes. My booking horizon is usually 6–10 weeks out — get on a call early so we can hold a slot." },
  ];
  const [open, setOpen] = uS(0);
  return (
    <section id="faq" className="faq" data-screen-label="07 FAQ">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>07</span><span className="bar"></span><span>Common questions</span>
        </div>
        <h2 className="section-title">
          Everything you'd ask <em style={{ color: accent }}>on the call</em>.
        </h2>
      </div>
      <div className="faq-list">
        {items.map((it, i) => (
          <div key={i} className={`faq-item ${open === i ? "faq-open" : ""}`}>
            <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="faq-num" style={{ color: accent }}>0{i+1}</span>
              <span className="faq-text">{it.q}</span>
              <span className="faq-toggle" style={{ color: accent }}>{open === i ? "—" : "+"}</span>
            </button>
            <div className="faq-a"><p>{it.a}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- BIG CTA BANNER ----------
function CTABanner({ accent }) {
  return (
    <section className="cta-banner" data-screen-label="08 CTA">
      <div className="cta-bg-text" style={{ color: accent }}>LET'S MAKE</div>
      <div className="cta-inner">
        <div className="cta-eyebrow">
          <span className="dot" style={{ background: accent }}></span>
          <span>2 Q3 SLOTS LEFT · 2026</span>
        </div>
        <h2 className="cta-headline">
          Got something <em style={{ color: accent }}>worth shipping</em>?
        </h2>
        <p className="cta-sub">
          The first call is 45 minutes, costs nothing, and either ends with a brief in your inbox or an honest "I'm not the right fit."
        </p>
        <div className="cta-row">
          <a href="#contact" className="btn btn-primary btn-lg" style={{ background: accent }}>
            <span>Book the intro call</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </a>
          <a href="mailto:hello@mayaokafor.studio" className="btn btn-secondary btn-lg">hello@mayaokafor.studio</a>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { StatsMarquee, Services, Process, Pricing, Press, FAQ, CTABanner });


export { StatsMarquee, Services, Process, Pricing, Press, FAQ, CTABanner };
