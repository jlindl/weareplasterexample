'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const values = [
    { title: 'Speed', icon: '⚡', desc: 'We run fast. Always have. When news breaks, culture shifts, or your CEO calls, we are ready.' },
    { title: 'Craft', icon: '✦', desc: 'Ideas are our raw material. We obsess over the perfect angle, the perfect word, the perfect image.' },
    { title: 'Partnership', icon: '◎', desc: 'We embed ourselves. We become your team. No account management distance—just real collaboration.' },
];

export default function About() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.about-text-line', {
                yPercent: 110,
                stagger: 0.1,
                duration: 1,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: '.about-headline',
                    start: 'top 80%',
                }
            });

            gsap.from('.about-para', {
                y: 30,
                opacity: 0,
                stagger: 0.1,
                duration: 0.7,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.about-body',
                    start: 'top 80%',
                }
            });

            gsap.from('.value-card', {
                y: 50,
                opacity: 0,
                stagger: 0.12,
                duration: 0.9,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.values-row',
                    start: 'top 80%',
                }
            });

            // Big rolling number
            gsap.from('.rolling-stat', {
                opacity: 0,
                y: 40,
                stagger: 0.1,
                duration: 0.8,
                scrollTrigger: {
                    trigger: '.stats-row',
                    start: 'top 85%',
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="about"
            style={{
                padding: '15vh 5vw',
                background: 'var(--bg-secondary)',
                borderTop: '1px solid var(--border)',
                borderBottom: '1px solid var(--border)',
            }}
        >
            {/* Two-column header */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', marginBottom: '10vh', alignItems: 'start' }}>
                <div className="about-headline">
                    <div className="label" style={{ marginBottom: 16 }}>About Plaster</div>
                    <div className="display-lg">
                        {['Eclectic', 'Swans.'].map((w, i) => (
                            <div key={i} className="text-reveal-line">
                                <span
                                    className="about-text-line"
                                    style={{
                                        display: 'inline-block',
                                        color: i === 1 ? 'var(--accent-primary)' : 'var(--text-primary)',
                                    }}
                                >
                                    {w}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="about-body" style={{ display: 'flex', flexDirection: 'column', gap: 24, paddingTop: 60 }}>
                    <p className="body-lg about-para">
                        Founded in 2001, Plaster is Bristol&apos;s most tenacious creative communications agency. We are, as we say, eclectic swans—gliding gracefully on the surface while paddling furiously below.
                    </p>
                    <p className="body-lg about-para">
                        Our teams span strategy, content, PR, social, events, and digital. We do it all under one roof, with <strong style={{ color: 'var(--text-primary)' }}>zero hand-off friction</strong> and <strong style={{ color: 'var(--text-primary)' }}>complete visibility</strong> for our clients.
                    </p>
                    <a href="#contact" className="btn-outline about-para" style={{ alignSelf: 'flex-start' }}>
                        Meet the team →
                    </a>
                </div>
            </div>

            {/* Stats row */}
            <div
                className="stats-row"
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: 32,
                    padding: '48px 0',
                    borderTop: '1px solid var(--border)',
                    borderBottom: '1px solid var(--border)',
                    marginBottom: '10vh',
                }}
            >
                {[
                    { num: '20+', label: 'Years in the industry' },
                    { num: '100+', label: 'Brands trusted us' },
                    { num: '3', label: 'Core specialisms' },
                    { num: '1', label: 'Day to mobilise' },
                ].map((s, i) => (
                    <div key={i} className="rolling-stat">
                        <div className="display-md" style={{ color: 'var(--accent-primary)', marginBottom: 8 }}>{s.num}</div>
                        <div className="body-sm">{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Values */}
            <div>
                <div className="label" style={{ marginBottom: 32 }}>Core Values</div>
                <div className="values-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
                    {values.map((v, i) => (
                        <div
                            key={i}
                            className="card-glass value-card"
                            style={{
                                padding: '40px',
                                borderRadius: 20,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 20,
                            }}
                        >
                            <div style={{ fontSize: 28 }}>{v.icon}</div>
                            <div>
                                <h3 className="heading-sm" style={{ marginBottom: 12 }}>{v.title}</h3>
                                <p className="body-sm" style={{ fontSize: 15, color: 'var(--text-secondary)' }}>{v.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
