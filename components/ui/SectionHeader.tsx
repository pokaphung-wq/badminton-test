import React from 'react';

interface SectionHeaderProps {
  title: string;
}

export function SectionHeader({ title }: SectionHeaderProps) {
  return (
    <h3 className="text-[17px] font-extrabold text-slate-900 dark:text-slate-100 mb-4 tracking-tight">{title}</h3>
  );
}
