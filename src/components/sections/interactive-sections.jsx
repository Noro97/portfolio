'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
const yS = useState;
const yE = useEffect;
const yR = useRef;

// ---------- BRIEF ASSISTANT (AI Prompt Box style) ----------
function BriefAssistant({ accent }) {
  const [text, setText] = yS("");
  const [submitted, setSubmitted] = yS(false);
  const suggestions = [
    "Marketing site for a B2B SaaS",
    "Mobile app onboarding flow",
    "Brand identity for a podcast",
    "Dashboard redesign",
  ];
  const handleSubmit = () => {
    if (!text.trim()) return;
    setSubmitted(true);
  };
  const reset = () => { setSubmitted(false); setText(""); };

  return (
    <section className="brief" data-screen-label="Brief assistant">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>◐</span><span className="bar"></span><span>Brief assistant — beta</span>
        </div>
        <h2 className="section-title">
          Tell me about it. <em style={{ color: accent }}>I'll estimate.</em>
        </h2>
      </div>
      <div className="brief-card" style={{ borderColor: submitted ? accent : "var(--line)" }}>
        {!submitted ? (
          <>
            <div className="brief-input-row">
              <textarea
                className="brief-input"
                placeholder="A two-sentence description of what you're building…"
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={3}
              />
            </div>
            <div className="brief-suggestions">
              {suggestions.map((s, i) => (
                <button key={i} className="brief-chip" onClick={() => setText(s)}>
                  {s}
                </button>
              ))}
            </div>
            <div className="brief-actions">
              <div className="brief-tools">
                <button className="brief-tool" title="Attach"><span>+</span></button>
                <button className="brief-tool" title="Voice"><span>◉</span></button>
                <button className="brief-tool" title="Reference"><span>↗</span></button>
              </div>
              <button
                className="brief-submit"
                style={{ background: accent }}
                onClick={handleSubmit}
                disabled={!text.trim()}
              >
                Estimate <span>→</span>
              </button>
            </div>
          </>
        ) : (
          <div className="brief-result">
            <div className="brief-thinking">
              <span className="brief-dot" style={{ background: accent }}></span>
              <span className="brief-dot" style={{ background: accent, animationDelay: "0.2s" }}></span>
              <span className="brief-dot" style={{ background: accent, animationDelay: "0.4s" }}></span>
              <span className="brief-thinking-label">Thinking…</span>
            </div>
            <div className="brief-output">
              <div className="brief-output-row">
                <span className="brief-output-key">Scope</span>
                <span className="brief-output-val">Mid — 2 surfaces, ~12 screens</span>
              </div>
              <div className="brief-output-row">
                <span className="brief-output-key">Timeline</span>
                <span className="brief-output-val">6 weeks, starting Q3</span>
              </div>
              <div className="brief-output-row">
                <span className="brief-output-key">Range</span>
                <span className="brief-output-val" style={{ color: accent, fontFamily: "var(--serif)", fontSize: "22px" }}>
                  $32k — $48k
                </span>
              </div>
              <div className="brief-output-row">
                <span className="brief-output-key">Confidence</span>
                <span className="brief-output-val">Medium · I'd want a 30-min call to tighten this</span>
              </div>
            </div>
            <div className="brief-result-actions">
              <button className="brief-link" onClick={reset}>← New estimate</button>
              <button className="brief-cta" style={{ background: accent }}>Book the call →</button>
            </div>
          </div>
        )}
      </div>
      <p className="brief-disclaimer">Not a real AI — just a thoughtful estimator. The number's still based on the brief, though.</p>
    </section>
  );
}

