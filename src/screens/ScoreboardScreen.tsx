import React from 'react';
import { ArrowRight, Trophy } from 'lucide-react';
import type { QuizCard } from '../data/cards';
import { localizeCategory, TRANSLATIONS } from '../i18n/translations';
import type { Language, Player } from '../types/game';

interface ScoreboardScreenProps {
  lang: Language;
  card: QuizCard;
  players: Player[];
  willEndRound: boolean;
  onContinue: () => void;
}

export const ScoreboardScreen: React.FC<ScoreboardScreenProps> = ({
  lang,
  card,
  players,
  willEndRound,
  onContinue,
}) => {
  const t = TRANSLATIONS[lang];
  const limit = card.penalties || 4;
  const sorted = [...players].sort((a, b) => a.penalties - b.penalties);

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-5 sm:px-6 pt-4 safe-bottom safe-x overflow-hidden gap-3">
      <div className="shrink-0 space-y-1">
        <div className="text-xs font-bold text-[#64748B]">
          {localizeCategory(card.category, lang, card.id)} · {t.scoreboardSubtitle}:{' '}
          <span className="font-mono-num text-[#18222F]">{limit}</span>
        </div>
        <h1 className="font-display text-2xl font-extrabold text-[#18222F] leading-tight">
          {t.scoreboardTitle}
        </h1>
      </div>

      {/* Players standings list */}
      <div className="flex-1 min-h-0 overflow-y-auto px-0.5 pb-2 space-y-2.5">
        {sorted.map((p, idx) => {
          const isOut = p.penalties >= limit;
          const fillRatio = Math.min(1, p.penalties / limit);
          return (
            <div
              key={p.id}
              style={{ animationDelay: `${idx * 45}ms` }}
              className={`anim-pop rounded-2xl border-2 border-[#18222F] px-3.5 py-3 space-y-2 ${
                isOut ? 'bg-[#FFF1F2]' : 'bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-3.5 h-3.5 rounded-full border-2 border-[#18222F] shrink-0"
                    style={{ backgroundColor: p.color }}
                  />
                  <span className="font-bold text-sm text-[#18222F] truncate">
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

              <div className="h-2 rounded-full bg-[#F1F5F9] overflow-hidden border border-[#18222F]/15">
                <div
                  className={`h-full origin-left transition-transform duration-300 ${
                    isOut ? 'bg-[#E11D48]' : 'bg-[#F8BB0B]'
                  }`}
                  style={{ transform: `scaleX(${fillRatio})` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="shrink-0">
        <button
          type="button"
          onClick={onContinue}
          className="tactile-btn w-full min-h-[52px] px-5 rounded-2xl bg-[#E11D48] text-white border-2 border-[#18222F] shadow-[0_4px_0_#18222F] font-display text-sm font-bold flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
        >
          {willEndRound ? (
            <>
              <Trophy className="w-4 h-4 shrink-0" />
              <span>{t.finishRoundBtn}</span>
            </>
          ) : (
            <>
              <span>{t.nextQuestionBtn}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
