import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Pencil, Plus, X } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import { PLAYER_COLORS, type Language, type PlayerProfile } from '../types/game';
import { soundEngine } from '../utils/audio';
import { haptics } from '../utils/haptics';

interface SetupPlayersScreenProps {
  lang: Language;
  players: PlayerProfile[];
  onChangePlayers: (next: PlayerProfile[]) => void;
  onBack: () => void;
  onNext: () => void;
}

export const SetupPlayersScreen: React.FC<SetupPlayersScreenProps> = ({
  lang,
  players,
  onChangePlayers,
  onBack,
  onNext,
}) => {
  const t = TRANSLATIONS[lang];
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const triggerFeedback = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 2200);
  };

  const handleAdd = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    if (players.length >= 8) {
      soundEngine.penalty();
      triggerFeedback(t.maxPlayersMsg);
      return;
    }
    const nextColor = PLAYER_COLORS[players.length % PLAYER_COLORS.length];
    onChangePlayers([
      ...players,
      { id: `p_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, name: trimmed, color: nextColor },
    ]);
    setNewName('');
    soundEngine.tap();
    haptics.tap();
  };

  const handleRemove = (id: string) => {
    if (players.length <= 2) {
      soundEngine.penalty();
      triggerFeedback(t.minPlayersMsg);
      return;
    }
    onChangePlayers(players.filter((p) => p.id !== id));
    soundEngine.tap();
    haptics.tap();
  };

  const startEdit = (player: PlayerProfile) => {
    setEditingId(player.id);
    setEditValue(player.name);
    soundEngine.tap();
  };

  const commitEdit = (id: string) => {
    const trimmed = editValue.trim();
    if (trimmed) {
      onChangePlayers(
        players.map((p) => (p.id === id ? { ...p, name: trimmed } : p))
      );
    }
    setEditingId(null);
    setEditValue('');
    soundEngine.tap();
  };

  const cycleColor = (id: string) => {
    onChangePlayers(
      players.map((p) => {
        if (p.id !== id) return p;
        const idx = PLAYER_COLORS.indexOf(p.color);
        const nextColor = PLAYER_COLORS[(idx + 1) % PLAYER_COLORS.length];
        return { ...p, color: nextColor };
      })
    );
    soundEngine.tap();
    haptics.tap();
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-5 sm:px-6 pt-4 safe-bottom safe-x overflow-hidden gap-3">
      {/* Header block */}
      <div className="shrink-0 space-y-1">
        <div className="text-xs font-bold text-[#64748B]">
          {t.stepPlayersLabel}
        </div>
        <h1 className="font-display text-2xl font-extrabold text-[#18222F] leading-tight">
          {t.playersTitle}
        </h1>
        <p className="text-xs font-semibold text-[#475569]">
          {t.playersSubtitle}
        </p>
      </div>

      {/* Add player bar */}
      <div className="shrink-0 flex items-center gap-2">
        <input
          type="text"
          value={newName}
          maxLength={22}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleAdd();
          }}
          placeholder={t.addPlayerPlaceholder}
          className="flex-1 min-h-[46px] px-3.5 rounded-xl bg-white border-2 border-[#18222F] text-sm font-bold text-[#18222F] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#F8BB0B]"
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={!newName.trim() || players.length >= 8}
          aria-label={t.addPlayerBtn}
          className="tactile-btn min-h-[46px] min-w-[46px] px-3.5 rounded-xl bg-[#F8BB0B] border-2 border-[#18222F] shadow-[0_3px_0_#18222F] text-[#18222F] font-bold flex items-center justify-center cursor-pointer disabled:opacity-45"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
        </button>
      </div>

      {feedback && (
        <div className="shrink-0 text-xs font-bold text-[#E11D48] anim-shake">
          {feedback}
        </div>
      )}

      {/* Players list */}
      <div className="flex-1 min-h-0 overflow-y-auto px-0.5 pb-2 space-y-2.5">
        {players.map((player) => {
          const isEditing = editingId === player.id;
          return (
            <div
              key={player.id}
              className="rounded-xl bg-white border-2 border-[#18222F] px-3 py-2 flex items-center gap-2.5 shadow-[0_2px_0_#18222F]"
            >
              <button
                type="button"
                onClick={() => cycleColor(player.id)}
                title={t.tapColorHint}
                aria-label={t.tapColorHint}
                className="w-8 h-8 rounded-lg border-2 border-[#18222F] shrink-0 cursor-pointer tactile-btn"
                style={{ backgroundColor: player.color }}
              />

              {isEditing ? (
                <div className="flex-1 flex items-center gap-1.5 min-w-0">
                  <input
                    type="text"
                    autoFocus
                    maxLength={22}
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onBlur={() => commitEdit(player.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') commitEdit(player.id);
                      if (e.key === 'Escape') setEditingId(null);
                    }}
                    className="flex-1 min-w-0 h-9 px-2.5 rounded-lg bg-[#FFFBEB] border-2 border-[#18222F] text-sm font-extrabold text-[#18222F] focus:outline-none"
                  />
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => commitEdit(player.id)}
                    aria-label={t.saveName}
                    className="min-w-[36px] min-h-[36px] rounded-lg bg-[#059669] text-white border-2 border-[#18222F] flex items-center justify-center cursor-pointer"
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => startEdit(player)}
                    className="flex-1 min-w-0 text-left py-1.5 flex items-center gap-2 cursor-pointer group"
                  >
                    <span className="text-sm font-extrabold text-[#18222F] truncate">
                      {player.name}
                    </span>
                    <Pencil className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#18222F] shrink-0" />
                  </button>

                  {players.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleRemove(player.id)}
                      aria-label={t.deleteBtn}
                      className="min-w-[36px] min-h-[36px] rounded-lg text-[#64748B] hover:text-[#E11D48] hover:bg-[#FFF1F2] flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <X className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Step navigation */}
      <div className="shrink-0 flex items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={onBack}
          className="tactile-btn min-h-[50px] px-4 rounded-2xl bg-white border-2 border-[#18222F] shadow-[0_3px_0_#18222F] font-bold text-sm text-[#18222F] flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.back}</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={players.length < 2}
          className="tactile-btn flex-1 min-h-[50px] px-5 rounded-2xl bg-[#E11D48] text-white border-2 border-[#18222F] shadow-[0_3px_0_#18222F] font-display text-sm font-bold flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap disabled:opacity-50"
        >
          <span>{t.next}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
