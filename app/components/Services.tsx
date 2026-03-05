'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        id: 'tech',
        label: '01 / TECH',
        title: 'Technology\nCommunications',
        description:
            'We demystify complex tech for the audiences that matter. From B2B enterprise campaigns to consumer tech launches, we speak fluent human while being deeply technical.',
        tags: ['B2B Campaigns', 'Product Launches', 'Thought Leadership', 'Media Relations'],
        color: '#4d6eff',
        bg: 'rgba(77, 110, 255, 0.06)',
    },
    {
        id: 'culture',
        label: '02 / CULTURE',
        title: 'Culture &\nExperiences',
        description:
            "Whether it's a music festival, arts institution, or cultural destination, we connect your experience to the audiences who'll love it most—creating moments that live beyond the event.",
        tags: ['Events & Festivals', 'Arts & Heritage', 'Destination Marketing', 'Digital Campaigns'],
        color: '#c8f135',
        bg: 'rgba(200, 241, 53, 0.06)',
    },
    {
        id: 'community',
        label: '03 / COMMUNITY',
        title: 'Community\n& Purpose',
        description:
            'Purpose-driven brands need an agency that genuinely gives a damn. We build authentic community narratives that create loyal advocates, not just passive audiences.',
        tags: ['CSR & Sustainability', 'Social-First Content', 'Community Engagement', 'Charity Campaigns'],
        color: '#ff8b3d',
        bg: 'rgba(255, 139, 61, 0.06)',
    },
];

export default function Services() {
    const sectionRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray<HTMLElement>('.service-card');
            const track = trackRef.current;
            if (!track) return;

            // Horizontal scroll
            const totalWidth = track.scrollWidth - window.innerWidth;

            gsap.to(track, {
                x: () => `-${totalWidth}px`,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: () => `+=${totalWidth}`,
                    pin: true,
                    scrub: 1,
                    invalidateOnRefresh: true,
                },
            });

            // Per card animations
            cards.forEach((card) => {
                const inner = card.querySelector('.service-card-inner');
                gsap.from(inner, {
                    opacity: 0.2,
                    scale: 0.96,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: card,
                        start: 'left 90%',
                        end: 'left 20%',
                        scrub: true,
                    },
                });
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="services"
            style={{
                overflow: 'hidden',
                background: 'var(--bg-primary)',
            }}
        >
            <div
                ref={trackRef}
                style={{
                    display: 'flex',
                    width: `calc(${services.length} * 90vw + 10vw)`,
                }}
            >
                {/* Intro panel */}
                <div
                    style={{
                        width: '70vw',
                        flexShrink: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        padding: '10vh 5vw',
                        gap: 24,
                    }}
                >
                    <div className="label">What we do</div>
                    <h2 className="display-lg" style={{ maxWidth: '600px' }}>
                        Our<br />
                        <span className="gradient-text">Expertise</span>
                    </h2>
                    <p className="body-lg" style={{ maxWidth: '440px' }}>
                        We run deep in three worlds where most agencies only paddle. Scroll right to explore.
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text-muted)', fontSize: 12, letterSpacing: '0.1em' }}>
                        <span>SCROLL TO EXPLORE</span>
                        <svg width="24" height="8" viewBox="0 0 24 8" fill="none">
                            <path d="M0 4H22M22 4L18 1M22 4L18 7" stroke="var(--accent-primary)" strokeWidth="1.2" strokeLinecap="round" />
                        </svg>
                    </div>
                </div>

                {/* Service cards */}
                {services.map((s) => (
                    <div
                        key={s.id}
                        className="service-card"
                        style={{
                            width: '80vw',
                            flexShrink: 0,
                            padding: '10vh 5vw',
                            display: 'flex',
                            alignItems: 'center',
                        }}
                    >
                        <div
                            className="service-card-inner"
                            style={{
                                background: s.bg,
                                border: `1px solid ${s.color}22`,
                                borderRadius: 32,
                                padding: '60px',
                                width: '100%',
                                minHeight: '70vh',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                position: 'relative',
                                overflow: 'hidden',
                            }}
                        >
                            {/* Big number BG */}
                            <div style={{
                                position: 'absolute',
                                right: '-20px',
                                bottom: '-40px',
                                fontFamily: 'var(--font-display)',
                                fontSize: '30vw',
                                color: s.color,
                                opacity: 0.04,
                                lineHeight: 1,
                                pointerEvents: 'none',
                                userSelect: 'none',
                            }}>
                                {s.id === 'tech' ? '01' : s.id === 'culture' ? '02' : '03'}
                            </div>

                            <div>
                                <div style={{ color: s.color, fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', marginBottom: 24 }}>
                                    {s.label}
                                </div>
                                <h3
                                    className="display-md"
                                    style={{ color: 'var(--text-primary)', whiteSpace: 'pre-line', marginBottom: 28 }}
                                >
                                    {s.title}
                                </h3>
                                <p className="body-lg" style={{ maxWidth: 440 }}>
                                    {s.description}
                                </p>
                            </div>

                            <div>
                                <div style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: '10px',
                                    marginBottom: 40,
                                }}>
                                    {s.tags.map((tag, ti) => (
                                        <span
                                            key={ti}
                                            style={{
                                                padding: '8px 16px',
                                                border: `1px solid ${s.color}40`,
                                                borderRadius: 100,
                                                fontSize: 12,
                                                fontWeight: 600,
                                                color: s.color,
                                                letterSpacing: '0.06em',
                                            }}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <a
                                    href="#contact"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 10,
                                        fontSize: 13,
                                        fontWeight: 700,
                                        letterSpacing: '0.1em',
                                        color: s.color,
                                        textDecoration: 'none',
                                        textTransform: 'uppercase',
                                        transition: 'gap 0.2s ease',
                                    }}
                                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.gap = '18px')}
                                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.gap = '10px')}
                                >
                                    Work with us
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M2 14L14 2M14 2H8M14 2V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
