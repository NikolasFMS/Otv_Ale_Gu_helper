import React, { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Gavel,
  List,
  Pause,
  Play,
  RotateCcw,
  Target,
  Undo2,
  X,
} from 'lucide-react';
import type { QuizCard } from '../data/cards';
import { getLocalizedCard } from '../data/cardsEn';
import { TRANSLATIONS } from '../i18n/translations';
import type {
  BidDirection,
  BidEntry,
  GameMode,
  Language,
  Player,
} from '../types/game';
import { soundEngine } from '../utils/audio';
import { haptics } from '../utils/haptics';

interface BiddingScreenProps {
  lang: Language;
  card: QuizCard;
  questionIndex: number;
  gameMode: GameMode;
  activePlayer: Player;
  bids: BidEntry[];
  bidDirection: BidDirection;
  timerRemaining: number;
  timerRunning: boolean;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onSubmitBid: (value: number) => void;
  onUndoBid: () => void;
  onToggleDirection: () => void;
  onChallenge: () => void;
  onExactMatch: () => void;
}

const DELTAS = [1, 5, 10, 50, 100];

export const BiddingScreen: React.FC<BiddingScreenProps> = ({
  lang,
  card,
  questionIndex,
  gameMode,
  activePlayer,
  bids,
  bidDirection,
  timerRemaining,
  timerRunning,
  onToggleTimer,
  onResetTimer,
  onSubmitBid,
  onUndoBid,
  onToggleDirection,
  onChallenge,
  onExactMatch,
}) => {
  const t = TRANSLATIONS[lang];
  const localizedCard = getLocalizedCard(card, lang);
  const question = localizedCard.questions[questionIndex];
  const lastBid = bids.length > 0 ? bids[bids.length - 1] : null;

  const [inputValue, setInputValue] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorKey, setErrorKey] = useState(0);
  const [showLog, setShowLog] = useState(false);

  const showError = (msg: string) => {
    setErrorMsg(msg);
    setErrorKey((k) => k + 1);
    soundEngine.penalty();
    haptics.penalty();
  };

  const handleQuickDelta = (step: number) => {
    const signed = bidDirection === 'up' ? step : -step;
    const parsed = parseInt(inputValue, 10);
    let base = Number.isNaN(parsed) ? (lastBid ? lastBid.value : 0) : parsed;
    const next = Math.max(0, base + signed);
    setInputValue(String(next));
    setErrorMsg(null);
    soundEngine.tap();
    haptics.tap();
  };

  const handleBidSubmit = () => {
    const val = parseInt(inputValue, 10);
    if (Number.isNaN(val)) {
      showError(t.errEnterNumber);
      return;
    }

    if (lastBid) {
      if (bidDirection === 'up' && val <= lastBid.value) {
        showError(`${t.errMustBeHigher} ${lastBid.value}`);
        return;
      }
      if (bidDirection === 'down' && val >= lastBid.value) {
        showError(`${t.errMustBeLower} ${lastBid.value}`);
        return;
      }
    }

    setErrorMsg(null);
    setInputValue('');
    onSubmitBid(val);
  };

  const handleChallengeClick = () => {
    if (!lastBid) {
      showError(t.errNeedBidFirst);
      return;
    }
    setErrorMsg(null);
    onChallenge();
  };

  const isUrgent = timerRemaining <= 5 && timerRemaining > 0;
  const timerRatio = Math.max(0, Math.min(1, timerRemaining / 30));

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-5 sm:px-6 pt-3.5 safe-bottom safe-x overflow-hidden gap-2.5">
      {/* Top: Metadata + Compact Timer */}
      <div className="shrink-0 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 flex items-center gap-1.5 text-xs font-bold text-[#64748B] truncate">
            <span className="truncate">{localizedCard.category}</span>
            <span aria-hidden="true">·</span>
            <span
              className={`font-extrabold whitespace-nowrap ${
                bidDirection === 'up' ? 'text-[#E11D48]' : 'text-[#0284C7]'
              }`}
            >
              {bidDirection === 'up' ? t.directionUp : t.directionDown}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className={`font-mono-num text-base font-bold px-2 py-0.5 rounded-lg border border-[#18222F]/20 bg-white ${
                isUrgent ? 'text-[#E11D48] anim-urgent' : 'text-[#18222F]'
              }`}
            >
              {String(timerRemaining).padStart(2, '0')}s
            </span>
            <button
              type="button"
              onClick={onToggleTimer}
              aria-label={timerRunning ? t.timerPause : t.timerResume}
              className="tactile-btn w-8 h-8 rounded-lg bg-white border-2 border-[#18222F] flex items-center justify-center text-[#18222F] cursor-pointer"
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={onResetTimer}
              aria-label="Reset timer"
              className="tactile-btn w-8 h-8 rounded-lg bg-white border-2 border-[#18222F] flex items-center justify-center text-[#18222F] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="h-1.5 w-full rounded-full bg-[#18222F]/12 overflow-hidden">
          <div
            className={`h-full origin-left transition-transform duration-300 ${
              isUrgent ? 'bg-[#E11D48]' : 'bg-[#18222F]'
            }`}
            style={{ transform: `scaleX(${timerRatio})` }}
          />
        </div>
      </div>

      {/* Middle: Question + Active Turn & Current Bid */}
      <div className="flex-1 min-h-0 flex flex-col justify-center gap-2.5">
        <div className="rounded-2xl bg-white border-2 border-[#18222F] shadow-[0_4px_0_#18222F] px-4 py-3.5">
          <p className="text-[15px] sm:text-base font-extrabold text-[#18222F] leading-snug">
            {question.text}
          </p>
        </div>

        {/* Turn + Current Bid compact card */}
        <div className="rounded-2xl bg-[#FEF3C7] border-2 border-[#18222F] px-3.5 py-2.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[11px] font-bold text-[#64748B]">
              {t.currentTurn}
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span
                className="w-3.5 h-3.5 rounded-full border-2 border-[#18222F] shrink-0"
                style={{ backgroundColor: activePlayer.color }}
              />
              <span className="font-display text-sm font-bold text-[#18222F] truncate">
                {activePlayer.name}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <div className="text-right">
              <div className="text-[11px] font-bold text-[#64748B]">
                {lastBid ? lastBid.playerName : t.noBidsYet}
              </div>
              <div className="font-mono-num text-xl font-extrabold text-[#E11D48] leading-tight">
                {lastBid ? lastBid.value : '—'}
              </div>
            </div>

            {bids.length > 0 && (
              <div className="flex items-center gap-1 pl-1">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    setShowLog(true);
                  }}
                  aria-label={t.bidHistoryBtn}
                  className="tactile-btn w-9 h-9 rounded-xl bg-white border-2 border-[#18222F] flex items-center justify-center text-[#18222F] cursor-pointer"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onUndoBid}
                  aria-label={t.undoBid}
                  title={t.undoBid}
                  className="tactile-btn w-9 h-9 rounded-xl bg-white border-2 border-[#18222F] flex items-center justify-center text-[#18222F] cursor-pointer"
                >
                  <Undo2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Thumb-Zone Controls */}
      <div className="shrink-0 space-y-2">
        {errorMsg && (
          <div
            key={errorKey}
            className="text-xs font-extrabold text-[#E11D48] text-center anim-shake"
          >
            {errorMsg}
          </div>
        )}

        {/* Input + Submit */}
        <div className="flex items-stretch gap-2">
          <input
            type="number"
            inputMode="numeric"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              if (errorMsg) setErrorMsg(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleBidSubmit();
            }}
            placeholder={
              lastBid
                ? bidDirection === 'up'
                  ? `> ${lastBid.value}`
                  : `< ${lastBid.value}`
                : t.bidPlaceholder
            }
            className="flex-1 min-w-0 min-h-[48px] px-3.5 rounded-xl bg-white border-2 border-[#18222F] font-mono-num text-lg font-bold text-[#18222F] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#F8BB0B]"
          />
          <button
            type="button"
            onClick={handleBidSubmit}
            className="tactile-btn min-h-[48px] px-4 rounded-xl bg-[#F8BB0B] border-2 border-[#18222F] shadow-[0_3px_0_#18222F] font-display text-xs font-bold text-[#18222F] cursor-pointer whitespace-nowrap"
          >
            {t.placeBid}
          </button>
        </div>

        {/* Quick delta row */}
        <div className="grid grid-cols-5 gap-1.5">
          {DELTAS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => handleQuickDelta(d)}
              className="tactile-btn min-h-[38px] rounded-xl bg-white border-2 border-[#18222F] shadow-[0_2px_0_#18222F] font-mono-num text-xs font-bold text-[#18222F] cursor-pointer"
            >
              {bidDirection === 'up' ? `+${d}` : `−${d}`}
            </button>
          ))}
        </div>

        {/* Primary Challenge Button */}
        <button
          type="button"
          onClick={handleChallengeClick}
          disabled={!lastBid}
          className="tactile-btn w-full min-h-[52px] px-4 rounded-2xl bg-[#E11D48] text-white border-2 border-[#18222F] shadow-[0_4px_0_#18222F] font-display text-sm font-bold flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap disabled:opacity-45"
        >
          <Gavel className="w-4 h-4 stroke-[2.5] shrink-0" />
          <span>{t.challengeBtn}</span>
        </button>

        {/* Advanced mode row */}
        {gameMode === 'advanced' && (
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onToggleDirection}
              className="tactile-btn min-h-[42px] px-3 rounded-xl bg-white border-2 border-[#18222F] shadow-[0_2px_0_#18222F] text-xs font-extrabold text-[#18222F] flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              {bidDirection === 'up' ? (
                <>
                  <ArrowDownRight className="w-4 h-4 text-[#0284C7]" />
                  <span>{t.switchToDown}</span>
                </>
              ) : (
                <>
                  <ArrowUpRight className="w-4 h-4 text-[#E11D48]" />
                  <span>{t.switchToUp}</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={!lastBid}
              onClick={onExactMatch}
              className="tactile-btn min-h-[42px] px-3 rounded-xl bg-[#FEF3C7] border-2 border-[#18222F] shadow-[0_2px_0_#18222F] text-xs font-extrabold text-[#18222F] flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap disabled:opacity-45"
            >
              <Target className="w-4 h-4 text-[#D97706]" />
              <span>{t.exactMatch}</span>
            </button>
          </div>
        )}
      </div>

      {/* Compact Bid Log modal */}
      {showLog && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-[#18222F]/55 backdrop-blur-[2px] anim-backdrop"
          onClick={() => setShowLog(false)}
        >
          <div
            className="w-full max-w-[380px] max-h-[65dvh] rounded-2xl bg-[#FFFBEB] border-2 border-[#18222F] shadow-[0_8px_0_#18222F] flex flex-col overflow-hidden anim-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b-2 border-[#18222F]/15 flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-[#18222F]">
                {t.bidHistoryBtn}
              </h3>
              <button
                type="button"
                onClick={() => setShowLog(false)}
                className="w-8 h-8 rounded-lg bg-white border-2 border-[#18222F] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-y-auto p-4 space-y-2">
              {bids.length === 0 ? (
                <p className="text-xs font-semibold text-[#64748B] text-center py-4">
                  {t.bidHistoryEmpty}
                </p>
              ) : (
                bids.map((b, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-white border border-[#18222F]/20 px-3 py-2 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono-num text-xs font-bold text-[#94A3B8]">
                        {i + 1}.
                      </span>
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-[#18222F] shrink-0"
                        style={{ backgroundColor: b.playerColor }}
                      />
                      <span className="text-sm font-bold text-[#18222F] truncate">
                        {b.playerName}
                      </span>
                    </div>
                    <span className="font-mono-num text-base font-extrabold text-[#E11D48]">
                      {b.value}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
