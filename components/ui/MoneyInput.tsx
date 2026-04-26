import React from 'react';

interface MoneyInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  label: string;
  value: number;
  onChange: (value: number) => void;
}

export function MoneyInput({ label, value, onChange, className = '', ...props }: MoneyInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9]/g, '');
    onChange(Number(rawValue));
  };

  const formattedValue = value === 0 ? '' : new Intl.NumberFormat('vi-VN').format(value);

  return (
    <div className={`flex flex-col space-y-1.5 ${className}`}>
      <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">{label}</label>
      <div className="relative group">
        <input
          type="text"
          inputMode="numeric"
          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[16px] px-4 py-3.5 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-slate-300 dark:hover:border-slate-600 font-bold text-[15px]"
          value={formattedValue}
          onChange={handleChange}
          placeholder="0"
          {...props}
        />
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4">
          <span className="text-slate-400 dark:text-slate-500 font-bold text-[15px]">đ</span>
        </div>
      </div>
    </div>
  );
}
