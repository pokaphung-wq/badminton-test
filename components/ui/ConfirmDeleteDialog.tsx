import React from 'react';

interface ConfirmDeleteDialogProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDeleteDialog({ isOpen, onConfirm, onCancel }: ConfirmDeleteDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-800 rounded-[24px] p-6 w-full max-w-xs shadow-[0_20px_40px_rgb(0,0,0,0.12)] border border-slate-100 dark:border-slate-700">
        <h3 className="text-[18px] font-extrabold text-slate-900 dark:text-slate-100 mb-2 tracking-tight text-center">
          Xóa mục này?
        </h3>
        <p className="text-[13px] text-slate-500 dark:text-slate-400 text-center mb-6 leading-relaxed">
          Hành động này không thể hoàn tác.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-3.5 rounded-[16px] transition-colors active:scale-[0.98]"
          >
            Hủy
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold py-3.5 rounded-[16px] transition-colors active:scale-[0.98] shadow-lg shadow-rose-600/20"
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
}
