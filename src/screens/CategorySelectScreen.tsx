import React from 'react';
import { ChevronRight } from 'lucide-react';
import { TOTAL_QUESTIONS, type QuizCard } from '../data/cards';
import { localizeCategory, TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types/game';

interface CategorySelectScreenProps {
  lang: Language;
  draftCards: QuizCard[];
  usedQuestionKeys: string[];
  reshuffledNotice: boolean;
  onSelectCard: (card: QuizCard) => void;
}

export const CategorySelectScreen: React.FC<CategorySelectScreenProps> = ({
  lang,
  draftCards,
  usedQuestionKeys,
  reshuffledNotice,
  onSelectCard,
}) => {
  const t = TRANSLATIONS[lang];
  const remainingTotal = Math.max(0, TOTAL_QUESTIONS - usedQuestionKeys.length);

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-5 sm:px-6 pt-4 safe-bottom safe-x overflow-hidden gap-3">
      {/* Header */}
      <div className="shrink-0 space-y-1">
        <div className="text-xs font-bold text-[#64748B]">
          {t.roundStep} · {t.deckRemaining}{' '}
          <span className="font-mono-num text-[#18222F]">
            {remainingTotal}/{TOTAL_QUESTIONS}
          </span>
        </div>
        <h1 className="font-display text-2xl font-extrabold text-[#18222F] leading-tight">
          {t.chooseCategoryTitle}
        </h1>
        {reshuffledNotice && (
          <p className="text-xs font-bold text-[#059669] pt-0.5">
            {t.deckReshuffled}
          </p>
        )}
      </div>

      {/* 3 tactile category cards — zero scroll */}
      <div className="flex-1 min-h-0 flex flex-col justify-center gap-3.5">
        {draftCards.map((card, idx) => {
          const leftCount = card.questions.filter(
            (_, qIdx) => !usedQuestionKeys.includes(`${card.id}_${qIdx}`)
          ).length;

          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectCard(card)}
              style={{ animationDelay: `${idx * 55}ms` }}
              className="tactile-btn anim-pop w-full text-left rounded-2xl bg-white border-2 border-[#18222F] shadow-[0_4px_0_#18222F] px-4 py-4 flex items-center justify-between gap-3 cursor-pointer hover:bg-[#FEFCE8]"
            >
              <div className="min-w-0 space-y-1">
                <div className="font-display text-lg font-extrabold text-[#18222F] leading-snug truncate">
                  {localizeCategory(card.category, lang, card.id)}
                </div>
                <div className="text-xs font-semibold text-[#64748B] flex items-center gap-2">
                  <span>
                    {t.penaltyLimit}:{' '}
                    <strong className="font-mono-num text-[#18222F]">
                      {card.penalties}
                    </strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">
                    {leftCount > 0 ? leftCount : 6} {t.questionsLeftOnCard}
                  </span>
                </div>
              </div>

              <div className="w-10 h-10 rounded-xl bg-[#F8BB0B] border-2 border-[#18222F] flex items-center justify-center shrink-0 text-[#18222F]">
                <ChevronRight className="w-5 h-5 stroke-[2.5]" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
