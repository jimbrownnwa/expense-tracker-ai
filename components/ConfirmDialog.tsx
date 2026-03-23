'use client';

import { useEffect } from 'react';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmLabel?: string;
  variant?: 'danger' | 'default';
}

export default function ConfirmDialog({
  open,
  title,
  message,
  onConfirm,
  onCancel,
  confirmLabel = 'Delete',
  variant = 'default',
}: ConfirmDialogProps) {
  // Close on Escape key
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    // Modal overlay
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
      onClick={onCancel}
    >
      {/* Centered card */}
      <div
        className="bg-[#171717] border border-[#262626] rounded-xl p-6 max-w-md w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title */}
        <h2 className="text-lg font-semibold text-[#fafafa]">{title}</h2>

        {/* Message */}
        <p className="text-sm text-[#a3a3a3] mt-2">{message}</p>

        {/* Buttons row */}
        <div className="flex justify-end gap-3 mt-6">
          {/* Cancel button */}
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg text-sm text-[#a3a3a3] hover:text-[#fafafa] bg-[#262626] hover:bg-[#333] transition-colors"
          >
            Cancel
          </button>

          {/* Confirm button */}
          <button
            onClick={onConfirm}
            className={`px-4 py-2 rounded-lg text-sm text-white font-medium transition-colors ${
              variant === 'danger'
                ? 'bg-[#ef4444] hover:bg-[#dc2626]'
                : 'bg-[#14b8a6] hover:bg-[#0d9488]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
