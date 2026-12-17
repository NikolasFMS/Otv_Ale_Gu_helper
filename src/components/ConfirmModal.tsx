import React from 'react';

interface ConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel?: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel,
  danger = false,
  onConfirm,
  onCancel,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-[#18222F]/60 backdrop-blur-[2px] anim-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-[360px] rounded-2xl bg-[#FFFBEB] border-2 border-[#18222F] shadow-[0_8px_0_#18222F] p-5 flex flex-col gap-4 anim-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-1.5">
          <h3 className="font-display text-lg font-bold text-[#18222F] leading-snug">
            {title}
          </h3>
          <p className="text-sm font-medium text-[#475569] leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex items-center gap-2.5 pt-1">
          {cancelLabel && onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="tactile-btn flex-1 min-h-[46px] px-4 rounded-xl bg-white border-2 border-[#18222F] shadow-[0_3px_0_#18222F] font-bold text-sm text-[#18222F] cursor-pointer whitespace-nowrap"
            >
              {cancelLabel}
            </button>
          )}
          <button
            type="button"
            onClick={onConfirm}
            className={`tactile-btn flex-1 min-h-[46px] px-4 rounded-xl border-2 border-[#18222F] shadow-[0_3px_0_#18222F] font-bold text-sm cursor-pointer whitespace-nowrap ${
              danger
                ? 'bg-[#E11D48] text-white'
                : 'bg-[#F8BB0B] text-[#18222F]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
