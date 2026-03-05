'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.nav-item', {
        y: -20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 2.4,
      });
    }, navRef);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '20px 5vw',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'all 0.4s ease',
        background: scrolled
          ? 'rgba(10,10,10,0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      {/* LOGO */}
      <div className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: 36,
          height: 36,
          background: 'var(--accent-primary)',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: 20,
            color: 'var(--bg-primary)',
            lineHeight: 1,
          }}>P</span>
        </div>
        <span style={{
          fontFamily: 'var(--font-body)',
          fontWeight: 700,
          fontSize: 16,
          color: 'var(--text-primary)',
          letterSpacing: '0.02em',
        }}>PLASTER</span>
      </div>

      {/* NAV LINKS */}
      <div
        className="nav-item"
        style={{
          display: 'flex',
          gap: '40px',
          alignItems: 'center',
        }}
      >
        {['Work', 'Services', 'About', 'Careers'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              color: 'var(--text-secondary)',
              textDecoration: 'none',
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
          >
            {item}
          </a>
        ))}
      </div>

      {/* CTA */}
      <a
        href="#contact"
        className="nav-item btn-primary"
        style={{ padding: '12px 28px', fontSize: 12 }}
      >
        Let&apos;s Talk
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M1 11L11 1M11 1H5M11 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </a>
    </nav>
  );
}
