export default function GiftSection({ onOpenModal }) {
  return (
    <section className="tt-section">
      <div className="tt-section-header" data-reveal="true">
        <div className="tt-diamond"><span></span></div>
        <p className="tt-eyebrow">With Love</p>
        <h2 className="tt-section-title">Mừng Cưới</h2>
        <div className="tt-rule-wrap">
          <span className="tt-rule" style={{ width: '2rem' }}></span>
          <span className="tt-dot"></span>
          <span className="tt-rule" style={{ width: '2rem' }}></span>
        </div>
      </div>
      <div style={{ textAlign: 'center', maxWidth: '42rem', margin: '-0.5rem auto 0' }}>
        <div data-reveal="scale" style={{ '--reveal-delay': '120ms' }}>
          <button type="button" className="tt-cta tt-cta-solid" style={{ padding: '0.7rem 2.5rem' }} onClick={onOpenModal}>
            <span style={{ position: 'relative', zIndex: 1 }}>Mừng cưới</span>
          </button>
          <p className="gift-desc" style={{ marginTop: '1.5rem', fontFamily: 'var(--font-display)', maxWidth: '28rem', marginLeft: 'auto', marginRight: 'auto', fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--tt-ink-soft)', fontStyle: 'italic' }}>
            Sự hiện diện của quý khách đã là món quà ý nghĩa nhất với chúng mình.
          </p>
        </div>
      </div>
    </section>
  );
}
