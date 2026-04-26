import React from 'react';
import { Ghost } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export function EmptyState({ title, description, icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-5 text-center bg-white/60 dark:bg-slate-800/60 rounded-[24px] border border-dashed border-slate-200/60 dark:border-slate-700/60 shadow-[0_4px_20px_rgb(0,0,0,0.02)] backdrop-blur-sm">
      <div className="text-indigo-400 dark:text-indigo-300 mb-5 bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-[16px] shadow-sm">
        {icon || <Ghost size={32} strokeWidth={1.5} />}
      </div>
      <h3 className="text-slate-900 dark:text-white font-bold text-[16px] mb-1.5">{title}</h3>
      <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed max-w-[260px]">{description}</p>
    </div>
  );
}
