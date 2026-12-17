import React from 'react';
import { getLocalizedQuestion } from '../data/cardsEn';
import { localizeCategory, TRANSLATIONS } from '../i18n/translations';
import type { ChallengeOutcome, Language } from '../types/game';
import { HoldToRevealButton } from '../components/HoldToRevealButton';

interface VerdictHoldScreenProps {
  lang: Language;
  outcome: ChallengeOutcome;
  onRevealed: () => void;
}

export const VerdictHoldScreen: React.FC<VerdictHoldScreenProps> = ({
  lang,
  outcome,
  onRevealed,
}) => {
  const t = TRANSLATIONS[lang];
  const locQ = getLocalizedQuestion(
    outcome.cardId,
    outcome.questionIndex ?? -1,
    { text: outcome.questionText, answer: outcome.actualAnswerRaw, comment: outcome.comment },
    lang
  );

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-5 sm:px-6 pt-4 safe-bottom safe-x overflow-hidden gap-4">
      {/* Header */}
      <div className="shrink-0 text-center space-y-1">
        <div className="text-xs font-bold text-[#64748B]">
          {localizeCategory(outcome.category, lang, outcome.cardId)} · {t.verdictHoldBadge}
        </div>
        <h1 className="font-display text-2xl font-extrabold text-[#18222F] leading-tight [text-wrap:balance]">
          {t.verdictHoldTitle}
        </h1>
      </div>

      {/* Dispute summary card */}
      <div className="shrink-0 rounded-2xl bg-white border-2 border-[#18222F] shadow-[0_4px_0_#18222F] p-4 space-y-2.5 text-center">
        <p className="text-sm font-extrabold text-[#18222F] leading-snug">
          {locQ.text}
        </p>
        <div className="pt-2 border-t border-[#18222F]/12 text-xs font-bold text-[#475569]">
          {outcome.type === 'exact-match' ? (
            <span>
              <strong className="text-[#18222F]">{outcome.challengerName}</strong>{' '}
              {t.verdictHoldExact}
            </span>
          ) : (
            <span>
              <strong className="text-[#18222F]">{outcome.challengerName}</strong>{' '}
              {t.verdictHoldChallenger}{' '}
              <strong className="font-mono-num text-[#E11D48]">
                {outcome.lastBidValue}
              </strong>{' '}
              ({outcome.bidderName})
            </span>
          )}
        </div>
      </div>

      {/* Center focal Hold-to-Reveal trigger */}
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center">
        <HoldToRevealButton
          variant="hero"
          durationMs={950}
          idleBadge={lang === 'ru' ? 'ЖМИ' : 'HOLD'}
          label={t.holdButtonLabel}
          holdingLabel={t.holdingLabel}
          onReveal={onRevealed}
        />
      </div>
    </div>
  );
};
