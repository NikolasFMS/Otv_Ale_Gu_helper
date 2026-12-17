import React from 'react';
import { Play, RotateCcw, Trash2 } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types/game';
import { GooseLogo } from '../components/GooseLogo';

interface HomeScreenProps {
  lang: Language;
  hasSavedGame: boolean;
  onStartNew: () => void;
  onContinue: () => void;
  onRequestDeleteSaved: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  lang,
  hasSavedGame,
  onStartNew,
  onContinue,
  onRequestDeleteSaved,
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-6 pt-6 safe-bottom safe-x overflow-hidden">
      {/* Center Hero Brand Anchor */}
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center text-center gap-4">
        <div className="rounded-[28px] overflow-hidden border-[3px] border-[#18222F] shadow-[0_8px_0_#18222F] bg-[#F8BB0B] anim-float">
          <GooseLogo size={136} alt={t.appName} />
        </div>

        <div className="space-y-2 max-w-[320px]">
          <p className="font-display text-xs font-bold tracking-wider uppercase text-[#18222F]/70">
            {t.appTitleTop}
          </p>
          <h1 className="font-display text-[28px] sm:text-[30px] font-extrabold leading-[1.08] text-[#18222F] [text-wrap:balance]">
            {t.appTitleMain}
          </h1>
          <p className="text-sm font-semibold text-[#475569] leading-snug pt-0.5 [text-wrap:balance]">
            {t.subtitle}
          </p>
        </div>
      </div>

      {/* Bottom Thumb-Zone Actions: ONLY Start Game + (if saved) Continue & Delete */}
      <div className="shrink-0 space-y-3 pt-4">
        {hasSavedGame && (
          <div className="flex items-stretch gap-2.5">
            <button
              type="button"
              onClick={onContinue}
              className="tactile-btn flex-1 min-h-[54px] px-5 rounded-2xl bg-[#E11D48] text-white border-2 border-[#18222F] shadow-[0_4px_0_#18222F] font-display text-sm font-bold flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4 stroke-[2.5] shrink-0" />
              <span>{t.continueGame}</span>
            </button>

            <button
              type="button"
              onClick={onRequestDeleteSaved}
              aria-label={t.deleteSavedTitle}
              title={t.deleteSavedTitle}
              className="tactile-btn min-h-[54px] min-w-[54px] rounded-2xl bg-white text-[#E11D48] border-2 border-[#18222F] shadow-[0_4px_0_#18222F] flex items-center justify-center cursor-pointer shrink-0 hover:bg-[#FFF1F2]"
            >
              <Trash2 className="w-5 h-5 stroke-[2.3]" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={onStartNew}
          className={`tactile-btn w-full min-h-[54px] px-5 rounded-2xl border-2 border-[#18222F] shadow-[0_4px_0_#18222F] font-display text-sm font-bold flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap ${
            hasSavedGame
              ? 'bg-[#F8BB0B] text-[#18222F]'
              : 'bg-[#E11D48] text-white'
          }`}
        >
          <Play className="w-4 h-4 fill-current shrink-0" />
          <span>{t.startGame}</span>
        </button>
      </div>
    </div>
  );
};
