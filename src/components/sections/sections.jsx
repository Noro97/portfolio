'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
const useS = useState;
const useE = useEffect;
const useR = useRef;

function Nav({ accent }) {
  const [scrolled, setScrolled] = useS(false);
  useE(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <a href="#" className="nav-logo">
        <span className="logo-mark" style={{ background: accent }}></span>
        <span className="logo-text">Maya<span className="muted">.Okafor</span></span>
      </a>
      <div className="nav-links">
        <a href="#work">Work<span className="link-num">01</span></a>
        <a href="#about">About<span className="link-num">02</span></a>
        <a href="#contact">Contact<span className="link-num">03</span></a>
        <a href="#contact" className="nav-cta" style={{ borderColor: accent, color: accent }}>
          Let's talk →
        </a>
      </div>
    </nav>);

}

function SocialProof() {
  const clients = [
  { name: "LINEAR.WAVE", note: "Series B fintech" },
  { name: "▲ NORTHBOUND", note: "Climate startup" },
  { name: "SPOOL", note: "Y Combinator W24" },
  { name: "ATLAS DS", note: "Design system" },
  { name: "METHOD BANK", note: "Fintech rebrand" },
  { name: "COSMIC FM", note: "Podcast network" }];

  return (
    <section className="proof" data-screen-label="02 Social Proof">
      <div className="proof-label">
        <span className="tick">◇</span>
        <span>Trusted by teams at</span>
      </div>
      <div className="proof-row">
        {clients.map((c, i) =>
        <div key={i} className="proof-item">
            <div className="proof-name" style={{ fontFamily: "ui-monospace" }}>{c.name}</div>
            <div className="proof-note">{c.note}</div>
          </div>
        )}
      </div>
    </section>);

}

const PROJECTS = [
{
  n: "01",
  title: "Loom for Surgeons",
  client: "Helix Medical",
  year: "2025",
  tags: ["Product", "Healthcare", "0→1"],
  color: "#1a4d3e",
  accentColor: "#7fffc4",
  blurb: "Reimagining how surgical teams review case footage. Cut review time from 3 hours to 18 minutes.",
  pattern: "grid"
},
{
  n: "02",
  title: "The Quiet Ledger",
  client: "Linear.Wave",
  year: "2025",
  tags: ["Fintech", "Branding", "Motion"],
  color: "#2a1a4d",
  accentColor: "#c4a8ff",
  blurb: "A retail banking app that doesn't yell. Won Webby for Financial Services.",
  pattern: "rings"
},
{
  n: "03",
  title: "Fieldnote OS",
  client: "Fieldnote (YC)",
  year: "2024",
  tags: ["Tooling", "Desktop", "B2B"],
  color: "#4d3a1a",
  accentColor: "#ffd47f",
  blurb: "Note-taking for ethnographers. Now used by 14k researchers across 32 universities.",
  pattern: "lines"
},
{
  n: "04",
  title: "Northbound Atlas",
  client: "Northbound Climate",
  year: "2024",
  tags: ["Data viz", "Web", "Editorial"],
  color: "#1a3a4d",
  accentColor: "#7fcfff",
  blurb: "An open atlas of global carbon flows. Featured in Bloomberg Green.",
  pattern: "topo"
},
{
  n: "05",
  title: "Spool",
  client: "Personal",
  year: "2023",
  tags: ["iOS", "Indie", "Self-funded"],
  color: "#4d1a3a",
  accentColor: "#ff7fbf",
  blurb: "A film-photo journal app. 60k installs, no marketing budget.",
  pattern: "dots"
},
{
  n: "06",
  title: "Atelier Six identity",
  client: "Atelier Six",
  year: "2023",
  tags: ["Identity", "Print", "Web"],
  color: "#2a2a2a",
  accentColor: "#f5efe6",
  blurb: "Wordmark, motion system, and 320-page monograph for a Brooklyn design studio.",
  pattern: "type"
}];


