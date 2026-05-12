'use client';

import { useEffect, useState } from 'react';

export function Nav({ accent }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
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
