import { CEREMONY } from '../data/wedding';

export default function CeremonyDetails() {
  return (
    <section className="tt-section">
      <div
        data-reveal="true"
        className="tt-paper-card ceremony-card"
        style={{ maxWidth: '28rem', margin: '0 auto', padding: '2.5rem 2rem', textAlign: 'center' }}
      >
        <p className="tt-eyebrow" style={{ letterSpacing: '0.26em' }}>Lễ Thành Hôn được cử hành tại</p>
        <p
          className="tt-display ceremony-venue"
          style={{ marginTop: '1rem', fontSize: '1.5rem', fontWeight: 500, color: 'var(--tt-ink)', lineHeight: 1.4 }}
        >
          {CEREMONY.venue}
        </p>
        <p
          className="ceremony-addr"
          style={{ fontFamily: 'var(--font-display)', marginTop: '0.5rem', fontSize: '0.88rem', fontWeight: 600, color: 'var(--tt-ink)' }}
        >
          {CEREMONY.address}
        </p>
        <p className="tt-eyebrow" style={{ marginTop: '1rem' }}>
          Vào lúc <span style={{ fontWeight: 600, color: 'var(--tt-ink)' }}>{CEREMONY.time}</span>
        </p>
        <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'stretch', justifyContent: 'center', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span className="tt-eyebrow" style={{ fontSize: '0.6rem', color: 'var(--tt-ink-soft)' }}>{CEREMONY.weekday}</span>
          </div>
          <span className="tt-rule-v"></span>
          <p
            className="tt-display ceremony-date-num"
            style={{ fontSize: '2.6rem', fontWeight: 500, color: 'var(--tt-olive)', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}
          >
            {CEREMONY.day}
          </p>
          <span className="tt-rule-v"></span>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span className="tt-eyebrow" style={{ fontSize: '0.6rem', color: 'var(--tt-ink-soft)' }}>{CEREMONY.month}</span>
          </div>
        </div>
        <p
          className="tt-display ceremony-year"
          style={{ marginTop: '0.75rem', fontSize: '1.5rem', fontWeight: 500, letterSpacing: '0.14em', color: 'var(--tt-ink)', fontVariantNumeric: 'tabular-nums' }}
        >
          {CEREMONY.year}
        </p>
        <p
          className="ceremony-lunar"
          style={{ marginTop: '0.75rem', fontFamily: 'var(--font-display)', fontSize: '0.82rem', color: 'var(--tt-ink-soft)', fontStyle: 'italic' }}
        >
          {CEREMONY.lunar}
        </p>
      </div>
      <div data-reveal="fade" style={{ maxWidth: '28rem', margin: '0 auto', '--reveal-delay': '200ms' }}>
        <div className="map-frame">
          <iframe
            src={CEREMONY.mapEmbed}
            title={`Bản đồ tới ${CEREMONY.venue}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}
