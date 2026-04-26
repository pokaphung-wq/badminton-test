import React, { useState, useRef, useEffect } from 'react';
import { EquipmentItem } from '../../lib/types';
import { TagChip } from './TagChip';
import { MoreVertical, Edit2, Trash2, Package } from 'lucide-react';
import { 
  BadmintonRacketIcon, 
  SneakerIcon, 
  BackpackSVGIcon, 
  GripTapeIcon, 
  ShuttlecockTubeIcon, 
  StringsIcon 
} from './Icons';

interface EquipmentCardProps {
  item: EquipmentItem;
  onEdit: () => void;
  onDelete: () => void;
}

export function EquipmentCard({ item, onEdit, onDelete }: EquipmentCardProps) {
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

  const getIcon = () => {
    switch (item.category) {
      case 'Vợt': return <BadmintonRacketIcon size={24} className="text-indigo-600 dark:text-indigo-400" />;
      case 'Giày': return <SneakerIcon size={24} className="text-orange-600 dark:text-orange-400" />;
      case 'Balo': return <BackpackSVGIcon size={24} className="text-emerald-600 dark:text-emerald-400" />;
      case 'Phụ kiện': return <GripTapeIcon size={24} className="text-pink-600 dark:text-pink-400" />;
      case 'Ống cầu': return <ShuttlecockTubeIcon size={24} className="text-cyan-600 dark:text-cyan-400" />;
      case 'Đan cước': return <StringsIcon size={24} className="text-purple-600 dark:text-purple-400" />;
      default: return <Package size={24} className="text-slate-600 dark:text-slate-400" strokeWidth={2} />;
    }
  };

  const getIconBg = () => {
    switch (item.category) {
      case 'Vợt': return 'bg-indigo-50/80 border-indigo-100 dark:bg-indigo-900/30 dark:border-indigo-800';
      case 'Giày': return 'bg-orange-50/80 border-orange-100 dark:bg-orange-900/30 dark:border-orange-800';
      case 'Balo': return 'bg-emerald-50/80 border-emerald-100 dark:bg-emerald-900/30 dark:border-emerald-800';
      case 'Phụ kiện': return 'bg-pink-50/80 border-pink-100 dark:bg-pink-900/30 dark:border-pink-800';
      case 'Ống cầu': return 'bg-cyan-50/80 border-cyan-100 dark:bg-cyan-900/30 dark:border-cyan-800';
      case 'Đan cước': return 'bg-purple-50/80 border-purple-100 dark:bg-purple-900/30 dark:border-purple-800';
      default: return 'bg-slate-50 border-slate-200 dark:bg-slate-800 dark:border-slate-700';
    }
  };

  const getStatusVariant = () => {
    switch (item.status) {
      case 'Đang dùng': return 'success';
      case 'Đã cất': return 'warning';
      case 'Đã thay': return 'neutral';
      default: return 'default';
    }
  };

  return (
    <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-[24px] p-4 shadow-[0_4px_16px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.2)] border border-slate-100 dark:border-slate-700 flex flex-col relative group transition-colors">
      
      {/* 3-Dot Menu */}
      <div className="absolute top-3 right-3" ref={menuRef}>
        <button 
          onClick={() => setShowMenu(!showMenu)}
          className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-full transition-colors"
        >
          <MoreVertical size={16} strokeWidth={2.5} />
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

      <div className="flex justify-between items-start mb-3">
        <div className={`p-3.5 rounded-[16px] border ${getIconBg()}`}>
          {getIcon()}
        </div>
      </div>
      
      <div className="flex-1 flex flex-col">
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5 truncate pr-6">{item.brand}</p>
        <h4 className="text-slate-900 dark:text-white font-extrabold text-[15px] leading-snug mb-1 line-clamp-2">{item.name}</h4>
        
        {item.category === 'Vợt' && item.stringType && item.stringTension && (
          <p className="text-[11px] text-indigo-500 dark:text-indigo-400 font-semibold mb-1">
            {item.stringType} • {item.stringTension}KG
          </p>
        )}
        
        <div className="mt-auto pt-3">
          <p className="text-slate-900 dark:text-white font-extrabold text-[16px] tracking-tight mb-2">{formatMoney(item.price)}</p>
          <div className="flex flex-col gap-1.5 items-start">
            <TagChip label={item.status} variant={getStatusVariant()} />
          </div>
        </div>
      </div>
    </div>
  );
}
