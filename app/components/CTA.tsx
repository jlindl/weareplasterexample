'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
    const sectionRef = useRef<HTMLElement>(null);
    const btnRef = useRef<HTMLAnchorElement>(null);
    const magnetRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Curtain reveal
            gsap.from('.cta-content', {
                y: 80,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 70%',
                }
            });

            gsap.from('.cta-headline-line', {
                yPercent: 110,
                stagger: 0.12,
                duration: 1.1,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: '.cta-headline',
                    start: 'top 80%',
                }
            });

        }, sectionRef);

        // Magnetic button effect
        const btn = btnRef.current;
        const mag = magnetRef.current;
        if (!btn || !mag) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = mag.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const dx = e.clientX - centerX;
            const dy = e.clientY - centerY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const radius = 140;

            if (dist < radius) {
                const strength = (radius - dist) / radius;
                gsap.to(btn, {
                    x: dx * strength * 0.4,
                    y: dy * strength * 0.4,
                    duration: 0.4,
                    ease: 'power2.out',
                });
            } else {
                gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            ctx.revert();
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            id="contact"
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '15vh 5vw',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
                background: 'var(--bg-primary)',
            }}
        >
            {/* Background accent */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '80vw',
                height: '80vw',
                background: 'radial-gradient(ellipse, rgba(200, 241, 53, 0.05) 0%, transparent 60%)',
                pointerEvents: 'none',
            }} />

            {/* Top decoration line */}
            <div style={{
                width: '100%',
                height: 1,
                background: 'linear-gradient(to right, transparent, var(--accent-primary), transparent)',
                marginBottom: '8vh',
                opacity: 0.3,
            }} />

            <div className="cta-content" style={{ maxWidth: 900 }}>
                <div className="label" style={{ marginBottom: 32 }}>
                    Ready to make something brilliant?
                </div>

                {/* Giant headline */}
                <div className="cta-headline display-xl" style={{ marginBottom: '48px', lineHeight: 0.9 }}>
                    {["The only thing", "we don't do is", "first aid."].map((line, i) => (
                        <div key={i} className="text-reveal-line">
                            <span
                                className="cta-headline-line"
                                style={{
                                    display: 'inline-block',
                                    color: i === 2 ? 'var(--accent-primary)' : 'var(--text-primary)',
                                }}
                            >
                                {line}
                            </span>
                        </div>
                    ))}
                </div>

                <p className="body-lg" style={{ maxWidth: 520, margin: '0 auto 56px' }}>
                    For everything else—bold ideas, impossible deadlines, campaigns that actually work—we&apos;re your people.
                </p>

                {/* Magnetic CTA button */}
                <div ref={magnetRef} style={{ display: 'inline-block', marginBottom: 48 }}>
                    <a
                        ref={btnRef}
                        href="mailto:info@weareplaster.com"
                        className="btn-primary glow-lime"
                        style={{
                            fontSize: 15,
                            padding: '22px 52px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 14,
                        }}
                    >
                        Let&apos;s Talk Ideas
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                            <path d="M2 16L16 2M16 2H9M16 2V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </a>
                </div>

                {/* Contact details */}
                <div style={{ display: 'flex', gap: 40, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a
                        href="mailto:info@weareplaster.com"
                        style={{
                            color: 'var(--text-secondary)',
                            textDecoration: 'none',
                            fontSize: 14,
                            transition: 'color 0.2s ease',
                        }}
                        onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-primary)')}
                        onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)')}
                    >
                        info@weareplaster.com
                    </a>
                    <span style={{ color: 'var(--border)' }}>|</span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
                        101 Wells Rd, Totterdown, Bristol, BS4 2BS
                    </span>
                </div>
            </div>

            {/* Bottom line */}
            <div style={{
                width: '100%',
                height: 1,
                background: 'linear-gradient(to right, transparent, var(--accent-primary), transparent)',
                marginTop: '8vh',
                opacity: 0.3,
            }} />
        </section>
    );
}
