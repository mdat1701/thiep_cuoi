import { useEffect, useRef, useState, useCallback } from 'react';
import { PHOTOS } from '../data/wedding';

const POS = [
  [0, 0, 0, 1, 1],
  [60, -150, 45, 0.85, 0.75],
  [120, -300, 90, 0.7, 0.5],
  [180, -450, 135, 0.7, 0.3],
];

export default function AlbumCarousel({ onOpenLightbox }) {
  const n = PHOTOS.length;
  const [cur, setCur] = useState(0);
  const timerRef = useRef(null);
  const sxRef = useRef(null);
  const movedRef = useRef(false);

  const go = useCallback((i) => {
    setCur(((i % n) + n) % n);
  }, [n]);

  const play = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (n > 1) {
      timerRef.current = setInterval(() => {
        setCur((prev) => (prev + 1) % n);
      }, 3500);
    }
  }, [n]);

  const stop = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    play();
    const onVis = () => (document.hidden ? stop() : play());
    document.addEventListener('visibilitychange', onVis);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [play, stop]);

  function getSlideStyle(i) {
    let d = i - cur;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    const a = Math.abs(d);
    const p = POS[Math.min(a, 3)];
    const sg = d < 0 ? -1 : 1;
    return {
      transform: `translateX(${sg * p[0]}%) translateZ(${p[1]}px) rotateY(${sg * p[2]}deg) scale(${p[3]})`,
      opacity: a > 3 ? 0 : p[4],
      zIndex: 100 - a,
      pointerEvents: a > 3 ? 'none' : undefined,
    };
  }

  function handleSlideClick(i) {
    if (movedRef.current) return;
    if (i === cur) {
      stop();
      onOpenLightbox?.(cur);
    } else {
      go(i);
      play();
    }
  }

  function onPointerDown(e) {
    sxRef.current = e.clientX;
    movedRef.current = false;
  }

  function onPointerMove(e) {
    if (sxRef.current !== null && Math.abs(e.clientX - sxRef.current) > 10) {
      movedRef.current = true;
    }
  }

  function onPointerUp(e) {
    if (sxRef.current === null) return;
    const dx = e.clientX - sxRef.current;
    sxRef.current = null;
    if (Math.abs(dx) > 40) {
      go(cur + (dx < 0 ? 1 : -1));
      play();
    }
    setTimeout(() => { movedRef.current = false; }, 0);
  }

  function onPointerCancel() {
    sxRef.current = null;
  }

  return (
    <section className="tt-section">
      <div className="tt-section-header" data-reveal="true">
        <div className="tt-diamond"><span></span></div>
        <p className="tt-eyebrow">Our Album</p>
        <h2 className="tt-section-title">Album Ảnh</h2>
        <div className="tt-rule-wrap">
          <span className="tt-rule" style={{ width: '2rem' }}></span>
          <span className="tt-dot"></span>
          <span className="tt-rule" style={{ width: '2rem' }}></span>
        </div>
      </div>
      <div data-reveal="true">
        <div className="jw-ring">
          <div
            className="jw-ring-stage"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
          >
            {PHOTOS.map((src, i) => (
              <div
                key={i}
                className={`jw-ring-slide${i === cur ? ' is-center' : ''}`}
                style={getSlideStyle(i)}
                onClick={() => handleSlideClick(i)}
              >
                <img
                  src={src}
                  alt={`Ảnh cưới ${i + 1}`}
                  loading={i < 4 ? 'eager' : 'lazy'}
                  draggable={false}
                />
              </div>
            ))}
          </div>
          <div className="jw-ring-count">{cur + 1} / {n}</div>
        </div>
      </div>
    </section>
  );
}
