import { GROOM, BRIDE } from '../data/wedding';

export default function EnvelopeCover({ onOpen }) {
  return (
    <div id="envelope-cover">
      <div className="envelope-card">
        <div className="envelope-heart">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#fff">
            <path d="M12 21s-6.7-4.3-9.5-8.2C.6 10 1 6.5 3.6 4.9c2.2-1.4 5-.9 6.8 1.1L12 7.6l1.6-1.6c1.8-2 4.6-2.5 6.8-1.1 2.6 1.6 3 5.1 1.1 7.9C18.7 16.7 12 21 12 21z" />
          </svg>
        </div>
        <div className="envelope-names">
          {GROOM.name}<br />
          <span className="envelope-and">&amp;</span><br />
          {BRIDE.name}
        </div>
        <div className="envelope-line"></div>
        <div className="envelope-date">01 . 02 . 2027</div>
        <div className="envelope-invite">Thân Mời</div>
        <button type="button" className="envelope-btn" onClick={onOpen}>
          Mở Thiệp
        </button>
      </div>
    </div>
  );
}
