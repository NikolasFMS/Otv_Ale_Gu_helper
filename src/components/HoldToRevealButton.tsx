import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Eye, Fingerprint } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { haptics } from '../utils/haptics';

interface HoldToRevealButtonProps {
  label: string;
  holdingLabel?: string;
  idleBadge?: string;
  durationMs?: number;
  variant?: 'hero' | 'compact';
  onReveal: () => void;
  disabled?: boolean;
}

export const HoldToRevealButton: React.FC<HoldToRevealButtonProps> = ({
  label,
  holdingLabel,
  idleBadge = 'HOLD',
  durationMs = 1000,
  variant = 'hero',
  onReveal,
  disabled = false,
}) => {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);

  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const lastStepRef = useRef<number>(0);
  const completedRef = useRef<boolean>(false);

  const cancelHold = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsHolding(false);
    if (!completedRef.current) {
      setProgress(0);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const tick = useCallback(
    (now: number) => {
      const elapsed = now - startTimeRef.current;
      const ratio = Math.min(1, elapsed / durationMs);
      setProgress(ratio);

      const step = Math.floor(ratio * 6);
      if (step > lastStepRef.current && ratio < 1) {
        lastStepRef.current = step;
        soundEngine.holdStep(ratio);
        haptics.holdTick();
      }

      if (ratio >= 1) {
        completedRef.current = true;
        setIsHolding(false);
        rafRef.current = null;
        soundEngine.reveal();
        haptics.reveal();
        onReveal();
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    },
    [durationMs, onReveal]
  );

  const startHold = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (disabled) return;
      e.preventDefault();
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore if unsupported
      }
      completedRef.current = false;
      lastStepRef.current = 0;
      startTimeRef.current = performance.now();
      setIsHolding(true);
      soundEngine.holdStep(0.05);
      haptics.holdTick();
      rafRef.current = requestAnimationFrame(tick);
    },
    [disabled, tick]
  );

  if (variant === 'compact') {
    return (
      <button
        type="button"
        disabled={disabled}
        onPointerDown={startHold}
        onPointerUp={cancelHold}
        onPointerLeave={cancelHold}
        onPointerCancel={cancelHold}
        onContextMenu={(e) => e.preventDefault()}
        className={`relative w-full min-h-[46px] px-4 rounded-xl border-2 border-[#18222F] bg-[#FFFBEB] overflow-hidden flex items-center justify-center gap-2 font-bold text-xs text-[#18222F] shadow-[0_3px_0_#18222F] select-none touch-none cursor-pointer transition-transform ${
          isHolding ? 'scale-[0.985]' : ''
        }`}
      >
        <div
          className="absolute inset-0 bg-[#F8BB0B] origin-left pointer-events-none"
          style={{ transform: `scaleX(${progress})` }}
        />
        <span className="relative z-10 flex items-center gap-2 whitespace-nowrap">
          <Eye className="w-4 h-4 shrink-0" />
          <span>{isHolding && holdingLabel ? holdingLabel : label}</span>
        </span>
      </button>
    );
  }

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <button
        type="button"
        disabled={disabled}
        onPointerDown={startHold}
        onPointerUp={cancelHold}
        onPointerLeave={cancelHold}
        onPointerCancel={cancelHold}
        onContextMenu={(e) => e.preventDefault()}
        aria-label={label}
        className={`relative w-36 h-36 rounded-full border-[3px] border-[#18222F] bg-[#E11D48] text-white shadow-[0_6px_0_#18222F] flex flex-col items-center justify-center gap-1.5 select-none touch-none cursor-pointer transition-transform duration-150 ${
          isHolding ? 'scale-95 bg-[#BE123C]' : 'hover:brightness-105'
        }`}
      >
        <svg
          className="absolute -inset-[9px] w-[calc(100%+18px)] h-[calc(100%+18px)] -rotate-90 pointer-events-none"
          viewBox="0 0 132 132"
        >
          <circle
            cx="66"
            cy="66"
            r={radius}
            fill="none"
            stroke="#18222F"
            strokeOpacity="0.14"
            strokeWidth="7"
          />
          <circle
            cx="66"
            cy="66"
            r={radius}
            fill="none"
            stroke="#F8BB0B"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>

        <Fingerprint
          className={`w-10 h-10 stroke-[2] transition-transform duration-150 ${
            isHolding ? 'scale-110 text-[#F8BB0B]' : 'text-white'
          }`}
        />
        <span className="font-mono-num text-xs font-bold tracking-wide">
          {isHolding ? `${Math.round(progress * 100)}%` : idleBadge}
        </span>
      </button>

      <span className="text-sm font-bold text-[#18222F] text-center">
        {isHolding && holdingLabel ? holdingLabel : label}
      </span>
    </div>
  );
};
