"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown, Check } from 'lucide-react';
import { useAppContext } from '../../../lib/store';

const SKILL_OPTIONS = [
  { label: 'Mới tập chơi', value: 'beginner' },
  { label: 'Trung bình yếu', value: 'low-mid' },
  { label: 'Trung bình', value: 'mid' },
  { label: 'Khá', value: 'upper-mid' },
  { label: 'Tay to', value: 'advanced' },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { isLoggedIn, isOnboarded, isHydrated, completeOnboarding } = useAppContext();

  const [nickname, setNickname] = useState('');
  const [hand, setHand] = useState<'left' | 'right'>('right');
  const [skill, setSkill] = useState('');
  const [skillOpen, setSkillOpen] = useState(false);
  const skillRef = React.useRef<HTMLDivElement>(null);

  // Route guard: must be logged in, skip if already onboarded
  useEffect(() => {
    if (!isHydrated) return;
    if (!isLoggedIn) {
      router.replace('/login');
    } else if (isOnboarded) {
      router.replace('/');
    }
  }, [isLoggedIn, isOnboarded, isHydrated, router]);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (skillRef.current && !skillRef.current.contains(event.target as Node)) {
        setSkillOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedSkill = SKILL_OPTIONS.find((o) => o.value === skill);

  const handleFinish = () => {
    completeOnboarding({ nickname, hand, skill });
    router.replace('/');
  };

  const isValid = nickname.trim().length > 0 && skill !== '';

  return (
    <div className="min-h-dvh flex flex-col items-center relative overflow-hidden px-5 py-8">
      {/* ── Background treatment ── */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div className="absolute inset-0 bg-[#f5f7f6] dark:bg-[#0c1220]"></div>
        <div className="absolute -top-[20%] -left-[20%] w-[70%] h-[70%] rounded-full bg-emerald-200/35 dark:bg-emerald-800/12 blur-[110px]"></div>
        <div className="absolute -bottom-[15%] -right-[15%] w-[60%] h-[60%] rounded-full bg-indigo-200/25 dark:bg-indigo-800/10 blur-[100px]"></div>
        <div
          className="absolute inset-0 opacity-[0.02] dark:opacity-[0.035]"
          style={{
            backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 14px, #64748b 14px, #64748b 15px)`,
          }}
        ></div>
      </div>

      {/* ── Content ── */}
      <div className="w-full max-w-sm relative" style={{ zIndex: 1 }}>
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">Thiết lập hồ sơ</span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">Bước 1 / 1</span>
          </div>
          <div className="h-[5px] bg-slate-200/60 dark:bg-slate-700/60 rounded-full overflow-hidden">
            <div className="h-full w-[85%] bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-700"></div>
          </div>
        </div>

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-[24px] font-extrabold text-slate-900 dark:text-white tracking-tight mb-1">
            Tạo hồ sơ lông thủ
          </h1>
          <p className="text-[14px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
            Cho mọi người biết bạn là ai trên sân 🏸
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-[28px] p-6 shadow-[0_8px_40px_rgba(0,0,0,0.05)] dark:shadow-[0_8px_40px_rgba(0,0,0,0.25)] border border-slate-100/80 dark:border-slate-700/60">
          <div className="space-y-5">

            {/* Biệt danh */}
            <div className="flex flex-col space-y-1.5">
              <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Biệt danh trên sân</label>
              <input
                type="text"
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[16px] px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-slate-300 dark:hover:border-slate-600 font-medium text-[15px]"
                placeholder="VD: Chiến thần cầu lông"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
              />
            </div>

            {/* Tay thuận — segmented control */}
            <div className="flex flex-col space-y-1.5">
              <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Tay thuận</label>
              <div className="flex bg-slate-100/60 dark:bg-slate-900/60 p-1 rounded-[16px] border border-slate-200/50 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setHand('left')}
                  className={`flex-1 flex justify-center items-center py-3 rounded-[12px] transition-all font-bold text-[14px] ${
                    hand === 'left'
                      ? 'bg-white dark:bg-slate-800 shadow-sm border border-slate-200/50 dark:border-slate-600 text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
                  }`}
                >
                  🤚 Trái
                </button>
                <button
                  type="button"
                  onClick={() => setHand('right')}
                  className={`flex-1 flex justify-center items-center py-3 rounded-[12px] transition-all font-bold text-[14px] ${
                    hand === 'right'
                      ? 'bg-white dark:bg-slate-800 shadow-sm border border-slate-200/50 dark:border-slate-600 text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
                  }`}
                >
                  Phải ✋
                </button>
              </div>
            </div>

            {/* Trình độ — custom select */}
            <div className="flex flex-col space-y-1.5 relative" ref={skillRef}>
              <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Trình độ tự phong</label>
              <button
                type="button"
                onClick={() => setSkillOpen(!skillOpen)}
                className={`w-full h-[50px] flex items-center justify-between bg-slate-50 dark:bg-slate-900 border transition-all text-[15px] font-medium rounded-[16px] px-4 ${
                  skillOpen
                    ? 'border-indigo-400 ring-2 ring-indigo-500/15 shadow-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
                    : 'border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <span className={selectedSkill ? '' : 'text-slate-400 dark:text-slate-500'}>
                  {selectedSkill?.label || 'Chọn trình độ...'}
                </span>
                <ChevronDown
                  size={16}
                  strokeWidth={2.5}
                  className={`text-slate-400 transition-transform duration-200 ${skillOpen ? 'rotate-180 text-indigo-500' : ''}`}
                />
              </button>

              {skillOpen && (
                <div className="absolute top-[76px] left-0 w-full z-50 bg-white dark:bg-slate-800 rounded-[16px] shadow-[0_16px_40px_rgba(0,0,0,0.12)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.5)] border border-slate-100 dark:border-slate-700 overflow-hidden py-1.5">
                  {SKILL_OPTIONS.map((opt) => {
                    const isSelected = opt.value === skill;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setSkill(opt.value);
                          setSkillOpen(false);
                        }}
                        className={`w-full h-[46px] flex items-center justify-between px-4 text-[15px] transition-colors ${
                          isSelected
                            ? 'bg-indigo-50/60 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-bold'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 font-medium'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {isSelected && <Check size={16} strokeWidth={3} className="text-indigo-600 dark:text-indigo-400 flex-shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Submit */}
          <div className="mt-7">
            <button
              onClick={handleFinish}
              disabled={!isValid}
              className={`w-full font-bold text-[15px] py-4 rounded-[16px] transition-all active:scale-[0.98] ${
                isValid
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed'
              }`}
            >
              Hoàn tất & Ra sân 🏸
            </button>
          </div>
        </div>

        {/* Skip hint */}
        <p className="text-[12px] text-slate-400 dark:text-slate-500 text-center mt-5 font-medium">
          Bạn có thể chỉnh sửa hồ sơ sau trong phần Cài đặt
        </p>
      </div>
    </div>
  );
}
