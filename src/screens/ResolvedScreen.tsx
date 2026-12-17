import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { getLocalizedQuestion } from '../data/cardsEn';
import { localizeCategory, TRANSLATIONS } from '../i18n/translations';
import type { ChallengeOutcome, Language } from '../types/game';
import { HoldToRevealButton } from '../components/HoldToRevealButton';

interface ResolvedScreenProps {
  lang: Language;
  outcome: ChallengeOutcome;
  onContinue: () => void;
}

export const ResolvedScreen: React.FC<ResolvedScreenProps> = ({
  lang,
  outcome,
  onContinue,
}) => {
  const t = TRANSLATIONS[lang];
  const [commentVisible, setCommentVisible] = useState(false);
  const locQ = getLocalizedQuestion(
    outcome.cardId,
    outcome.questionIndex ?? -1,
    { text: outcome.questionText, answer: outcome.actualAnswerRaw, comment: outcome.comment },
    lang
  );

  const reasonText = (() => {
    if (outcome.type === 'exact-match') {
      return t.reasonExact(outcome.actualAnswer, outcome.challengerName);
    }
    if (outcome.bidDirection === 'up') {
      return outcome.type === 'challenge-challenger-lost'
        ? t.reasonUpBidderSafe(
            outcome.lastBidValue,
            outcome.actualAnswer,
            outcome.bidderName,
            outcome.challengerName
          )
        : t.reasonUpBidderOver(
            outcome.lastBidValue,
            outcome.actualAnswer,
            outcome.bidderName
          );
    }
    return outcome.type === 'challenge-challenger-lost'
      ? t.reasonDownBidderSafe(
          outcome.lastBidValue,
          outcome.actualAnswer,
          outcome.bidderName,
          outcome.challengerName
        )
      : t.reasonDownBidderUnder(
          outcome.lastBidValue,
          outcome.actualAnswer,
          outcome.bidderName
        );
  })();

  const isExact = outcome.type === 'exact-match';

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-5 sm:px-6 pt-4 safe-bottom safe-x overflow-hidden gap-3">
      {/* Top metadata */}
      <div className="shrink-0 text-center text-xs font-bold text-[#64748B]">
        {localizeCategory(outcome.category, lang, outcome.cardId)} · {t.correctAnswerLabel}
      </div>

      {/* Main Answer & Verdict card */}
      <div className="flex-1 min-h-0 flex flex-col justify-center gap-3">
        <div className="rounded-2xl bg-white border-2 border-[#18222F] shadow-[0_5px_0_#18222F] p-5 text-center space-y-3 anim-pop">
          <div className="font-mono-num text-5xl sm:text-[54px] font-extrabold text-[#E11D48] leading-none tracking-tight">
            {outcome.actualAnswerRaw}
          </div>

          <div
            className={`inline-block text-xs font-extrabold px-3 py-1 rounded-lg border border-[#18222F]/20 ${
              isExact
                ? 'bg-[#ECFDF5] text-[#047857]'
                : 'bg-[#FFF1F2] text-[#BE123C]'
            }`}
          >
            {isExact
              ? `${t.penaltyRemoved} · ${outcome.challengerName}`
              : `${t.penaltyGiven} · ${outcome.loserName}`}
          </div>

          <p className="text-sm font-bold text-[#334155] leading-snug">
            {reasonText}
          </p>
        </div>

        {/* Hidden Goose Commentary — Hold to reveal */}
        {locQ.comment && (
          <div className="shrink-0">
            {commentVisible ? (
              <div className="rounded-2xl bg-[#FEF3C7] border-2 border-[#18222F] p-3.5 space-y-1 anim-pop">
                <div className="text-[11px] font-extrabold text-[#92400E]">
                  {t.gooseCommentTitle}
                </div>
                <p className="text-xs font-semibold text-[#18222F] leading-relaxed">
                  {locQ.comment}
                </p>
              </div>
            ) : (
              <HoldToRevealButton
                variant="compact"
                durationMs={650}
                label={t.holdForComment}
                holdingLabel={t.holdingLabel}
                onReveal={() => setCommentVisible(true)}
              />
            )}
          </div>
        )}
      </div>

      {/* Bottom CTA -> Scoreboard step */}
      <div className="shrink-0">
        <button
          type="button"
          onClick={onContinue}
          className="tactile-btn w-full min-h-[52px] px-5 rounded-2xl bg-[#18222F] text-white border-2 border-[#18222F] shadow-[0_4px_0_#000] font-display text-sm font-bold flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <span>{t.toScoreboard}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
