import { useEffect, useRef, useState, useCallback } from 'react';

const SPEED = 42;

export default function AutoScroll({ active, isBlocked }) {
  const [scrollOn, setScrollOn] = useState(true);
  const scrollPosRef = useRef(0);
  const pausedUntilRef = useRef(0);
  const scrollEndedRef = useRef(false);
  const startedRef = useRef(false);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(0);

  const updateLabel = useCallback(() => {
    return scrollOn ? '❚❚ Dừng tự cuộn' : '▶ Tự cuộn';
  }, [scrollOn]);

  useEffect(() => {
    if (!active) return;
    if (startedRef.current) return;
    startedRef.current = true;
    scrollPosRef.current = window.scrollY;
    pausedUntilRef.current = 0;

    function userAction(e) {
      if (e && e.target && e.target.closest && e.target.closest('#autoscroll-btn')) return;
      pausedUntilRef.current = performance.now() + 5000;
    }

    ['wheel', 'touchstart', 'touchmove', 'mousedown', 'keydown'].forEach((t) => {
      window.addEventListener(t, userAction, { passive: true });
    });

    window.addEventListener('scroll', () => {
      if (Math.abs(window.scrollY - scrollPosRef.current) > 3) {
        scrollPosRef.current = window.scrollY;
      }
    }, { passive: true });

    function tick(now) {
      const dt = lastTimeRef.current ? Math.min(0.1, (now - lastTimeRef.current) / 1000) : 0;
      lastTimeRef.current = now;

      if (!scrollEndedRef.current && now >= pausedUntilRef.current && !isBlocked) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollPosRef.current >= max - 1) {
          scrollEndedRef.current = true;
          setScrollOn(false);
        } else {
          scrollPosRef.current = Math.min(max, scrollPosRef.current + SPEED * dt);
          window.scrollTo({ top: scrollPosRef.current, behavior: 'instant' });
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    }

    const timeout = setTimeout(() => {
      rafRef.current = requestAnimationFrame(tick);
    }, 900);

    return () => {
      clearTimeout(timeout);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ['wheel', 'touchstart', 'touchmove', 'mousedown', 'keydown'].forEach((t) => {
        window.removeEventListener(t, userAction);
      });
    };
  }, [active, isBlocked]);

  function handleClick(e) {
    e.stopPropagation();
    setScrollOn((prev) => {
      const next = !prev;
      pausedUntilRef.current = 0;
      scrollEndedRef.current = false;
      scrollPosRef.current = window.scrollY;
      return next;
    });
  }

  if (!active) return null;

  return (
    <button
      type="button"
      id="autoscroll-btn"
      style={{ display: 'inline-flex' }}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: scrollOn ? '&#10074;&#10074; Dừng tự cuộn' : '&#9654; Tự cuộn' }}
    />
  );
}
