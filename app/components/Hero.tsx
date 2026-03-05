'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const sectionRef = useRef<HTMLElement>(null);
    const headlineRef = useRef<HTMLDivElement>(null);
    const subRef = useRef<HTMLDivElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // --- Intro animation (runs after loader) ---
            const tl = gsap.timeline({ delay: 0.2 });

            tl.from('.hero-line-inner', {
                yPercent: 110,
                duration: 1.1,
                ease: 'power4.out',
                stagger: 0.12,
            })
                .from(subRef.current, { opacity: 0, y: 20, duration: 0.7, ease: 'power2.out' }, '-=0.4')
                .from(ctaRef.current, { opacity: 0, y: 20, duration: 0.7, ease: 'power2.out' }, '-=0.4')
                .from(scrollRef.current, { opacity: 0, y: 10, duration: 0.5 }, '-=0.2');

            // --- Scroll-out parallax ---
            gsap.to(headlineRef.current, {
                y: '-15vh',
                opacity: 0,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1,
                }
            });

            gsap.to(bgRef.current, {
                scale: 1.08,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1.5,
                }
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="hero"
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '0 5vw 8vh',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Animated background grid */}
            <div
                ref={bgRef}
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `
            linear-gradient(rgba(200, 241, 53, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200, 241, 53, 0.04) 1px, transparent 1px)
          `,
                    backgroundSize: '80px 80px',
                    transformOrigin: 'center center',
                }}
            />

            {/* Radial glow */}
            <div style={{
                position: 'absolute',
                bottom: '-20%',
                left: '10%',
                width: '70vw',
                height: '70vw',
                background: 'radial-gradient(ellipse, rgba(200, 241, 53, 0.07) 0%, transparent 65%)',
                pointerEvents: 'none',
            }} />

            {/* Top eyebrow label */}
            <div style={{
                position: 'absolute',
                top: '50%',
                right: '5vw',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: 8,
            }}>
                <span className="label">Est. 2001 · Bristol, UK</span>
                <div style={{ width: 1, height: 80, background: 'rgba(200,241,53,0.3)' }} />
            </div>

            {/* Main content */}
            <div ref={headlineRef}>
                {/* Big eyebrow */}
                <div className="label" style={{ marginBottom: '24px' }}>
                    Integrated Communications Agency
                </div>

                {/* Giant display text */}
                <div className="display-xl" style={{ maxWidth: '95vw' }}>
                    {['WE ARE', 'PLASTER'].map((word, i) => (
                        <div key={i} className="text-reveal-line">
                            <span
                                className="hero-line-inner"
                                style={{
                                    display: 'inline-block',
                                    color: i === 1 ? 'var(--accent-primary)' : 'var(--text-primary)',
                                }}
                            >
                                {word}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Subtitle row */}
                <div
                    ref={subRef}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '32px',
                        marginTop: '32px',
                        flexWrap: 'wrap',
                    }}
                >
                    <p className="body-lg" style={{ maxWidth: '520px' }}>
                        An integrated communications agency specialising in<br />
                        <strong style={{ color: 'var(--text-primary)' }}>Tech, Culture &amp; Community</strong>.
                        Eclectic swans, paddling furiously.
                    </p>
                    <div className="divider" style={{ width: 1, height: 60, background: 'var(--border)' }} />
                    <div>
                        <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-primary)' }}>20+</div>
                        <div className="body-sm">Years of delivering<br />the impossible.</div>
                    </div>
                    <div>
                        <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-primary)' }}>100s</div>
                        <div className="body-sm">Of brands that<br />trusted us.</div>
                    </div>
                </div>

                {/* CTA row */}
                <div ref={ctaRef} style={{ display: 'flex', gap: 16, marginTop: '40px', flexWrap: 'wrap' }}>
                    <a href="#contact" className="btn-primary">
                        Let&apos;s Talk Ideas
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M1 13L13 1M13 1H7M13 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </a>
                    <a href="#work" className="btn-outline">
                        See Our Work
                    </a>
                </div>
            </div>

            {/* Scroll indicator */}
            <div
                ref={scrollRef}
                style={{
                    position: 'absolute',
                    bottom: '3vh',
                    left: '5vw',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    opacity: 0.4,
                }}
            >
                <div style={{
                    width: 24,
                    height: 36,
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: 12,
                    display: 'flex',
                    justifyContent: 'center',
                    paddingTop: 6,
                }}>
                    <div style={{
                        width: 2,
                        height: 8,
                        background: 'var(--accent-primary)',
                        borderRadius: 1,
                        animation: 'scrollDot 1.8s ease-in-out infinite',
                    }} />
                </div>
                <span style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                    Scroll
                </span>
            </div>

            <style>{`
        @keyframes scrollDot {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.3; }
        }
      `}</style>
        </section>
    );
}
