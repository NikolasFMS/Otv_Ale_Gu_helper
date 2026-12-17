import React from 'react';
import { Crown, Home, RefreshCw, Trophy } from 'lucide-react';
import type { QuizCard } from '../data/cards';
import { localizeCategory, TRANSLATIONS } from '../i18n/translations';
import type { Language, Player } from '../types/game';
import { VictoryConfetti } from '../components/VictoryConfetti';

interface RoundOverScreenProps {
  lang: Language;
  card: QuizCard;
  players: Player[];
  onNextRound: () => void;
  onGoHome: () => void;
}

export const RoundOverScreen: React.FC<RoundOverScreenProps> = ({
  lang,
  card,
  players,
  onNextRound,
  onGoHome,
}) => {
  const t = TRANSLATIONS[lang];
  const limit = card.penalties || 4;
  const sorted = [...players].sort((a, b) => a.penalties - b.penalties);
  const minPenalties = sorted[0]?.penalties ?? 0;
  const leaders = sorted.filter((p) => p.penalties === minPenalties);

  return (
    <div className="relative flex-1 min-h-0 flex flex-col justify-between px-5 sm:px-6 pt-4 safe-bottom safe-x overflow-hidden gap-3">
      {/* Celebratory Confetti Overlay */}
      <VictoryConfetti />

      {/* Winner Hero with Animated Trophy & Radiant Ring */}
      <div className="relative z-10 shrink-0 rounded-2xl bg-[#F8BB0B] border-2 border-[#18222F] shadow-[0_5px_0_#18222F] p-4 text-center space-y-1.5 anim-pop overflow-hidden">
        <div className="relative w-14 h-14 mx-auto flex items-center justify-center">
          <span
            className="anim-victory-ring absolute inset-0 rounded-2xl border-2 border-white/80 pointer-events-none"
            aria-hidden="true"
          />
          <div className="anim-trophy relative w-14 h-14 rounded-2xl bg-white border-2 border-[#18222F] shadow-[0_3px_0_#18222F] flex items-center justify-center text-[#D97706]">
            <Trophy className="w-7 h-7 stroke-[2.3]" />
          </div>
        </div>

        <div className="text-xs font-bold text-[#18222F]/75 pt-0.5">
          {localizeCategory(card.category, lang, card.id)} · {t.cardFinished}
        </div>
        <h1 className="font-display text-xl font-extrabold text-[#18222F]">
          {t.roundOverTitle}
        </h1>
        <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-xl bg-white/85 border border-[#18222F]/20 text-sm font-extrabold text-[#18222F]">
          <Crown className="w-4 h-4 text-[#E11D48] shrink-0" />
          <span className="truncate max-w-[230px]">
            {leaders.map((l) => l.name).join(', ')}
          </span>
        </div>
      </div>

      {/* Final breakdown with staggered pop-in */}
      <div className="relative z-10 flex-1 min-h-0 overflow-y-auto px-0.5 pb-2 space-y-2">
        {sorted.map((p, idx) => {
          const isOut = p.penalties >= limit;
          const isLeader = p.penalties === minPenalties;
          return (
            <div
              key={p.id}
              style={{ animationDelay: `${140 + idx * 65}ms` }}
              className={`anim-pop rounded-xl border-2 border-[#18222F] px-3.5 py-2.5 flex items-center justify-between gap-2 shadow-[0_2px_0_#18222F] ${
                isLeader ? 'bg-[#FEF9C3]' : 'bg-white'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="w-3.5 h-3.5 rounded-full border-2 border-[#18222F] shrink-0"
                  style={{ backgroundColor: p.color }}
                />
                <span className="text-sm font-extrabold text-[#18222F] truncate">
                  {p.name}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0 text-xs font-bold">
                <span className={isOut ? 'text-[#E11D48]' : 'text-[#059669]'}>
                  {isOut ? t.eliminatedTag : t.inGameTag}
                </span>
                <span className="font-mono-num text-sm font-extrabold text-[#18222F]">
                  {p.penalties}/{limit}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Actions */}
      <div className="relative z-10 shrink-0 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onGoHome}
          className="tactile-btn min-h-[52px] px-4 rounded-2xl bg-white border-2 border-[#18222F] shadow-[0_3px_0_#18222F] font-bold text-sm text-[#18222F] flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <Home className="w-4 h-4" />
          <span>{t.goHomeBtn}</span>
        </button>

        <button
          type="button"
          onClick={onNextRound}
          className="tactile-btn flex-1 min-h-[52px] px-5 rounded-2xl bg-[#E11D48] text-white border-2 border-[#18222F] shadow-[0_4px_0_#18222F] font-display text-sm font-bold flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <RefreshCw className="w-4 h-4 shrink-0" />
          <span>{t.nextRoundBtn}</span>
        </button>
      </div>
    </div>
  );
};
