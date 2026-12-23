import { GROOM, BRIDE } from '../data/wedding';

export default function ThankYou() {
  return (
    <section className="tt-section tt-band">
      <div style={{ maxWidth: '36rem', margin: '0 auto', textAlign: 'center' }}>
        <div className="tt-section-header" data-reveal="true">
          <div className="tt-diamond"><span></span></div>
          <p className="tt-eyebrow">With Gratitude</p>
          <h2 className="tt-section-title">Trân trọng cảm ơn</h2>
          <div className="tt-rule-wrap">
            <span className="tt-rule" style={{ width: '2rem' }}></span>
            <span className="tt-dot"></span>
            <span className="tt-rule" style={{ width: '2rem' }}></span>
          </div>
        </div>
        <p
          data-reveal="fade"
          className="thankyou-text"
          style={{
            fontFamily: 'var(--font-display)',
            maxWidth: '28rem',
            margin: '0 auto',
            fontSize: '0.92rem',
            lineHeight: 2,
            color: 'var(--tt-ink-soft)',
            fontStyle: 'italic',
            '--reveal-delay': '150ms',
          }}
        >
          Cảm ơn quý khách đã dành thời gian đến chung vui và gửi lời chúc phúc. Mỗi sự hiện diện hôm nay đều là một trang trong lá thư tình chúng mình sẽ giữ mãi.
        </p>
        <div
          data-reveal="true"
          style={{
            marginTop: '2.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            '--reveal-delay': '300ms',
          }}
        >
          <span className="tt-rule" style={{ width: '2.5rem' }}></span>
          <span
            className="couple-name thankyou-sig"
            style={{
              fontSize: 'clamp(1.5rem, 5vw, 2.2rem)',
              whiteSpace: 'nowrap',
              color: 'var(--tt-olive)',
            }}
          >
            {GROOM.name} &amp; {BRIDE.name}
          </span>
          <span className="tt-rule" style={{ width: '2.5rem' }}></span>
        </div>
      </div>
    </section>
  );
}
