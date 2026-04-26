import React from 'react';

interface TagChipProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'neutral';
}

export function TagChip({ label, variant = 'default' }: TagChipProps) {
  const baseStyles = "px-2.5 py-1 rounded-[8px] text-[10px] font-bold uppercase tracking-widest inline-flex items-center";
  
  const variants = {
    default: "bg-indigo-50/80 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800/50",
    success: "bg-emerald-50/80 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-800/50",
    warning: "bg-rose-50/80 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-100 dark:border-rose-800/50",
    neutral: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
  };

  return (
    <span className={`${baseStyles} ${variants[variant]}`}>
      {label}
    </span>
  );
}
