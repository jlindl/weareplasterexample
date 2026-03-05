'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

interface LoaderProps {
    onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
    const loaderRef = useRef<HTMLDivElement>(null);
    const fillRef = useRef<HTMLDivElement>(null);
    const counterRef = useRef<HTMLSpanElement>(null);
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                gsap.to(loaderRef.current, {
                    yPercent: -100,
                    duration: 0.9,
                    ease: 'power3.inOut',
                    onComplete: () => {
                        setVisible(false);
                        onComplete();
                    }
                });
            }
        });

        const obj = { val: 0 };

        tl.to(obj, {
            val: 100,
            duration: 1.8,
            ease: 'power2.inOut',
            onUpdate: () => {
                const v = Math.round(obj.val);
                if (counterRef.current) counterRef.current.textContent = String(v).padStart(2, '0');
                if (fillRef.current) fillRef.current.style.width = `${v}%`;
            }
        });

        return () => { tl.kill(); };
    }, [onComplete]);

    if (!visible) return null;

    return (
        <div
            ref={loaderRef}
            style={{
                position: 'fixed',
                inset: 0,
                background: 'var(--bg-primary)',
                zIndex: 9999,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '32px',
            }}
        >
            {/* Logo */}
            <div style={{ textAlign: 'center' }}>
                <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(40px, 8vw, 80px)',
                    color: 'var(--text-primary)',
                    lineHeight: 1,
                    marginBottom: '8px',
                }}>
                    PLASTER
                </div>
                <div style={{ fontSize: 11, letterSpacing: '0.3em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Creative Communications
                </div>
            </div>

            {/* Progress */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                <div style={{
                    width: 160,
                    height: 1,
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: 1,
                    overflow: 'hidden',
                }}>
                    <div
                        ref={fillRef}
                        style={{
                            height: '100%',
                            background: 'var(--accent-primary)',
                            width: '0%',
                            borderRadius: 1,
                        }}
                    />
                </div>
                <span
                    ref={counterRef}
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 14,
                        color: 'var(--accent-primary)',
                        letterSpacing: '0.1em',
                    }}
                >00</span>
            </div>
        </div>
    );
}