function ProjectPattern({ kind, color, accentColor }) {
  if (kind === "grid") {
    const cells = [];
    for (let i = 0; i < 80; i++) cells.push(i);
    return (
      <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice">
        <rect width="200" height="140" fill={color} />
        {cells.map((i) => {
          const x = i % 10 * 20;
          const y = Math.floor(i / 10) * 20;
          const on = i * 7 % 11 < 4;
          return <rect key={i} x={x + 2} y={y + 2} width="16" height="16" fill={on ? accentColor : "transparent"} opacity={on ? 0.6 : 0} />;
        })}
      </svg>);

  }
  if (kind === "rings") {
    return (
      <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice">
        <rect width="200" height="140" fill={color} />
        {[10, 30, 50, 70, 90, 110].map((r) =>
        <circle key={r} cx="100" cy="70" r={r} fill="none" stroke={accentColor} strokeWidth="0.8" opacity="0.6" />
        )}
      </svg>);

  }
  if (kind === "lines") {
    return (
      <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice">
        <rect width="200" height="140" fill={color} />
        {Array.from({ length: 28 }).map((_, i) =>
        <line key={i} x1="0" y1={i * 5} x2="200" y2={i * 5 + (i % 3 === 0 ? 8 : 2)} stroke={accentColor} strokeWidth="0.6" opacity={0.3 + i % 4 * 0.15} />
        )}
      </svg>);

  }
  if (kind === "topo") {
    return (
      <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice">
        <rect width="200" height="140" fill={color} />
        {Array.from({ length: 8 }).map((_, i) =>
        <path key={i} d={`M0 ${30 + i * 12} Q 50 ${20 + i * 12 + Math.sin(i) * 8}, 100 ${35 + i * 12} T 200 ${28 + i * 12}`} fill="none" stroke={accentColor} strokeWidth="0.7" opacity="0.5" />
        )}
      </svg>);

  }
  if (kind === "dots") {
    return (
      <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice">
        <rect width="200" height="140" fill={color} />
        {Array.from({ length: 200 }).map((_, i) => {
          const x = i % 20 * 10 + 5;
          const y = Math.floor(i / 20) * 14 + 7;
          const r = 0.5 + i * 3 % 7 * 0.4;
          return <circle key={i} cx={x} cy={y} r={r} fill={accentColor} opacity="0.7" />;
        })}
      </svg>);

  }
  if (kind === "type") {
    return (
      <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice">
        <rect width="200" height="140" fill={color} />
        <text x="100" y="92" textAnchor="middle" fontFamily="Instrument Serif, serif" fontSize="76" fill={accentColor} fontStyle="italic">A6</text>
      </svg>);

  }
  return null;
}

