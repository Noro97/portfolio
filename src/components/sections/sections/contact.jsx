'use client';

import { useEffect, useRef, useState } from 'react';

export function Contact({ accent }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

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
