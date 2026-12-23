import { useState } from 'react';
import { submitRSVP } from '../api/sheets';

export default function RsvpForm() {
  const [name, setName] = useState('');
  const [attendNhaGai, setAttendNhaGai] = useState(false);
  const [attendNhaTrai, setAttendNhaTrai] = useState(false);
  const [count, setCount] = useState(1);
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      alert('Vui lòng nhập tên của bạn!');
      return;
    }

    setSending(true);
    try {
      await submitRSVP({
        guestName: name.trim(),
        attendNhaTrai,
        attendNhaGai,
        guestCount: count,
        message: message.trim(),
      });
      alert('🎉 Cảm ơn bạn đã phản hồi xác nhận tham dự!');
      setName('');
      setAttendNhaGai(false);
      setAttendNhaTrai(false);
      setCount(1);
      setMessage('');
    } catch {
      alert('Có lỗi khi gửi. Vui lòng thử lại!');
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="tt-section tt-band" id="rsvp">
      <div className="tt-section-header" data-reveal="true">
        <div className="tt-diamond"><span></span></div>
        <p className="tt-eyebrow">R.S.V.P</p>
        <h2 className="tt-section-title">Xác Nhận Tham Dự</h2>
        <div className="tt-rule-wrap">
          <span className="tt-rule" style={{ width: '2rem' }}></span>
          <span className="tt-dot"></span>
          <span className="tt-rule" style={{ width: '2rem' }}></span>
        </div>
      </div>
      <div style={{ maxWidth: '36rem', margin: '0 auto' }}>
        <div data-reveal="scale" className="tt-paper-card" style={{ maxWidth: '28rem', margin: '0 auto', padding: '1.75rem 1.75rem 2.25rem' }}>
          <form className="tt-form" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="rsvp-name">Tên của bạn</label>
              <input id="rsvp-name" required value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="form-group">
              <label style={{ marginBottom: '0.5rem' }}>Bạn sẽ tham dự?</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.75rem' }}>
                <label
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    fontSize: '0.9rem', textTransform: 'none', letterSpacing: 'normal',
                    color: 'var(--t-ink)', cursor: 'pointer',
                    padding: '0.6rem 0.9rem', borderRadius: '8px',
                    border: `1.5px solid ${attendNhaGai ? 'var(--tt-olive)' : 'var(--tt-line)'}`,
                    background: attendNhaGai ? 'rgba(155,28,46,0.06)' : 'transparent',
                    transition: 'all 0.2s',
                  }}
                >
                  <span style={{
                    width: 20, height: 20, borderRadius: 5, flexShrink: 0,
                    border: `1.5px solid ${attendNhaGai ? 'var(--tt-olive)' : 'var(--tt-ink-faint)'}`,
                    background: attendNhaGai ? 'var(--tt-olive)' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s',
                  }}>
                    {attendNhaGai && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6L5 8.5L9.5 3.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </span>
                  <input
                    type="checkbox"
                    checked={attendNhaGai}
                    onChange={(e) => setAttendNhaGai(e.target.checked)}
                    style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
                  />
                  <span>Tiệc Nhà Gái <span style={{ color: 'var(--tt-ink-soft)', fontSize: '0.82rem' }}>(31.01.2027)</span></span>
                </label>
                <label
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    fontSize: '0.9rem', textTransform: 'none', letterSpacing: 'normal',
                    color: 'var(--t-ink)', cursor: 'pointer',
                    padding: '0.6rem 0.9rem', borderRadius: '8px',
                    border: `1.5px solid ${attendNhaTrai ? 'var(--tt-olive)' : 'var(--tt-line)'}`,
                    background: attendNhaTrai ? 'rgba(155,28,46,0.06)' : 'transparent',
                    transition: 'all 0.2s',
                  }}
                >
                  <span style={{
                    width: 20, height: 20, borderRadius: 5, flexShrink: 0,
                    border: `1.5px solid ${attendNhaTrai ? 'var(--tt-olive)' : 'var(--tt-ink-faint)'}`,
                    background: attendNhaTrai ? 'var(--tt-olive)' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s',
                  }}>
                    {attendNhaTrai && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6L5 8.5L9.5 3.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </span>
                  <input
                    type="checkbox"
                    checked={attendNhaTrai}
                    onChange={(e) => setAttendNhaTrai(e.target.checked)}
                    style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
                  />
                  <span>Tiệc Nhà Trai <span style={{ color: 'var(--tt-ink-soft)', fontSize: '0.82rem' }}>(01.02.2027)</span></span>
                </label>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="rsvp-count">Số người tham dự</label>
              <input
                id="rsvp-count"
                type="number"
                min="1"
                max="20"
                value={count}
                onChange={(e) => setCount(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="rsvp-message">Lời nhắn (không bắt buộc)</label>
              <textarea id="rsvp-message" rows="3" value={message} onChange={(e) => setMessage(e.target.value)} />
            </div>
            <button type="submit" className="tt-cta tt-cta-solid" style={{ width: '100%', justifyContent: 'center' }} disabled={sending}>
              {sending ? 'Đang gửi...' : 'Gửi xác nhận'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
