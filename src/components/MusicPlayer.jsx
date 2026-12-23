import { useEffect, useRef, useState } from 'react';
import { MUSIC_URL } from '../data/wedding';

export default function MusicPlayer({ autoStart }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!autoStart) return;

    function tryPlay() {
      const audio = audioRef.current;
      if (audio && audio.paused) {
        audio.play().then(() => setPlaying(true)).catch(() => {});
      }
      document.removeEventListener('click', tryPlay);
      document.removeEventListener('scroll', tryPlay);
      document.removeEventListener('touchstart', tryPlay);
    }

    document.addEventListener('click', tryPlay, { once: true });
    document.addEventListener('scroll', tryPlay, { once: true });
    document.addEventListener('touchstart', tryPlay, { once: true });

    return () => {
      document.removeEventListener('click', tryPlay);
      document.removeEventListener('scroll', tryPlay);
      document.removeEventListener('touchstart', tryPlay);
    };
  }, [autoStart]);

  function toggle(e) {
    e.preventDefault();
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      <audio ref={audioRef} src={MUSIC_URL} loop preload="auto" />
      <button
        type="button"
        className="music-btn"
        aria-pressed={playing ? 'true' : 'false'}
        aria-label={playing ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
        onClick={toggle}
      >
        <span aria-hidden="true" style={{ fontSize: '1rem', lineHeight: 1 }}>
          {playing ? '❚❚' : '▶'}
        </span>
      </button>
    </>
  );
}
