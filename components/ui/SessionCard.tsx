import React, { useState, useRef, useEffect } from 'react';
import { SessionEntry } from '../../lib/types';
import { TagChip } from './TagChip';
import { CalendarDays, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { formatDateVi } from '../../lib/date';

interface SessionCardProps {
  session: SessionEntry;
  onEdit: () => void;
  onDelete: () => void;
}

export function SessionCard({ session, onEdit, onDelete }: SessionCardProps) {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
  };

  const getPerformanceVariant = () => {
    switch (session.performance) {
      case 'Bùng nổ': return 'success';
      case 'Bình thường': return 'neutral';
      case 'Đuối': return 'warning';
      default: return 'neutral';
    }
  };

  const getCardBg = () => {
    switch (session.performance) {
      case 'Bùng nổ': return 'bg-emerald-50/50 dark:bg-emerald-900/20 border-emerald-100/50 dark:border-emerald-800/50 hover:border-emerald-200 dark:hover:border-emerald-700/50';
      case 'Đuối': return 'bg-rose-50/50 dark:bg-rose-900/20 border-rose-100/50 dark:border-rose-800/50 hover:border-rose-200 dark:hover:border-rose-700/50';
      default: return 'bg-white/80 dark:bg-slate-800/80 border-slate-100 dark:border-slate-700 hover:border-slate-200 dark:hover:border-slate-600';
    }
  };

  return (
    <div className={`backdrop-blur-md rounded-[24px] p-5 shadow-[0_4px_16px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.2)] border transition-colors relative ${getCardBg()} mb-3`}>
      
      {/* 3-Dot Menu */}
      <div className="absolute top-4 right-4" ref={menuRef}>
        <button 
          onClick={() => setShowMenu(!showMenu)}
          className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-700 rounded-full transition-colors"
        >
          <MoreVertical size={18} strokeWidth={2.5} />
        </button>
        {showMenu && (
          <div className="absolute right-0 mt-1 w-32 bg-white dark:bg-slate-800 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-slate-100 dark:border-slate-700 py-1.5 z-20 overflow-hidden">
            <button 
              onClick={() => { onEdit(); setShowMenu(false); }}
              className="w-full px-3 py-2 text-left text-[13px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2"
            >
              <Edit2 size={14} className="text-indigo-500 dark:text-indigo-400" /> Sửa
            </button>
            <button 
              onClick={() => { onDelete(); setShowMenu(false); }}
              className="w-full px-3 py-2 text-left text-[13px] font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 flex items-center gap-2"
            >
              <Trash2 size={14} /> Xóa
            </button>
          </div>
        )}
      </div>

      <div className="flex justify-between items-start mb-4 pr-8">
        <div>
          <h4 className="text-slate-900 dark:text-white font-extrabold text-[16px] leading-tight mb-1">{session.groupName}</h4>
          <div className="flex items-center text-slate-400 dark:text-slate-500 text-[11px] font-bold uppercase tracking-widest">
            <CalendarDays size={12} className="mr-1.5 text-slate-300 dark:text-slate-600" />
            {formatDateVi(session.date)}
          </div>
        </div>
      </div>
      
      <div className="bg-white/60 dark:bg-slate-900/40 rounded-[16px] p-3 border border-white/50 dark:border-slate-700/50 mb-4 backdrop-blur-sm">
        <div className="flex justify-between items-center mb-3">
           <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">Tổng chi</p>
           <p className="text-[18px] font-extrabold text-indigo-700 dark:text-indigo-400 leading-none tracking-tight">{formatMoney(session.totalCost)}</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="text-center">
            <p className="text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mb-0.5">Sân</p>
            <p className="text-[12px] font-bold text-slate-700 dark:text-slate-300">{formatMoney(session.courtFee)}</p>
          </div>
          <div className="text-center border-l border-slate-200/50 dark:border-slate-700">
            <p className="text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mb-0.5">Nước</p>
            <p className="text-[12px] font-bold text-slate-700 dark:text-slate-300">{formatMoney(session.waterFee)}</p>
          </div>
          <div className="text-center border-l border-slate-200/50 dark:border-slate-700">
            <p className="text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mb-0.5">Cầu</p>
            <p className="text-[12px] font-bold text-slate-700 dark:text-slate-300">{formatMoney(session.shuttleCost)}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">Phong độ</span>
        <TagChip label={session.performance} variant={getPerformanceVariant()} />
      </div>
    </div>
  );
}
