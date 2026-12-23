import { useState } from 'react';
import { GROOM, BRIDE } from '../data/wedding';

const TABS = [
  { label: 'Chú Rể', data: GROOM.bank },
  { label: 'Cô Dâu', data: BRIDE.bank },
];

export default function GiftModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState(0);

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  function copyText(text, btn) {
    try {
      navigator.clipboard.writeText(text);
    } catch (e) { /* fallback not needed for modern browsers */ }
    const orig = btn.textContent;
    btn.textContent = 'Đã chép ✓';
    setTimeout(() => { btn.textContent = orig; }, 2000);
  }

  return (
    <div
      id="gift-modal"
      className={isOpen ? 'is-open' : ''}
      onClick={handleBackdropClick}
    >
      <div className="gift-modal-card">
        <button type="button" className="gift-close" onClick={onClose}>&#10005;</button>
        <h3 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 4px', color: '#111' }}>Hộp Mừng Cưới</h3>
        <p style={{ fontSize: '12px', color: '#777', margin: '0 0 16px' }}>Quét mã VietQR để gửi lời chúc phúc</p>
        <div className="gift-tabs">
          {TABS.map((tab, i) => (
            <button
              key={i}
              type="button"
              className={`gift-tab${activeTab === i ? ' active' : ''}`}
              onClick={() => setActiveTab(i)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {TABS.map((tab, i) => (
          <div key={i} className={`gift-panel${activeTab === i ? ' active' : ''}`}>
            <img className="gift-qr-img" src={tab.data.qr} alt={`QR ${tab.label}`} />
            <div className="gift-info-box">
              <div><strong>Ngân hàng:</strong> {tab.data.name}</div>
              <div>
                <strong>Số TK:</strong>{' '}
                <span style={{ fontFamily: 'monospace', fontSize: '13px', fontWeight: 700, color: 'var(--t-primary)' }}>
                  {tab.data.account}
                </span>
                <button
                  type="button"
                  className="gift-copy-btn"
                  onClick={(e) => copyText(tab.data.account, e.currentTarget)}
                >
                  Sao chép
                </button>
              </div>
              <div><strong>Chủ TK:</strong> {tab.data.holder}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
