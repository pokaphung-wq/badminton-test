import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

interface CustomSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
  className?: string;
}

export function CustomSelect({ label, value, onChange, options, className = '' }: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className={`flex flex-col space-y-1.5 relative ${className}`} ref={containerRef}>
      <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">{label}</label>
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full h-[50px] flex items-center justify-between bg-slate-50 dark:bg-slate-900 border transition-all text-[15px] font-medium rounded-[14px] px-4
          ${isOpen 
            ? 'border-indigo-400 ring-4 ring-indigo-500/10 shadow-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white' 
            : 'border-slate-200/80 dark:border-slate-700 text-slate-900 dark:text-white shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-slate-300 dark:hover:border-slate-600 hover:bg-white dark:hover:bg-slate-800'
          }
        `}
      >
        <span className="truncate">{selectedOption?.label || "Chọn..."}</span>
        <ChevronDown 
          size={16} 
          strokeWidth={2.5} 
          className={`text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-indigo-500' : ''}`} 
        />
      </button>

      {isOpen && (
        <div className="absolute top-[74px] left-0 w-full z-50 bg-white dark:bg-slate-800 rounded-[16px] shadow-[0_16px_40px_rgba(0,0,0,0.12)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.5)] border border-slate-100 dark:border-slate-700 overflow-hidden py-1.5 animate-in fade-in zoom-in-95 duration-100">
          <div className="max-h-[240px] overflow-y-auto">
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`w-full h-[46px] flex items-center justify-between px-4 text-[15px] transition-colors
                    ${isSelected 
                      ? 'bg-indigo-50/60 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-bold' 
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 font-medium'
                    }
                  `}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && <Check size={16} strokeWidth={3} className="text-indigo-600 flex-shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
