'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const statements = [
    {
        number: '01',
        quote: 'When do you need it by?',
        punchline: 'Now? You got it.',
        description: 'Speed is built into our DNA. We move fast without sacrificing quality—because great ideas deserve to live in the world as soon as possible.',
        accent: '#c8f135',
    },
    {
        number: '02',
        quote: "That's impossible…",
        punchline: 'Hold my beer.',
        description: 'We love a challenge. The harder the brief, the more energized we get. Nothing is too bold, too ambitious, or too left-field for us to attempt.',
        accent: '#ff3d3d',
    },
    {
        number: '03',
        quote: 'We did all that,',
        punchline: 'In one day!',
        description: 'Agility is our superpower. An integrated team means no bottlenecks, no handoffs, no excuses—just results delivered at the speed of culture.',
        accent: '#4d6eff',
    },
    {
        number: '04',
        quote: 'All about the ideas…',
        punchline: 'And delivering them.',
        description: "Any agency can generate concepts. We are the rare agency that obsesses equally over execution. The idea is only half the battle—landing it is what counts.",
        accent: '#ff8b3d',
    },
];

export default function Manifesto() {
    const sectionRef = useRef<HTMLElement>(null);
    const stickyRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray<HTMLElement>('.manifesto-card');

            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: 'top top',
                end: () => `+=${cards.length * 100}vh`,
                pin: stickyRef.current,
                pinSpacing: false,
            });

            cards.forEach((card, i) => {
                const accentEl = card.querySelector('.card-accent-line') as HTMLElement;
                const numEl = card.querySelector('.card-num') as HTMLElement;
                const quoteEl = card.querySelector('.card-quote') as HTMLElement;
                const punchEl = card.querySelector('.card-punch') as HTMLElement;
                const descEl = card.querySelector('.card-desc') as HTMLElement;

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 80%',
                        end: 'top 30%',
                        scrub: 1,
                    }
                });

                tl
                    .from(accentEl, { scaleX: 0, duration: 0.5, ease: 'power2.out' })
                    .from(numEl, { opacity: 0, x: -20, duration: 0.4 }, '-=0.3')
                    .from(quoteEl, { opacity: 0, y: 30, duration: 0.5 }, '-=0.2')
                    .from(punchEl, { opacity: 0, y: 30, duration: 0.5 }, '-=0.3')
                    .from(descEl, { opacity: 0, y: 20, duration: 0.4 }, '-=0.2');

                // Background color shift on the sticky side
                const targetColor = statements[i].accent;
                ScrollTrigger.create({
                    trigger: card,
                    start: 'top center',
                    end: 'bottom center',
                    onEnter: () => {
                        gsap.to('.manifesto-accent-bg', {
                            background: `radial-gradient(ellipse at 50% 120%, ${targetColor}18 0%, transparent 60%)`,
                            duration: 0.6,
                        });
                        gsap.to('.manifesto-number-display', {
                            color: targetColor,
                            duration: 0.4,
                        });
                    },
                    onLeaveBack: () => {
                        const prev = i > 0 ? statements[i - 1].accent : statements[0].accent;
                        gsap.to('.manifesto-accent-bg', {
                            background: `radial-gradient(ellipse at 50% 120%, ${prev}18 0%, transparent 60%)`,
                            duration: 0.6,
                        });
                    }
                });
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            style={{ position: 'relative' }}
        >
            {/* STICKY LEFT PANEL */}
            <div
                ref={stickyRef}
                style={{
                    position: 'sticky',
                    top: 0,
                    height: '100vh',
                    display: 'flex',
                    pointerEvents: 'none',
                    overflow: 'hidden',
                }}
            >
                <div
                    className="manifesto-accent-bg"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'radial-gradient(ellipse at 50% 120%, rgba(200,241,53,0.12) 0%, transparent 60%)',
                        transition: 'background 0.6s ease',
                    }}
                />
                <div
                    style={{
                        width: '45vw',
                        height: '100%',
                        padding: '0 5vw',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        gap: '24px',
                    }}
                >
                    <div className="label">Our Manifesto</div>
                    <div
                        className="manifesto-number-display"
                        style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(120px, 16vw, 220px)',
                            lineHeight: 0.85,
                            color: 'var(--accent-primary)',
                            transition: 'color 0.4s ease',
                        }}
                    >
                        WE<br />ARE
                    </div>
                    <p className="body-lg" style={{ maxWidth: '360px' }}>
                        Bold claims deserve bold delivery. Here is what we really mean when we say we are Plaster.
                    </p>
                </div>
            </div>

            {/* SCROLLING CARDS ON THE RIGHT */}
            <div
                style={{
                    marginLeft: '45vw',
                    padding: '20vh 5vw 20vh 5vw',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20vh',
                }}
            >
                {statements.map((s, i) => (
                    <div
                        key={i}
                        className="manifesto-card"
                        style={{
                            maxWidth: 580,
                        }}
                    >
                        {/* Accent line */}
                        <div
                            className="card-accent-line"
                            style={{
                                width: 60,
                                height: 3,
                                background: s.accent,
                                borderRadius: 2,
                                marginBottom: 24,
                                transformOrigin: 'left center',
                            }}
                        />

                        {/* Number */}
                        <div
                            className="card-num"
                            style={{
                                fontFamily: 'var(--font-body)',
                                fontSize: 12,
                                fontWeight: 600,
                                letterSpacing: '0.2em',
                                color: s.accent,
                                marginBottom: 16,
                            }}
                        >
                            {s.number}
                        </div>

                        {/* Quote */}
                        <div
                            className="card-quote display-md"
                            style={{ color: 'var(--text-secondary)', marginBottom: 0 }}
                        >
                            {s.quote}
                        </div>

                        {/* Punchline */}
                        <div
                            className="card-punch display-md"
                            style={{ color: 'var(--text-primary)', marginBottom: 24 }}
                        >
                            {s.punchline}
                        </div>

                        {/* Description */}
                        <p className="card-desc body-lg" style={{ maxWidth: 460 }}>
                            {s.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