// ---------- AGENT PLAN (animated checklist) ----------
function AgentPlan({ accent }) {
  const [activeStep, setActiveStep] = yS(0);
  const steps = [
    { title: "You send a brief", note: "A Slack message, an email, a Loom — whatever's easiest" },
    { title: "I reply within 24h", note: "With clarifying questions and a rough timeline" },
    { title: "30-minute scoping call", note: "We talk goals, constraints, success metrics" },
    { title: "Fixed-price proposal", note: "Phases, deliverables, milestones — no hourly rates" },
    { title: "Kick off in 1–2 weeks", note: "Shared Linear board, weekly Looms, daily availability" },
    { title: "Ship together", note: "I stay through implementation review and v1.1" },
  ];
  yE(() => {
    const t = setInterval(() => setActiveStep(s => (s + 1) % steps.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="agent-plan" data-screen-label="What happens next">
      <div className="agent-plan-inner">
        <div className="agent-plan-side">
          <div className="section-eyebrow">
            <span>◈</span><span className="bar"></span><span>What happens next</span>
          </div>
          <h2 className="section-title">
            Six steps from <em style={{ color: accent }}>"hey"</em><br/>to ship.
          </h2>
          <p className="agent-plan-blurb">
            No mystery, no theatrical onboarding. The whole engagement runs on this loop.
          </p>
        </div>
        <div className="agent-plan-list">
          {steps.map((s, i) => (
            <div
              key={i}
              className={`ap-step ${i === activeStep ? "active" : ""} ${i < activeStep ? "done" : ""}`}
              onClick={() => setActiveStep(i)}
            >
              <div className="ap-check" style={i <= activeStep ? { background: accent, borderColor: accent } : {}}>
                {i < activeStep ? "✓" : i === activeStep ? "●" : i + 1}
              </div>
              <div className="ap-line" style={i < activeStep ? { background: accent } : {}}></div>
              <div className="ap-body">
                <h3>{s.title}</h3>
                <p>{s.note}</p>
              </div>
              <div className="ap-time">{i === activeStep ? "now" : i < activeStep ? "done" : `+${i}`}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- COMMAND PALETTE (⌘K) ----------
function CommandPalette({ accent }) {
  const [open, setOpen] = yS(false);
  const [query, setQuery] = yS("");
  const [selected, setSelected] = yS(0);
  const inputRef = yR(null);

  const items = [
    { kind: "Page", label: "Selected work", hint: "Gallery", action: "Scroll to gallery" },
    { kind: "Page", label: "About Maya", hint: "About", action: "Scroll to about" },
    { kind: "Page", label: "Pricing", hint: "Pricing", action: "Scroll to pricing" },
    { kind: "Page", label: "Show reel", hint: "Video", action: "Play reel" },
    { kind: "Action", label: "Email Maya", hint: "Contact", action: "mailto:" },
    { kind: "Action", label: "Book a call", hint: "Calendar", action: "Open Cal.com" },
    { kind: "Action", label: "Download CV (PDF)", hint: "File · 240kb", action: "Download" },
    { kind: "Theme", label: "Toggle dark mode", hint: "Theme", action: "Toggle" },
    { kind: "Theme", label: "Cycle accent color", hint: "Theme", action: "Cycle" },
    { kind: "Social", label: "Twitter / X", hint: "@mayaokafor", action: "Open" },
    { kind: "Social", label: "Read the journal", hint: "Writing", action: "Scroll" },
  ];
  const filtered = query
    ? items.filter(i => (i.label + " " + i.kind + " " + i.hint).toLowerCase().includes(query.toLowerCase()))
    : items;

  yE(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(v => !v);
        return;
      }
      if (e.key === "Escape") { setOpen(false); return; }
      if (!open) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((s) => Math.min(filtered.length - 1, s + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((s) => Math.max(0, s - 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered.length]);

  yE(() => { if (open) setTimeout(() => inputRef.current?.focus(), 30); }, [open]);
  yE(() => { setSelected(0); }, [query]);

  if (!open) {
    return (
      <button className="cmdk-trigger" onClick={() => setOpen(true)}>
        <span className="cmdk-trigger-icon">⌘</span>
        <span>Search · K</span>
        <span className="cmdk-trigger-kbd">⌘K</span>
      </button>
    );
  }

  return (
    <div className="cmdk-overlay" onClick={() => setOpen(false)}>
      <div className="cmdk-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cmdk-header">
          <span style={{ color: accent }}>◇</span>
          <input
            ref={inputRef}
            className="cmdk-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the studio…"
          />
          <span className="cmdk-esc">ESC</span>
        </div>
        <div className="cmdk-list">
          {filtered.length === 0 && <div className="cmdk-empty">No results for "{query}"</div>}
          {filtered.map((it, i) => (
            <div
              key={i}
              className={`cmdk-item ${i === selected ? "selected" : ""}`}
              onMouseEnter={() => setSelected(i)}
              style={i === selected ? { background: `color-mix(in oklab, ${accent} 14%, transparent)` } : {}}
            >
              <span className="cmdk-kind" style={{ color: accent }}>{it.kind}</span>
              <span className="cmdk-label">{it.label}</span>
              <span className="cmdk-hint">{it.hint}</span>
              <span className="cmdk-arrow">↵</span>
            </div>
          ))}
        </div>
        <div className="cmdk-footer">
          <span><kbd>↑↓</kbd> navigate</span>
          <span><kbd>↵</kbd> select</span>
          <span><kbd>esc</kbd> close</span>
          <span className="cmdk-spacer"></span>
          <span style={{ color: accent }}>● open to commands</span>
        </div>
      </div>
    </div>
  );
}

// ---------- MESSAGE DOCK (floating contact) ----------
function MessageDock({ accent }) {
  const [open, setOpen] = yS(false);
  const channels = [
    { label: "Email", value: "maya@studio.so", icon: "✉" },
    { label: "Calendar", value: "cal.com/maya", icon: "◷" },
    { label: "Twitter", value: "@mayaokafor", icon: "𝕏" },
    { label: "Read.cv", value: "read.cv/maya", icon: "▤" },
    { label: "Signal", value: "+1 ••• ••• 4421", icon: "▽" },
  ];
  return (
    <div className="msg-dock-wrap">
      {open && (
        <div className="msg-dock-panel">
          <div className="msg-dock-head">
            <span>Quick contact</span>
            <button onClick={() => setOpen(false)}>✕</button>
          </div>
          {channels.map((c, i) => (
            <button key={i} className="msg-dock-row">
              <span className="msg-dock-icon" style={{ color: accent, borderColor: accent }}>{c.icon}</span>
              <span className="msg-dock-label">
                <span className="msg-dock-key">{c.label}</span>
                <span className="msg-dock-val">{c.value}</span>
              </span>
              <span className="msg-dock-copy">Copy</span>
            </button>
          ))}
          <div className="msg-dock-foot">
            <span className="msg-dock-status">
              <span className="msg-dock-pulse" style={{ background: accent }}></span>
              Replying within 4h today
            </span>
          </div>
        </div>
      )}
      <button
        className={`msg-dock-fab ${open ? "open" : ""}`}
        style={{ background: accent }}
        onClick={() => setOpen(v => !v)}
      >
        {open ? "✕" : "✉"}
      </button>
    </div>
  );
}

// ---------- ANIMATED INPUT (Newsletter / sub) ----------
function AnimatedSub({ accent }) {
  const [val, setVal] = yS("");
  const [submitted, setSubmitted] = yS(false);
  const placeholders = [
    "you@studio.com",
    "founder@startup.io",
    "creative@agency.co",
    "hi@yourname.com",
  ];
  const [phIdx, setPhIdx] = yS(0);
  yE(() => {
    if (val) return;
    const t = setInterval(() => setPhIdx(i => (i + 1) % placeholders.length), 2400);
    return () => clearInterval(t);
  }, [val]);
  return (
    <section className="anim-sub" data-screen-label="Subscribe">
      <div className="anim-sub-inner">
        <div className="anim-sub-eyebrow">
          <span style={{ background: accent }} className="anim-sub-pulse"></span>
          <span>FIELD NOTES — A LETTER, ONCE A MONTH</span>
        </div>
        <h2 className="anim-sub-title">
          Notes from the studio,<br/>
          <em style={{ color: accent }}>delivered slowly.</em>
        </h2>
        <div className="anim-sub-form">
          <div className="anim-sub-input-wrap" style={{ borderColor: submitted ? accent : "var(--line)" }}>
            {!val && (
              <div className="anim-sub-placeholder" key={phIdx}>
                {placeholders[phIdx]}
              </div>
            )}
            <input
              type="email"
              value={val}
              onChange={(e) => setVal(e.target.value)}
              className="anim-sub-input"
            />
          </div>
          <button
            className="anim-sub-submit"
            style={{ background: accent }}
            onClick={() => val && setSubmitted(true)}
          >
            {submitted ? "Subscribed ✓" : "Subscribe →"}
          </button>
        </div>
        <p className="anim-sub-note">2,400+ subscribers · Unsubscribe in one click · Last issue: <a href="#">Apr 14, "Why I stopped charging hourly"</a></p>
      </div>
    </section>
  );
}

export { BriefAssistant, AgentPlan, CommandPalette, MessageDock, AnimatedSub };
