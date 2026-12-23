export default function WeddingParty({ event }) {
  return (
    <section className="tt-section tt-band">
      <div className="tt-section-header" data-reveal="true">
        <div className="tt-diamond"><span></span></div>
        <p className="tt-eyebrow">Wedding Party</p>
        <h2 className="tt-section-title">{event.title}</h2>
        <div className="tt-rule-wrap">
          <span className="tt-rule" style={{ width: '2rem' }}></span>
          <span className="tt-dot"></span>
          <span className="tt-rule" style={{ width: '2rem' }}></span>
        </div>
      </div>
      <div style={{ maxWidth: '36rem', margin: '0 auto', textAlign: 'center' }}>
        <div data-reveal="true">
          <p className="tt-eyebrow">Được tổ chức vào</p>
          <p className="tt-display party-time" style={{ marginTop: '1rem', fontSize: '2.4rem', fontWeight: 500, color: 'var(--tt-olive)', fontVariantNumeric: 'tabular-nums' }}>
            {event.time}
          </p>
          <p className="tt-display party-date" style={{ marginTop: '0.75rem', fontSize: '1.4rem', fontWeight: 500, letterSpacing: '0.06em', color: 'var(--tt-ink)', fontVariantNumeric: 'tabular-nums' }}>
            {event.date}
          </p>
          <p className="tt-eyebrow" style={{ marginTop: '0.5rem' }}>{event.weekday}</p>
          {event.lunar && (
            <p className="party-lunar" style={{ marginTop: '0.5rem', fontFamily: 'var(--font-display)', fontSize: '0.88rem', color: 'var(--tt-ink-soft)', fontStyle: 'italic' }}>
              {event.lunar}
            </p>
          )}
        </div>
        <span className="tt-rule" style={{ display: 'block', width: '5rem', margin: '2.25rem auto' }}></span>
        <div data-reveal="true">
          <p className="tt-display party-venue" style={{ fontSize: '1.4rem', fontWeight: 500, color: 'var(--tt-ink)' }}>
            {event.venue}
          </p>
          <p className="party-addr" style={{ marginTop: '0.5rem', fontFamily: 'var(--font-display)', fontSize: '0.88rem', fontWeight: 600, color: 'var(--tt-ink)' }}>
            {event.address}
          </p>
          <div style={{ marginTop: '1.5rem' }}>
            <a target="_blank" rel="noopener noreferrer" className="tt-cta" href={event.mapLink}>
              Chỉ đường
            </a>
          </div>
        </div>
        <div data-reveal="fade" style={{ '--reveal-delay': '200ms' }}>
          <div className="map-frame">
            <iframe
              src={event.mapEmbed}
              title="Bản đồ"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
