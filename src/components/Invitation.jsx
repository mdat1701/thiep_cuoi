import { GROOM, BRIDE } from '../data/wedding';

export default function Invitation() {
  return (
    <section className="tt-section tt-band">
      <div data-reveal="fade" style={{ textAlign: 'center', maxWidth: '28rem', margin: '0 auto' }}>
        <div style={{ marginBottom: '1.25rem', display: 'flex', justifyContent: 'center' }}>
          <svg width="82" height="82" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="46" stroke="#9B1C2E" strokeWidth="0.8" opacity="0.55" />
            <circle cx="50" cy="50" r="42" stroke="#9B1C2E" strokeWidth="0.6" opacity="0.35" />
            <text x="30" y="54" textAnchor="middle" dominantBaseline="central" fontSize="30" fill="#9B1C2E" opacity="0.92" style={{ fontFamily: "'Playfair Display',serif" }}>H</text>
            <text x="50" y="55" textAnchor="middle" dominantBaseline="central" fontSize="17" fill="#9B1C2E" opacity="0.6" style={{ fontFamily: "'Playfair Display',serif" }}>&amp;</text>
            <text x="70" y="54" textAnchor="middle" dominantBaseline="central" fontSize="30" fill="#9B1C2E" opacity="0.92" style={{ fontFamily: "'Playfair Display',serif" }}>O</text>
          </svg>
        </div>
        <p className="tt-eyebrow" style={{ letterSpacing: '0.3em' }}>TRÂN TRỌNG KÍNH MỜI</p>
        <p
          className="tt-display inv-subtitle"
          style={{ marginTop: '0.875rem', fontSize: '1.34rem', fontWeight: 500, letterSpacing: '0.015em', color: 'var(--tt-ink)' }}
        >
          LỄ THÀNH HÔN CỦA CHÚNG TÔI
        </p>
      </div>
      <div style={{ textAlign: 'center', maxWidth: '28rem', margin: '2rem auto 0' }}>
        <div data-reveal="true" style={{ '--reveal-delay': '160ms' }}>
          <p className="couple-name" style={{ fontSize: 'clamp(2rem,7vw,3rem)', lineHeight: 1.04, color: 'var(--tt-olive)' }}>
            {GROOM.name}
          </p>
        </div>
        <div
          data-reveal="scale"
          style={{ margin: '1rem 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', '--reveal-delay': '320ms' }}
        >
          <span className="tt-rule" style={{ width: '3rem' }}></span>
          <span className="tt-hand inv-ampersand" style={{ fontSize: '2rem', color: 'var(--tt-olive)' }}>&amp;</span>
          <span className="tt-rule" style={{ width: '3rem' }}></span>
        </div>
        <div data-reveal="true" style={{ '--reveal-delay': '460ms' }}>
          <p className="couple-name" style={{ fontSize: 'clamp(2rem,7vw,3rem)', lineHeight: 1.04, color: 'var(--tt-olive)' }}>
            {BRIDE.name}
          </p>
        </div>
      </div>
    </section>
  );
}
