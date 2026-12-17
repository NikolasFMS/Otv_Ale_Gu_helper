import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  History,
  RefreshCw,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Smartphone,
  Sun,
  Vibrate,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { TOTAL_QUESTIONS } from '../data/cards';
import { getLocalizedQuestion } from '../data/cardsEn';
import { localizeCategory, TRANSLATIONS } from '../i18n/translations';
import type { AppSettings, HistoryItem } from '../types/game';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { wakeLockManager } from '../utils/wakeLock';
import { soundEngine } from '../utils/audio';
import { haptics } from '../utils/haptics';
import { HoldToRevealButton } from './HoldToRevealButton';
import { ConfirmModal } from './ConfirmModal';

interface SettingsModalProps {
  open: boolean;
  settings: AppSettings;
  usedQuestionCount: number;
  history: HistoryItem[];
  onClose: () => void;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onResetDeck: () => void;
  onReinstall: () => Promise<void>;
}

type SettingsTab = 'general' | 'rules' | 'history';

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  settings,
  usedQuestionCount,
  history,
  onClose,
  onUpdateSettings,
  onResetDeck,
  onReinstall,
}) => {
  const t = TRANSLATIONS[settings.lang];
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const [tab, setTab] = useState<SettingsTab>('general');
  const [searchQuery, setSearchQuery] = useState('');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [confirmReinstall, setConfirmReinstall] = useState(false);
  const [confirmResetDeck, setConfirmResetDeck] = useState(false);
  const [reinstalling, setReinstalling] = useState(false);

  const wakeLockSupported = wakeLockManager.isSupported();

  const filteredHistory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return history
      .map((item) => {
        const locQ = getLocalizedQuestion(
          item.cardId,
          item.questionIndex,
          { text: item.text, answer: item.answer, comment: item.comment },
          settings.lang
        );
        const locCat = localizeCategory(item.category, settings.lang, item.cardId);
        return { ...item, displayText: locQ.text, displayComment: locQ.comment, displayCategory: locCat };
      })
      .filter((item) => {
        if (!q) return true;
        return (
          item.displayText.toLowerCase().includes(q) ||
          item.text.toLowerCase().includes(q) ||
          item.displayCategory.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      });
  }, [history, searchQuery, settings.lang]);

  if (!open) return null;

  const toggleSetting = (key: 'keepAwake' | 'sound' | 'haptics') => {
    const nextVal = !settings[key];
    onUpdateSettings({ [key]: nextVal });
    if (key === 'sound' && nextVal) {
      soundEngine.setEnabled(true);
      soundEngine.tap();
    } else if (key !== 'sound') {
      soundEngine.tap();
    }
    if (key === 'haptics' && nextVal) {
      haptics.setEnabled(true);
      haptics.tap();
    } else if (key !== 'haptics') {
      haptics.tap();
    }
  };

  const handleInstallClick = async () => {
    soundEngine.tap();
    haptics.tap();
    if (isInstallable) {
      await install();
    } else if (isIOS) {
      setShowIOSGuide((v) => !v);
    } else {
      setShowIOSGuide((v) => !v);
    }
  };

  const handleReinstallConfirmed = async () => {
    setConfirmReinstall(false);
    setReinstalling(true);
    await onReinstall();
  };

  const deckPct = Math.min(100, Math.round((usedQuestionCount / TOTAL_QUESTIONS) * 100));

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#18222F]/60 backdrop-blur-[2px] anim-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-[430px] h-[88dvh] sm:h-[740px] rounded-t-3xl sm:rounded-3xl bg-[#FFFBEB] border-t-2 sm:border-2 border-[#18222F] shadow-[0_-6px_0_#18222F] sm:shadow-[0_8px_0_#18222F] flex flex-col overflow-hidden anim-modal safe-bottom"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sheet header */}
        <div className="px-5 pt-4 pb-3 border-b-2 border-[#18222F]/15 flex items-center justify-between shrink-0 bg-[#FFFBEB]">
          <h2 className="font-display text-lg font-bold text-[#18222F]">
            {t.settingsTitle}
          </h2>
          <button
            type="button"
            onClick={() => {
              soundEngine.tap();
              onClose();
            }}
            aria-label={t.close}
            className="tactile-btn min-h-[40px] min-w-[40px] rounded-xl bg-white border-2 border-[#18222F] shadow-[0_2px_0_#18222F] flex items-center justify-center text-[#18222F] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented tabs */}
        <div className="px-5 py-3 shrink-0">
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#FDE68A]/70 border-2 border-[#18222F]">
            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                setTab('general');
              }}
              className={`min-h-[38px] rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                tab === 'general'
                  ? 'bg-[#18222F] text-white'
                  : 'text-[#18222F] hover:bg-white/60'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span>{t.tabGeneral}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                setTab('rules');
              }}
              className={`min-h-[38px] rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                tab === 'rules'
                  ? 'bg-[#18222F] text-white'
                  : 'text-[#18222F] hover:bg-white/60'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>{t.tabRules}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                setTab('history');
              }}
              className={`min-h-[38px] rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                tab === 'history'
                  ? 'bg-[#18222F] text-white'
                  : 'text-[#18222F] hover:bg-white/60'
              }`}
            >
              <History className="w-3.5 h-3.5 shrink-0" />
              <span>
                {t.tabHistory} ({history.length})
              </span>
            </button>
          </div>
        </div>

        {/* Scrollable body inside settings sheet */}
        <div className="flex-1 min-h-0 overflow-y-auto px-5 pb-6 space-y-3">
          {tab === 'general' && (
            <>
              {/* Toggle: Keep Screen Awake */}
              <div className="rounded-2xl bg-white border-2 border-[#18222F] p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] border border-[#18222F]/20 flex items-center justify-center shrink-0 text-[#B45309]">
                    <Sun className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-[#18222F]">
                      {t.keepAwakeTitle}
                    </div>
                    <div className="text-xs font-medium text-[#475569] leading-snug mt-0.5">
                      {wakeLockSupported ? t.keepAwakeDesc : t.keepAwakeUnsupported}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.keepAwake}
                  disabled={!wakeLockSupported}
                  onClick={() => toggleSetting('keepAwake')}
                  className={`relative w-12 h-7 rounded-full border-2 border-[#18222F] shrink-0 transition-colors cursor-pointer disabled:opacity-40 ${
                    settings.keepAwake ? 'bg-[#059669]' : 'bg-[#E2E8F0]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white border border-[#18222F] transition-transform duration-150 ${
                      settings.keepAwake ? 'translate-x-5' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>

              {/* Toggle: Sound */}
              <div className="rounded-2xl bg-white border-2 border-[#18222F] p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#E0F2FE] border border-[#18222F]/20 flex items-center justify-center shrink-0 text-[#0369A1]">
                    {settings.sound ? (
                      <Volume2 className="w-5 h-5" />
                    ) : (
                      <VolumeX className="w-5 h-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-[#18222F]">
                      {t.soundTitle}
                    </div>
                    <div className="text-xs font-medium text-[#475569] leading-snug mt-0.5">
                      {t.soundDesc}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.sound}
                  onClick={() => toggleSetting('sound')}
                  className={`relative w-12 h-7 rounded-full border-2 border-[#18222F] shrink-0 transition-colors cursor-pointer ${
                    settings.sound ? 'bg-[#059669]' : 'bg-[#E2E8F0]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white border border-[#18222F] transition-transform duration-150 ${
                      settings.sound ? 'translate-x-5' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>

              {/* Toggle: Haptics */}
              <div className="rounded-2xl bg-white border-2 border-[#18222F] p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#FCE7F3] border border-[#18222F]/20 flex items-center justify-center shrink-0 text-[#BE185D]">
                    <Vibrate className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-[#18222F]">
                      {t.hapticsTitle}
                    </div>
                    <div className="text-xs font-medium text-[#475569] leading-snug mt-0.5">
                      {t.hapticsDesc}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.haptics}
                  onClick={() => toggleSetting('haptics')}
                  className={`relative w-12 h-7 rounded-full border-2 border-[#18222F] shrink-0 transition-colors cursor-pointer ${
                    settings.haptics ? 'bg-[#059669]' : 'bg-[#E2E8F0]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white border border-[#18222F] transition-transform duration-150 ${
                      settings.haptics ? 'translate-x-5' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>

              {/* Deck progress & reset */}
              <div className="rounded-2xl bg-white border-2 border-[#18222F] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-extrabold text-[#18222F]">
                      {t.deckStatusTitle}
                    </div>
                    <div className="text-xs font-medium text-[#475569]">
                      {t.deckStatusDesc}
                    </div>
                  </div>
                  <span className="font-mono-num text-sm font-bold text-[#18222F] shrink-0">
                    {usedQuestionCount}/{TOTAL_QUESTIONS}
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-[#F1F5F9] border border-[#18222F]/25 overflow-hidden">
                  <div
                    className="h-full bg-[#F8BB0B] origin-left transition-transform duration-300"
                    style={{ transform: `scaleX(${deckPct / 100})` }}
                  />
                </div>
                {usedQuestionCount > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.tap();
                      setConfirmResetDeck(true);
                    }}
                    className="tactile-btn w-full min-h-[42px] px-3 rounded-xl bg-[#FFFBEB] border-2 border-[#18222F] text-xs font-bold text-[#18222F] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.resetDeckBtn}</span>
                  </button>
                )}
              </div>

              {/* PWA Install section */}
              <div className="rounded-2xl bg-white border-2 border-[#18222F] p-3.5 space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#ECFDF5] border border-[#18222F]/20 flex items-center justify-center shrink-0 text-[#059669]">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-[#18222F]">
                      {t.pwaInstallTitle}
                    </div>
                    {isInstalled && (
                      <div className="text-xs font-bold text-[#059669] flex items-center gap-1 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{t.pwaInstalledStatus}</span>
                      </div>
                    )}
                  </div>
                </div>

                {!isInstalled && (
                  <>
                    <button
                      type="button"
                      onClick={handleInstallClick}
                      className="tactile-btn w-full min-h-[44px] px-4 rounded-xl bg-[#F8BB0B] border-2 border-[#18222F] shadow-[0_3px_0_#18222F] text-xs font-extrabold text-[#18222F] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>{t.pwaInstallBtn}</span>
                    </button>

                    {showIOSGuide && (
                      <div className="rounded-xl bg-[#FFFBEB] border border-[#18222F]/20 p-3 text-xs font-semibold text-[#334155] space-y-1.5 leading-relaxed">
                        {isIOS ? (
                          <>
                            <div className="font-extrabold text-[#18222F]">
                              {t.pwaIosGuideTitle}
                            </div>
                            <p>{t.pwaIosStep1}</p>
                            <p>{t.pwaIosStep2}</p>
                            <p>{t.pwaIosStep3}</p>
                          </>
                        ) : (
                          <p>{t.pwaDesktopHint}</p>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Safe Reinstall preserving saves */}
              <div className="rounded-2xl bg-white border-2 border-[#18222F] p-3.5 space-y-2.5">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#F1F5F9] border border-[#18222F]/20 flex items-center justify-center shrink-0 text-[#18222F]">
                    <RefreshCw className={`w-4 h-4 ${reinstalling ? 'animate-spin' : ''}`} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-[#18222F]">
                      {t.reinstallTitle}
                    </div>
                    <div className="text-xs font-medium text-[#475569] leading-snug mt-0.5">
                      {t.reinstallDesc}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={reinstalling}
                  onClick={() => {
                    soundEngine.tap();
                    setConfirmReinstall(true);
                  }}
                  className="tactile-btn w-full min-h-[44px] px-4 rounded-xl bg-[#18222F] text-white border-2 border-[#18222F] shadow-[0_3px_0_#000] text-xs font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <RefreshCw className={`w-4 h-4 ${reinstalling ? 'animate-spin' : ''}`} />
                  <span>{reinstalling ? t.reinstallWorking : t.reinstallBtn}</span>
                </button>
              </div>
            </>
          )}

          {tab === 'rules' && (
            <div className="space-y-3">
              {[
                { title: t.rulesGoalTitle, body: t.rulesGoalText },
                { title: t.rulesStep1Title, body: t.rulesStep1Text },
                { title: t.rulesStep2Title, body: t.rulesStep2Text },
                { title: t.rulesStep3Title, body: t.rulesStep3Text },
                { title: t.rulesAdvTitle, body: t.rulesAdvText },
              ].map((section) => (
                <div
                  key={section.title}
                  className="rounded-2xl bg-white border-2 border-[#18222F] p-4 space-y-1"
                >
                  <h3 className="font-display text-sm font-bold text-[#18222F]">
                    {section.title}
                  </h3>
                  <p className="text-xs font-medium text-[#334155] leading-relaxed">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          )}

          {tab === 'history' && (
            <div className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.historySearchPlaceholder}
                  className="w-full min-h-[44px] pl-10 pr-4 rounded-xl bg-white border-2 border-[#18222F] text-sm font-semibold text-[#18222F] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#F8BB0B]"
                />
              </div>

              {filteredHistory.length === 0 ? (
                <div className="rounded-2xl bg-white border-2 border-[#18222F] p-6 text-center text-sm font-semibold text-[#64748B]">
                  {t.historyEmpty}
                </div>
              ) : (
                filteredHistory.map((item) => {
                  const isRevealed = Boolean(revealedIds[item.id]);
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-white border-2 border-[#18222F] p-3.5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#64748B]">
                        <span>{item.displayCategory}</span>
                        <span className="font-mono-num">
                          {new Date(item.timestamp).toLocaleDateString(
                            settings.lang === 'ru' ? 'ru-RU' : 'en-US'
                          )}
                        </span>
                      </div>
                      <p className="text-sm font-extrabold text-[#18222F] leading-snug">
                        {item.displayText}
                      </p>

                      {isRevealed ? (
                        <div className="rounded-xl bg-[#FFFBEB] border border-[#18222F]/20 p-3 space-y-1 anim-pop">
                          <div className="text-sm font-extrabold text-[#E11D48] font-mono-num">
                            {t.historyAnswerPrefix} {item.answer}
                          </div>
                          {item.displayComment && (
                            <p className="text-xs font-medium text-[#475569] leading-snug">
                              {item.displayComment}
                            </p>
                          )}
                        </div>
                      ) : (
                        <HoldToRevealButton
                          variant="compact"
                          durationMs={650}
                          label={t.historyHoldToPeek}
                          holdingLabel={t.holdingLabel}
                          onReveal={() =>
                            setRevealedIds((prev) => ({ ...prev, [item.id]: true }))
                          }
                        />
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        open={confirmReinstall}
        title={t.reinstallConfirmTitle}
        description={t.reinstallConfirmDesc}
        confirmLabel={t.reinstallBtn}
        cancelLabel={t.cancel}
        onConfirm={handleReinstallConfirmed}
        onCancel={() => setConfirmReinstall(false)}
      />

      <ConfirmModal
        open={confirmResetDeck}
        title={t.resetDeckBtn}
        description={t.resetDeckConfirm}
        confirmLabel={t.resetDeckBtn}
        cancelLabel={t.cancel}
        danger
        onConfirm={() => {
          setConfirmResetDeck(false);
          onResetDeck();
        }}
        onCancel={() => setConfirmResetDeck(false)}
      />
    </div>
  );
};
