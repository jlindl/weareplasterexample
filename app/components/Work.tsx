'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const clients = [
    'BBC', 'Sky', 'Hewlett Packard', 'Aardman', 'Visit Bristol', 'Science Museum',
    'Sustrans', 'Blooie', 'SXSW', 'Ashton Gate', 'Bristol Sport', 'Watershed',
];

const works = [
    {
        title: 'HPE x AI Campaign',
        category: 'Technology / B2B',
        year: '2024',
        result: '+340% earned media reach',
        bg: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)',
        accent: '#4d6eff',
    },
    {
        title: 'Bristol x Culture',
        category: 'Culture / Events',
        year: '2023',
        result: '2.1M social impressions',
        bg: 'linear-gradient(135deg, #0f0f0f 0%, #1a2e1a 100%)',
        accent: '#c8f135',
    },
    {
        title: 'Sustrans Rebrand',
        category: 'Community / Purpose',
        year: '2023',
        result: 'National press coverage',
        bg: 'linear-gradient(135deg, #0a0a0a 0%, #2e1a0a 100%)',
        accent: '#ff8b3d',
    },
    {
        title: 'SXSW London Launch',
        category: 'Technology / Culture',
        year: '2024',
        result: '180+ media placements',
        bg: 'linear-gradient(135deg, #0a0a0a 0%, #2e0a1a 100%)',
        accent: '#ff3d3d',
    },
];

export default function Work() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Headline reveal
            gsap.from('.work-headline-inner', {
                yPercent: 110,
                stagger: 0.1,
                duration: 0.9,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: '.work-headline',
                    start: 'top 80%',
                },
            });

            // Card stagger
            gsap.from('.work-card', {
                y: 60,
                opacity: 0,
                stagger: 0.12,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.work-grid',
                    start: 'top 75%',
                },
            });

            // Client marquee - duplicate for infinite
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="work"
            style={{
                padding: '15vh 5vw',
                background: 'var(--bg-primary)',
            }}
        >
            {/* Section header */}
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    marginBottom: '8vh',
                    flexWrap: 'wrap',
                    gap: 24,
                }}
            >
                <div className="work-headline">
                    <div className="label" style={{ marginBottom: 16 }}>Selected Work</div>
                    <div className="display-lg">
                        {['Results', 'That', 'Talk.'].map((w, i) => (
                            <div key={i} className="text-reveal-line">
                                <span
                                    className="work-headline-inner"
                                    style={{
                                        display: 'inline-block',
                                        color: i === 2 ? 'var(--accent-primary)' : 'var(--text-primary)',
                                    }}
                                >
                                    {w}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
                <a href="#" className="btn-outline" style={{ marginBottom: 12 }}>
                    View All Work
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M1 11L11 1M11 1H5M11 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </a>
            </div>

            {/* Work grid */}
            <div
                className="work-grid"
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 480px), 1fr))',
                    gap: '24px',
                }}
            >
                {works.map((w, i) => (
                    <div
                        key={i}
                        className="work-card"
                        style={{
                            background: w.bg,
                            border: `1px solid ${w.accent}22`,
                            borderRadius: 24,
                            padding: '48px',
                            cursor: 'pointer',
                            transition: 'transform 0.4s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s ease',
                            position: 'relative',
                            overflow: 'hidden',
                            minHeight: 280,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                        }}
                        onMouseEnter={e => {
                            const el = e.currentTarget as HTMLElement;
                            el.style.transform = 'translateY(-6px)';
                            el.style.boxShadow = `0 20px 60px ${w.accent}22`;
                        }}
                        onMouseLeave={e => {
                            const el = e.currentTarget as HTMLElement;
                            el.style.transform = 'translateY(0)';
                            el.style.boxShadow = 'none';
                        }}
                    >
                        {/* Top row */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <span style={{
                                fontSize: 11,
                                fontWeight: 700,
                                letterSpacing: '0.15em',
                                color: w.accent,
                                textTransform: 'uppercase',
                            }}>
                                {w.category}
                            </span>
                            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{w.year}</span>
                        </div>

                        {/* Title */}
                        <div>
                            <h3 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(28px, 3.5vw, 44px)',
                                color: 'var(--text-primary)',
                                lineHeight: 1,
                                marginBottom: 16,
                            }}>
                                {w.title}
                            </h3>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 10,
                            }}>
                                <div style={{ width: 8, height: 8, borderRadius: '50%', background: w.accent }} />
                                <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-secondary)' }}>
                                    {w.result}
                                </span>
                            </div>
                        </div>

                        {/* Arrow */}
                        <div style={{
                            position: 'absolute',
                            bottom: 32,
                            right: 32,
                            width: 44,
                            height: 44,
                            border: `1px solid ${w.accent}40`,
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.3s ease',
                        }}>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M3 13L13 3M13 3H7M13 3V9" stroke={w.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </div>
                ))}
            </div>

            {/* Client logos marquee */}
            <div style={{ marginTop: '12vh' }}>
                <div className="label" style={{ marginBottom: 32, textAlign: 'center' }}>
                    Trusted by brands like these
                </div>
                <div style={{ overflow: 'hidden', position: 'relative' }}>
                    {/* fade edges */}
                    <div style={{
                        position: 'absolute',
                        left: 0, top: 0, bottom: 0, width: '80px',
                        background: 'linear-gradient(to right, var(--bg-primary), transparent)',
                        zIndex: 2,
                        pointerEvents: 'none',
                    }} />
                    <div style={{
                        position: 'absolute',
                        right: 0, top: 0, bottom: 0, width: '80px',
                        background: 'linear-gradient(to left, var(--bg-primary), transparent)',
                        zIndex: 2,
                        pointerEvents: 'none',
                    }} />
                    <div
                        className="marquee-track"
                        style={{ display: 'flex', gap: '60px', width: 'max-content' }}
                    >
                        {[...clients, ...clients].map((c, i) => (
                            <span
                                key={i}
                                style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: 'clamp(20px, 2.5vw, 32px)',
                                    color: 'var(--text-muted)',
                                    whiteSpace: 'nowrap',
                                    letterSpacing: '0.05em',
                                    transition: 'color 0.2s ease',
                                    cursor: 'default',
                                }}
                                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-primary)')}
                                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}
                            >
                                {c}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