function ProjectCard({ p, accent, onHover }) {
  const ref = useR(null);
  const [hover, setHover] = useS(false);
  const [parallax, setParallax] = useS({ x: 0, y: 0 });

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

function Gallery({ accent }) {
  return (
    <section id="work" className="gallery" data-screen-label="03 Gallery">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>03</span>
          <span className="bar"></span>
          <span>Selected work</span>
        </div>
        <h2 className="section-title">
          Six projects I'm <em style={{ color: accent }}>proud of</em>.
          <br />
          <span className="muted">Twelve more on request.</span>
        </h2>
      </div>
      <div className="grid">
        {PROJECTS.map((p) => <ProjectCard key={p.n} p={p} accent={accent} />)}
      </div>
    </section>);

}

const TESTIMONIALS = [
{
  quote: "Maya is the rare designer who can hold a 5-year vision and a 12px spacing argument in the same breath. She made our team better by being on it.",
  name: "Priya Ramaswamy",
  role: "VP Design, Linear.Wave",
  avatar: "PR",
  color: "#c4a8ff"
},
{
  quote: "We hired her for two weeks of consulting. Three quarters later we finally let her go to her next thing. Worth every dollar and then some.",
  name: "Tomás Reyes",
  role: "Co-founder, Fieldnote",
  avatar: "TR",
  color: "#ffd47f"
},
{
  quote: "She redesigned the most regulated surface in our product without a single compliance ticket. I still don't know how. I've stopped asking.",
  name: "Dr. Anika Bell",
  role: "CPO, Helix Medical",
  avatar: "AB",
  color: "#7fffc4"
}];


function About({ accent }) {
  const [idx, setIdx] = useS(0);
  const [dragX, setDragX] = useS(0);
  const dragRef = useR({ active: false, startX: 0 });

  useE(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % TESTIMONIALS.length), 7000);
    return () => clearInterval(id);
  }, []);

  function onDown(e) {
    dragRef.current.active = true;
    dragRef.current.startX = e.clientX || e.touches[0].clientX;
  }
  function onMove(e) {
    if (!dragRef.current.active) return;
    const x = (e.clientX || e.touches && e.touches[0].clientX) - dragRef.current.startX;
    setDragX(x);
  }
  function onUp() {
    if (!dragRef.current.active) return;
    if (dragX < -60) setIdx((i) => (i + 1) % TESTIMONIALS.length);else
    if (dragX > 60) setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    dragRef.current.active = false;
    setDragX(0);
  }

  return (
    <section id="about" className="about" data-screen-label="04 About">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>04</span>
          <span className="bar"></span>
          <span>About / words from collaborators</span>
        </div>
      </div>
      <div className="about-grid">
        <div className="bio">
          <div className="bio-portrait">
            <div className="portrait-frame" style={{ borderColor: accent }}>
              <div className="portrait-stripes">
                <span>portrait</span>
                <span className="muted">drop a 4:5 image here</span>
              </div>
              <div className="portrait-tag" style={{ background: accent }}>MO — 2026</div>
            </div>
          </div>
          <div className="bio-text">
            <p className="bio-lead">
              I started as a print designer in Lagos, took a long detour through
              motion at a New York studio, and landed in product because I
              liked when things <em>responded back</em>.
            </p>
            <p>
              Today I work with two or three teams a year — usually founders
              with a real engineering bench and a problem worth solving twice.
              I do the work end-to-end: research, IA, IxD, visual, and the
              motion grammar that ties it together.
            </p>
            <ul className="bio-list">
              <li><span>Currently</span><span>Independent — booking May 2026</span></li>
              <li><span>Previously</span><span>Atelier Six, Frog, Pentagram (intern)</span></li>
              <li><span>Tools</span><span>Figma, Origami, After Effects, Cursor</span></li>
              <li><span>Speaks at</span><span>Config, Awwwards Conf, IxDA</span></li>
            </ul>
          </div>
        </div>

        <div
          className="testimonials"
          onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onMouseLeave={onUp}
          onTouchStart={onDown} onTouchMove={onMove} onTouchEnd={onUp}>
          
          <div className="t-counter">
            <span style={{ color: accent }}>{String(idx + 1).padStart(2, "0")}</span>
            <span className="muted">/ {String(TESTIMONIALS.length).padStart(2, "0")}</span>
          </div>
          <div className="t-quote-mark" style={{ color: accent }}>“</div>
          <div className="t-stage">
            {TESTIMONIALS.map((t, i) => {
              const offset = i - idx;
              return (
                <blockquote
                  key={i}
                  className="t-card"
                  style={{
                    transform: `translateX(calc(${offset * 100}% + ${offset === 0 ? dragX : 0}px))`,
                    opacity: offset === 0 ? 1 : 0.0,
                    pointerEvents: offset === 0 ? "auto" : "none"
                  }}>
                  
                  <p>{t.quote}</p>
                  <footer>
                    <div className="t-avatar" style={{ background: t.color, color: "#1a1a1a" }}>{t.avatar}</div>
                    <div>
                      <div className="t-name">{t.name}</div>
                      <div className="t-role">{t.role}</div>
                    </div>
                  </footer>
                </blockquote>);

            })}
          </div>
          <div className="t-controls">
            <button onClick={() => setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} aria-label="Previous">←</button>
            <div className="t-dots">
              {TESTIMONIALS.map((_, i) =>
              <button key={i} onClick={() => setIdx(i)} className={i === idx ? "active" : ""} style={i === idx ? { background: accent } : {}} />
              )}
            </div>
            <button onClick={() => setIdx((i) => (i + 1) % TESTIMONIALS.length)} aria-label="Next">→</button>
          </div>
        </div>
      </div>
    </section>);

}

