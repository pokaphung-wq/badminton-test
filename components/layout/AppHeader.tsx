import React, { useState, useRef, useEffect } from 'react';
import { User, Settings, LogOut } from 'lucide-react';
import { ProfileModals } from '../ui/ProfileModals';

export function AppHeader({ title }: { title: string }) {
  const [showMenu, setShowMenu] = useState(false);
  const [activeModal, setActiveModal] = useState<'thong-tin' | 'cai-dat' | 'dang-xuat' | null>(null);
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

  return (
    <>
      <header className="px-6 py-5 flex items-center justify-between sticky top-0 z-40 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-b border-white/20 dark:border-slate-800/50">
        <div className="relative" ref={menuRef}>
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors shadow-sm border border-slate-200/50 dark:border-slate-700/50"
          >
            <User size={20} strokeWidth={2} />
          </button>
          
          {showMenu && (
            <div className="absolute top-12 left-0 w-48 bg-white dark:bg-slate-800 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.5)] border border-slate-100 dark:border-slate-700 py-2 z-50 animate-in slide-in-from-top-2 fade-in duration-200">
              <button 
                onClick={() => { setActiveModal('thong-tin'); setShowMenu(false); }}
                className="w-full px-4 py-3 text-left text-[14px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2 transition-colors"
              >
                <User size={16} className="text-indigo-500" /> Thông tin cá nhân
              </button>
              <button 
                onClick={() => { setActiveModal('cai-dat'); setShowMenu(false); }}
                className="w-full px-4 py-3 text-left text-[14px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2 transition-colors"
              >
                <Settings size={16} className="text-slate-500 dark:text-slate-400" /> Cài đặt
              </button>
              <div className="h-px bg-slate-100 dark:bg-slate-700 my-1 mx-2"></div>
              <button 
                onClick={() => { setActiveModal('dang-xuat'); setShowMenu(false); }}
                className="w-full px-4 py-3 text-left text-[14px] font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 flex items-center gap-2 transition-colors"
              >
                <LogOut size={16} /> Đăng xuất
              </button>
            </div>
          )}
        </div>
        
        <h1 className="text-[17px] font-extrabold text-slate-900 dark:text-white tracking-tight">{title}</h1>
        
        <div className="w-10 h-10"></div> {/* Spacer for perfect centering */}
      </header>

      <ProfileModals 
        activeModal={activeModal} 
        onClose={() => setActiveModal(null)} 
      />
    </>
  );
}
