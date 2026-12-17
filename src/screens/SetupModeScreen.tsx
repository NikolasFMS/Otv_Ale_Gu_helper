import React from 'react';
import { ArrowLeft, Check, Flame, Play, Shield } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import type { GameMode, Language } from '../types/game';
import { soundEngine } from '../utils/audio';
import { haptics } from '../utils/haptics';

interface SetupModeScreenProps {
  lang: Language;
  mode: GameMode;
  playerCount: number;
  onSelectMode: (mode: GameMode) => void;
  onBack: () => void;
  onLaunch: () => void;
}

export const SetupModeScreen: React.FC<SetupModeScreenProps> = ({
  lang,
  mode,
  playerCount,
  onSelectMode,
  onBack,
  onLaunch,
}) => {
  const t = TRANSLATIONS[lang];

  const handleSelect = (nextMode: GameMode) => {
    onSelectMode(nextMode);
    soundEngine.tap();
    haptics.tap();
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-5 sm:px-6 pt-4 safe-bottom safe-x overflow-hidden gap-4">
      <div className="shrink-0 space-y-1">
        <div className="text-xs font-bold text-[#64748B]">
          {t.stepModeLabel} · {playerCount}
        </div>
        <h1 className="font-display text-2xl font-extrabold text-[#18222F] leading-tight">
          {t.modeTitle}
        </h1>
      </div>

      {/* Mode cards */}
      <div className="flex-1 min-h-0 flex flex-col justify-center gap-3.5">
        <button
          type="button"
          onClick={() => handleSelect('normal')}
          className={`tactile-btn w-full text-left rounded-2xl border-2 border-[#18222F] p-4 transition-colors cursor-pointer ${
            mode === 'normal'
              ? 'bg-[#F8BB0B] shadow-[0_5px_0_#18222F]'
              : 'bg-white shadow-[0_3px_0_#18222F]'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-white border-2 border-[#18222F] flex items-center justify-center text-[#18222F]">
                <Shield className="w-5 h-5" />
              </div>
              <span className="font-display text-base font-bold text-[#18222F]">
                {t.modeNormal}
              </span>
            </div>
            <div
              className={`w-6 h-6 rounded-full border-2 border-[#18222F] flex items-center justify-center ${
                mode === 'normal' ? 'bg-[#18222F] text-white' : 'bg-white'
              }`}
            >
              {mode === 'normal' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </div>
          </div>
          <p className="text-xs font-semibold text-[#18222F]/80 leading-relaxed mt-3">
            {t.modeNormalDesc}
          </p>
        </button>

        <button
          type="button"
          onClick={() => handleSelect('advanced')}
          className={`tactile-btn w-full text-left rounded-2xl border-2 border-[#18222F] p-4 transition-colors cursor-pointer ${
            mode === 'advanced'
              ? 'bg-[#F8BB0B] shadow-[0_5px_0_#18222F]'
              : 'bg-white shadow-[0_3px_0_#18222F]'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-white border-2 border-[#18222F] flex items-center justify-center text-[#E11D48]">
                <Flame className="w-5 h-5" />
              </div>
              <span className="font-display text-base font-bold text-[#18222F]">
                {t.modeAdvanced}
              </span>
            </div>
            <div
              className={`w-6 h-6 rounded-full border-2 border-[#18222F] flex items-center justify-center ${
                mode === 'advanced' ? 'bg-[#18222F] text-white' : 'bg-white'
              }`}
            >
              {mode === 'advanced' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </div>
          </div>
          <p className="text-xs font-semibold text-[#18222F]/80 leading-relaxed mt-3">
            {t.modeAdvancedDesc}
          </p>
        </button>
      </div>

      {/* Navigation */}
      <div className="shrink-0 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onBack}
          className="tactile-btn min-h-[52px] px-4 rounded-2xl bg-white border-2 border-[#18222F] shadow-[0_3px_0_#18222F] font-bold text-sm text-[#18222F] flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.back}</span>
        </button>

        <button
          type="button"
          onClick={onLaunch}
          className="tactile-btn flex-1 min-h-[52px] px-5 rounded-2xl bg-[#E11D48] text-white border-2 border-[#18222F] shadow-[0_4px_0_#18222F] font-display text-sm font-bold flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <Play className="w-4 h-4 fill-current shrink-0" />
          <span>{t.launchBattle}</span>
        </button>
      </div>
    </div>
  );
};
