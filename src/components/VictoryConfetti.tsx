import React from 'react';

interface ConfettiPiece {
  left: number;
  color: string;
  width: number;
  height: number;
  dx: number;
  rot: number;
  delay: number;
  dur: number;
  round: boolean;
}

const COLORS = ['#F8BB0B', '#E11D48', '#059669', '#0284C7', '#18222F', '#F97316'];

const PIECES: ConfettiPiece[] = Array.from({ length: 30 }, (_, i) => {
  const spread = ((i % 10) + 0.5) * 9.5 + ((i * 7) % 5);
  return {
    left: Math.min(95, Math.max(5, spread)),
    color: COLORS[i % COLORS.length],
    width: i % 3 === 0 ? 8 : 10,
    height: i % 3 === 0 ? 8 : 5,
    dx: ((i % 2 === 0 ? 1 : -1) * (18 + ((i * 13) % 44))),
    rot: (i % 2 === 0 ? 1 : -1) * (240 + ((i * 37) % 360)),
    delay: (i % 10) * 0.08 + Math.floor(i / 10) * 0.22,
    dur: 1.9 + (i % 5) * 0.28,
    round: i % 4 === 0,
  };
});

export const VictoryConfetti: React.FC = () => {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-20"
      aria-hidden="true"
    >
      {PIECES.map((p, idx) => (
        <span
          key={idx}
          className="anim-confetti absolute top-0 block border border-[#18222F]/25"
          style={
            {
              left: `${p.left}%`,
              width: `${p.width}px`,
              height: `${p.height}px`,
              backgroundColor: p.color,
              borderRadius: p.round ? '9999px' : '2px',
              '--confetti-dx': `${p.dx}px`,
              '--confetti-rot': `${p.rot}deg`,
              '--confetti-delay': `${p.delay}s`,
              '--confetti-dur': `${p.dur}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
