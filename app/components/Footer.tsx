'use client';

export default function Footer() {
    const year = new Date().getFullYear();

    const links = {
        Work: ['Case Studies', 'Tech', 'Culture', 'Community'],
        Agency: ['About Us', 'Team', 'Careers', 'Values'],
        Connect: ['LinkedIn', 'Twitter/X', 'Instagram', 'Press Room'],
    };

    return (
        <footer
            style={{
                background: 'var(--bg-secondary)',
                borderTop: '1px solid var(--border)',
                padding: '8vh 5vw 4vh',
            }}
        >
            {/* Top row */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: '2fr 1fr 1fr 1fr',
                    gap: '60px',
                    paddingBottom: '6vh',
                    borderBottom: '1px solid var(--border)',
                }}
            >
                {/* Brand column */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                            width: 36,
                            height: 36,
                            background: 'var(--accent-primary)',
                            borderRadius: 8,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--bg-primary)', lineHeight: 1 }}>P</span>
                        </div>
                        <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 16, color: 'var(--text-primary)' }}>PLASTER</span>
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7, maxWidth: 280 }}>
                        Integrated communications agency. Eclectic swans, paddling furiously since 2001.
                    </p>
                    <a
                        href="mailto:info@weareplaster.com"
                        style={{
                            color: 'var(--accent-primary)',
                            textDecoration: 'none',
                            fontSize: 13,
                            fontWeight: 600,
                            letterSpacing: '0.05em',
                        }}
                    >
                        info@weareplaster.com
                    </a>
                </div>

                {/* Link columns */}
                {Object.entries(links).map(([group, items]) => (
                    <div key={group}>
                        <div className="label" style={{ marginBottom: 20 }}>{group}</div>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {items.map((item) => (
                                <li key={item}>
                                    <a
                                        href="#"
                                        style={{
                                            color: 'var(--text-muted)',
                                            textDecoration: 'none',
                                            fontSize: 14,
                                            transition: 'color 0.2s ease',
                                        }}
                                        onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-primary)')}
                                        onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Bottom bar */}
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '3vh',
                    flexWrap: 'wrap',
                    gap: 16,
                }}
            >
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    © {year} Plaster Creative Communications Ltd. All rights reserved.
                </span>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    101 Wells Rd, Totterdown, Bristol, BS4 2BS
                </span>
            </div>
        </footer>
    );
}
