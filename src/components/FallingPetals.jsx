import { useMemo } from 'react';

const COLORS = ['#9B1C2E', '#C97C86', '#B89048', '#D4A67A', '#7A1322'];

export default function FallingPetals() {
  const petals = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const size = 12 + Math.random() * 16;
      const left = Math.random() * 100;
      const dur = 10 + Math.random() * 10;
      const delay = Math.random() * dur;
      const sway = -30 + Math.random() * 60;
      const spin = 180 + Math.random() * 360;
      const op = 0.4 + Math.random() * 0.4;
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];

      return {
        key: i,
        style: {
          left: `${left}%`,
          width: `${size}px`,
          height: `${size}px`,
          '--tt-d': `${dur}s`,
          '--tt-delay': `${delay}s`,
          '--tt-sway': `${sway}px`,
          '--tt-spin': `${spin}deg`,
          '--tt-op': op,
        },
        color,
      };
    });
  }, []);

  return (
    <div className="tt-petals-layer" id="petals-layer">
      {petals.map((p) => (
        <div key={p.key} className="tt-petal" style={p.style}>
          <svg viewBox="0 0 24 24" fill={p.color}>
            <path d="M12 2C6 2 2 8 2 12c0 6 4 10 10 10 2-4 2-8 0-12 4 2 8 2 10 0C22 6 18 2 12 2z" opacity="0.7" />
          </svg>
        </div>
      ))}
    </div>
  );
}
