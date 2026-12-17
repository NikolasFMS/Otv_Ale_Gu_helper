import React from 'react';
import { Check } from 'lucide-react';
import type { QuizCard } from '../data/cards';
import { getLocalizedCard } from '../data/cardsEn';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, Player } from '../types/game';

interface QuestionSelectScreenProps {
  lang: Language;
  card: QuizCard;
  questionsPlayedOnCard: boolean[];
  players: Player[];
  onSelectQuestion: (index: number) => void;
}

export const QuestionSelectScreen: React.FC<QuestionSelectScreenProps> = ({
  lang,
  card,
  questionsPlayedOnCard,
  players,
  onSelectQuestion,
}) => {
  const t = TRANSLATIONS[lang];
  const localizedCard = getLocalizedCard(card, lang);
  const limit = card.penalties || 4;

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-5 sm:px-6 pt-4 safe-bottom safe-x overflow-hidden gap-3">
      {/* Compact heading */}
      <div className="shrink-0 flex items-baseline justify-between gap-2">
        <div className="min-w-0">
          <div className="text-xs font-bold text-[#64748B] truncate">
            {localizedCard.category} · {t.penaltyLimit}:{' '}
            <span className="font-mono-num text-[#18222F]">{limit}</span>
          </div>
          <h1 className="font-display text-xl font-extrabold text-[#18222F] leading-tight">
            {t.chooseQuestionTitle}
          </h1>
        </div>
      </div>

      {/* 6 questions evenly fitted in one phone screen without scrolling */}
      <div className="flex-1 min-h-0 grid grid-rows-6 gap-2 pb-1">
        {localizedCard.questions.map((q, idx) => {
          const isPlayed = questionsPlayedOnCard[idx];
          return (
            <button
              key={idx}
              type="button"
              disabled={isPlayed}
              onClick={() => onSelectQuestion(idx)}
              className={`tactile-btn w-full h-full px-3 rounded-xl border-2 text-left flex items-center gap-3 overflow-hidden transition-colors ${
                isPlayed
                  ? 'bg-[#F1F5F9] border-[#CBD5E1] text-[#94A3B8] cursor-not-allowed'
                  : 'bg-white border-[#18222F] shadow-[0_3px_0_#18222F] text-[#18222F] cursor-pointer hover:bg-[#FEFCE8]'
              }`}
            >
              <span
                className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center font-mono-num text-xs font-bold shrink-0 ${
                  isPlayed
                    ? 'bg-[#E2E8F0] border-[#CBD5E1] text-[#94A3B8]'
                    : 'bg-[#F8BB0B] border-[#18222F] text-[#18222F]'
                }`}
              >
                {isPlayed ? <Check className="w-3.5 h-3.5" /> : idx + 1}
              </span>

              <span
                className={`text-xs sm:text-[13px] font-bold leading-snug line-clamp-2 flex-1 ${
                  isPlayed ? 'line-through' : ''
                }`}
              >
                {q.text}
              </span>
            </button>
          );
        })}
      </div>

      {/* Compact bottom player penalty strip */}
      <div className="shrink-0 pt-1 border-t border-[#18222F]/15 flex items-center gap-3 overflow-x-auto no-scrollbar px-1">
        {players.map((p) => {
          const isOut = p.penalties >= limit;
          return (
            <div
              key={p.id}
              className={`flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 ${
                isOut ? 'text-[#E11D48]' : 'text-[#18222F]'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full border border-[#18222F] shrink-0"
                style={{ backgroundColor: p.color }}
              />
              <span className="max-w-[76px] truncate">{p.name}</span>
              <span className="font-mono-num">
                {p.penalties}/{limit}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
