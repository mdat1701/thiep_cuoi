import { useState, useEffect } from 'react';
import { getWishes, submitWish } from '../api/sheets';

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function WishEntry({ name, message }) {
  return (
    <li style={{ background: 'var(--tt-paper)', border: '1px solid var(--tt-line)', borderRadius: '2px', padding: '1rem 1.25rem' }}>
      <p style={{ fontFamily: 'var(--font-display)', fontWeight: 500, color: 'var(--t-accent)', marginBottom: '0.25rem' }}>
        {name}
      </p>
      <p style={{ fontSize: '0.9rem', color: 'var(--tt-ink-soft)', fontStyle: 'italic' }}>
        &ldquo;{message}&rdquo;
      </p>
    </li>
  );
}

export default function GuestBook() {
  const [wishes, setWishes] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    getWishes().then(setWishes);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setSending(true);

    setWishes((prev) => [{ name: name.trim(), message: message.trim() }, ...prev]);

    try {
      await submitWish({ authorName: name.trim(), message: message.trim() });
      alert('💌 Cảm ơn bạn đã gửi lời chúc yêu thương!');
    } catch {
      alert('Có lỗi khi gửi. Vui lòng thử lại!');
    } finally {
      setSending(false);
      setName('');
      setMessage('');
    }
  }

  return (
    <section className="tt-section">
      <div className="tt-section-header" data-reveal="true">
        <div className="tt-diamond"><span></span></div>
        <p className="tt-eyebrow">Guest Book</p>
        <h2 className="tt-section-title">Sổ Lưu Bút</h2>
        <div className="tt-rule-wrap">
          <span className="tt-rule" style={{ width: '2rem' }}></span>
          <span className="tt-dot"></span>
          <span className="tt-rule" style={{ width: '2rem' }}></span>
        </div>
      </div>
      <div data-reveal="true" style={{ maxWidth: '42rem', margin: '0 auto', '--reveal-delay': '120ms' }}>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '30rem', overflowY: 'auto' }}>
          {wishes.map((w, i) => (
            <WishEntry key={i} name={w.name} message={w.message} />
          ))}
        </ul>
        <div className="tt-paper-card" style={{ maxWidth: '28rem', margin: '2.25rem auto 0', padding: '1.75rem 1.75rem' }}>
          <p className="tt-eyebrow" style={{ textAlign: 'center', letterSpacing: '0.26em' }}>Gửi lời chúc</p>
          <span className="tt-rule" style={{ display: 'block', width: '3.5rem', margin: '0.75rem auto 1.5rem' }}></span>
          <form className="tt-form" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="gb-name">Tên của bạn</label>
              <input id="gb-name" required value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="form-group">
              <label htmlFor="gb-message">Lời chúc</label>
              <textarea id="gb-message" rows="3" required value={message} onChange={(e) => setMessage(e.target.value)} />
            </div>
            <button type="submit" className="tt-cta tt-cta-solid" style={{ width: '100%', justifyContent: 'center' }} disabled={sending}>
              {sending ? 'Đang gửi...' : 'Gửi lời chúc'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
