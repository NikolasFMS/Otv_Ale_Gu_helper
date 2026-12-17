import React from 'react';
import { Settings } from 'lucide-react';
import type { Language } from '../types/game';
import { GooseLogo } from './GooseLogo';

interface AppHeaderProps {
  isHome: boolean;
  lang: Language;
  onLogoClick: () => void;
  onToggleLang: () => void;
  onOpenSettings: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  isHome,
  lang,
  onLogoClick,
  onToggleLang,
  onOpenSettings,
}) => {
  return (
    <header className="safe-top safe-x shrink-0 bg-[#F8BB0B] border-b-2 border-[#18222F] px-5">
      <div className="h-[56px] flex items-center justify-between gap-3">
        {/* Left: Logo button — inactive on Home, triggers Exit modal elsewhere */}
        <button
          type="button"
          onClick={isHome ? undefined : onLogoClick}
          disabled={isHome}
          aria-label={isHome ? 'Alexander Goose' : 'Exit to Home'}
          className={`flex items-center gap-2.5 min-h-[44px] pr-2 rounded-xl transition-transform ${
            isHome
              ? 'cursor-default opacity-100'
              : 'cursor-pointer tactile-btn hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#18222F]'
          }`}
        >
          <span className="rounded-xl overflow-hidden border-2 border-[#18222F] shadow-[0_2px_0_#18222F] bg-[#18222F] block">
            <GooseLogo size={34} />
          </span>
          <span className="font-display text-sm font-bold tracking-tight text-[#18222F] whitespace-nowrap">
            {lang === 'ru' ? 'Алекс Гусь' : 'Alex Goose'}
          </span>
        </button>

        {/* Right: ONLY Language toggle (RU/EN) + Settings gear */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language"
            className="tactile-btn min-h-[40px] min-w-[48px] px-3 rounded-xl bg-[#FFFBEB] border-2 border-[#18222F] shadow-[0_2px_0_#18222F] font-mono-num text-xs font-bold text-[#18222F] flex items-center justify-center whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#18222F]"
          >
            {lang === 'ru' ? 'RU' : 'EN'}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label={lang === 'ru' ? 'Настройки' : 'Settings'}
            className="tactile-btn min-h-[40px] min-w-[40px] rounded-xl bg-[#FFFBEB] border-2 border-[#18222F] shadow-[0_2px_0_#18222F] text-[#18222F] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#18222F]"
          >
            <Settings className="w-5 h-5 stroke-[2.2]" />
          </button>
        </div>
      </div>
    </header>
  );
};