function Contact({ accent }) {
  const [form, setForm] = useS({ name: "", email: "", message: "" });
  const [touched, setTouched] = useS({});
  const [sent, setSent] = useS(false);
  const [sending, setSending] = useS(false);
  const timerRef = useR(null);

  useE(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const errors = {
    name: form.name.trim().length < 2 ? "Tell me what to call you" : "",
    email: !/^\S+@\S+\.\S+$/.test(form.email) ? "Need a valid email" : "",
    message: form.message.trim().length < 10 ? "A line or two — what are you working on?" : ""
  };
  const valid = !errors.name && !errors.email && !errors.message;

  function submit(e) {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (!valid) return;
    setSending(true);
    timerRef.current = setTimeout(() => { setSending(false); setSent(true); }, 900);
  }

  if (sent) {
    return (
      <section id="contact" className="contact" data-screen-label="05 Contact">
        <div className="contact-sent">
          <div className="sent-mark" style={{ color: accent }}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path d="M8 24l12 12 20-24" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
          <h2>Message in the queue.</h2>
          <p>I read every note personally. Expect a reply within two working days — usually faster.</p>
          <button onClick={() => {setSent(false);setForm({ name: "", email: "", message: "" });setTouched({});}} className="btn btn-secondary">
            Send another
          </button>
        </div>
      </section>);

  }

  return (
    <section id="contact" className="contact" data-screen-label="05 Contact">
      <div className="contact-grid">
        <div className="contact-left">
          <div className="section-eyebrow">
            <span>05</span>
            <span className="bar"></span>
            <span>Start something</span>
          </div>
          <h2 className="section-title">
            Got a project worth <em style={{ color: accent }}>doing right</em>?
          </h2>
          <p className="contact-blurb">
            Brief engagements from two weeks. Fractional design lead from
            three months. I reply to every inquiry — even the ones I have
            to say no to.
          </p>
          <div className="contact-direct">
            <div>
              <span className="muted">Or skip the form</span>
              <a href="mailto:hello@mayaokafor.studio">hello@mayaokafor.studio</a>
            </div>
            <div>
              <span className="muted">PGP / receipts</span>
              <a href="#">key 0xA4F2…91C</a>
            </div>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit} noValidate>
          <div className={`field ${touched.name && errors.name ? "field-err" : ""}`}>
            <label>01 / Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              onBlur={() => setTouched({ ...touched, name: true })}
              placeholder="Your name or your team's" />
            
            {touched.name && errors.name && <span className="err">{errors.name}</span>}
          </div>
          <div className={`field ${touched.email && errors.email ? "field-err" : ""}`}>
            <label>02 / Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              onBlur={() => setTouched({ ...touched, email: true })}
              placeholder="you@company.com" />
            
            {touched.email && errors.email && <span className="err">{errors.email}</span>}
          </div>
          <div className={`field ${touched.message && errors.message ? "field-err" : ""}`}>
            <label>03 / What are you building</label>
            <textarea
              rows="5"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              onBlur={() => setTouched({ ...touched, message: true })}
              placeholder="A sentence on the team, the surface, and the timeline." />
            
            {touched.message && errors.message && <span className="err">{errors.message}</span>}
          </div>
          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={sending}
            style={{ background: accent }}>
            
            <span>{sending ? "Sending…" : "Send the brief"}</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </form>
      </div>
    </section>);

}

function Footer({ accent }) {
  const [email, setEmail] = useS("");
  const [subbed, setSubbed] = useS(false);
  function sub(e) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    setSubbed(true);
  }
  return (
    <footer className="footer" data-screen-label="06 Footer">
      <div className="footer-top">
        <div className="footer-mark">
          <span className="mark-glyph" style={{ color: accent }}>*</span>
          <span>Made in Brooklyn. Hosted on a server I can see from my window.</span>
        </div>
      </div>
      <div className="footer-grid">
        <div className="footer-col">
          <div className="muted">Elsewhere</div>
          <ul>
            <li><a href="#">Are.na <span>↗</span></a></li>
            <li><a href="#">Read.cv <span>↗</span></a></li>
            <li><a href="#">GitHub <span>↗</span></a></li>
            <li><a href="#">LinkedIn <span>↗</span></a></li>
          </ul>
        </div>
        <div className="footer-col">
          <div className="muted">Reading list</div>
          <ul>
            <li><a href="#">Field notes (monthly)</a></li>
            <li><a href="#">Talks &amp; writing</a></li>
            <li><a href="#">Now page</a></li>
            <li><a href="#">Colophon</a></li>
          </ul>
        </div>
        <div className="footer-col footer-news">
          <div className="muted">A letter, every other Sunday.</div>
          {!subbed ?
          <form onSubmit={sub} className="news-form">
              <input
              type="email"
              placeholder="you@somewhere.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)} />
            
              <button type="submit" style={{ color: accent }}>Subscribe →</button>
            </form> :

          <div className="news-thanks" style={{ color: accent }}>
              ✓ You're in. Check your inbox for the latest issue.
            </div>
          }
          <div className="news-meta">
            <span>1,847 readers</span>
            <span className="dot-sep">·</span>
            <span>No spam, ever</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-big">MAYA<span style={{ color: accent }}>·</span>OKAFOR</div>
        <div className="footer-fine">
          <span>© 2018–2026</span>
          <span className="dot-sep">·</span>
          <span>All work shown with permission</span>
          <span className="dot-sep">·</span>
          <span>v04.2.1</span>
        </div>
      </div>
    </footer>);

}

export { Nav, SocialProof, ProjectPattern, ProjectCard, Gallery, About, Contact, Footer, PROJECTS, TESTIMONIALS };
