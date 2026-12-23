import { useEffect, useRef, useCallback } from 'react';

export default function Lightbox({ photos, isOpen, currentIndex, onClose, onNavigate }) {
  const touchStartX = useRef(null);
  const n = photos.length;
  const idx = ((currentIndex % n) + n) % n;

  const handleKey = useCallback((e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft') onNavigate(idx - 1);
    if (e.key === 'ArrowRight') onNavigate(idx + 1);
  }, [isOpen, idx, onClose, onNavigate]);

  useEffect(() => {
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  function onBackdropClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  function onTouchStart(e) {
    touchStartX.current = e.touches[0].clientX;
  }

  function onTouchEnd(e) {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 40) {
      onNavigate(idx + (dx < 0 ? 1 : -1));
    }
  }

  return (
    <div
      className={`jw-lb${isOpen ? ' is-open' : ''}`}
      onClick={onBackdropClick}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <img src={photos[idx]} alt="" />
      <button type="button" className="jw-lb-close" aria-label="Đóng" onClick={onClose}>
        &#215;
      </button>
      <button
        type="button"
        className="jw-lb-prev"
        aria-label="Ảnh trước"
        onClick={(e) => { e.stopPropagation(); onNavigate(idx - 1); }}
      >
        &#8249;
      </button>
      <button
        type="button"
        className="jw-lb-next"
        aria-label="Ảnh sau"
        onClick={(e) => { e.stopPropagation(); onNavigate(idx + 1); }}
      >
        &#8250;
      </button>
      <div className="jw-lb-no">{idx + 1} / {n}</div>
    </div>
  );
}
