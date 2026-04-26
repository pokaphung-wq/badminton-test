"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '../../../lib/store';

export default function LoginPage() {
  const router = useRouter();
  const { isLoggedIn, isOnboarded, isHydrated, login } = useAppContext();

  // If already logged in, redirect away from login page
  useEffect(() => {
    if (!isHydrated) return;
    if (isLoggedIn) {
      router.replace(isOnboarded ? '/' : '/onboarding');
    }
  }, [isLoggedIn, isOnboarded, isHydrated, router]);

  const handleLogin = () => {
    login();
    router.push(isOnboarded ? '/' : '/onboarding');
  };

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center relative overflow-hidden px-5 py-10">
      {/* ── Background treatment ── */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div className="absolute inset-0 bg-[#f5f7f6] dark:bg-[#0c1220]"></div>
        <div className="absolute -top-[20%] -left-[20%] w-[70%] h-[70%] rounded-full bg-emerald-200/35 dark:bg-emerald-800/12 blur-[110px]"></div>
        <div className="absolute -bottom-[15%] -right-[15%] w-[60%] h-[60%] rounded-full bg-indigo-200/25 dark:bg-indigo-800/10 blur-[100px]"></div>
        <div className="absolute top-[50%] left-[60%] w-[30%] h-[30%] rounded-full bg-amber-100/15 dark:bg-amber-900/5 blur-[80px]"></div>
        <div
          className="absolute inset-0 opacity-[0.02] dark:opacity-[0.035]"
          style={{
            backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 14px, #64748b 14px, #64748b 15px)`,
          }}
        ></div>
      </div>

      {/* ── Main content ── */}
      <div className="w-full max-w-sm relative" style={{ zIndex: 1 }}>
        {/* Logo / Icon */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 rounded-[24px] bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-700/20 mb-5">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="text-white">
              {/* Shuttlecock shape */}
              <path d="M20 4C13 4 8 9 8 16c0 5 3 9.5 7.5 11.5L20 36l4.5-8.5C29 25.5 32 21 32 16c0-7-5-12-12-12z" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              <path d="M20 4v24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
              <path d="M8 16h24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
              <path d="M11 9h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.4"/>
              <path d="M11 23h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.4"/>
            </svg>
          </div>
          <h1 className="text-[26px] font-extrabold text-slate-900 dark:text-white tracking-tight mb-1.5">
            Sổ tay thể thao
          </h1>
          <p className="text-[14px] text-slate-500 dark:text-slate-400 font-medium text-center leading-relaxed max-w-[260px]">
            Quản lý chi tiêu cầu lông gọn gàng & chuyên nghiệp hơn
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-[28px] p-7 shadow-[0_8px_40px_rgba(0,0,0,0.05)] dark:shadow-[0_8px_40px_rgba(0,0,0,0.25)] border border-slate-100/80 dark:border-slate-700/60">
          
          {/* Quick local sign-in. Real Google auth can be wired to Supabase later. */}
          <button
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-3 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-[15px] py-4 rounded-[16px] transition-all active:scale-[0.98] shadow-lg shadow-slate-900/10 dark:shadow-white/10 mb-5"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3l7 4v5c0 4.4-2.9 7.7-7 9-4.1-1.3-7-4.6-7-9V7l7-4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Vào app trên thiết bị này
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-slate-200/60 dark:bg-slate-700/60"></div>
            <span className="text-[11px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-widest">sắp có</span>
            <div className="flex-1 h-px bg-slate-200/60 dark:bg-slate-700/60"></div>
          </div>

          {/* Email field – aesthetic placeholder for future */}
          <div className="flex flex-col space-y-1.5 mb-4">
            <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Email</label>
            <input
              type="email"
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[16px] px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-slate-300 dark:hover:border-slate-600 font-medium text-[15px]"
              placeholder="you@email.com"
              disabled
            />
          </div>

          <button
            disabled
            className="w-full bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 font-bold text-[15px] py-4 rounded-[16px] cursor-not-allowed"
          >
            Đăng nhập email sẽ được kết nối sau
          </button>
        </div>

        {/* Terms */}
        <p className="text-[11px] text-slate-400 dark:text-slate-500 text-center mt-6 leading-relaxed px-4 max-w-[300px] mx-auto">
          Bằng việc đăng nhập, bạn đồng ý với{' '}
          <span className="text-slate-600 dark:text-slate-300 font-semibold">Điều khoản</span> và{' '}
          <span className="text-slate-600 dark:text-slate-300 font-semibold">Chính sách bảo mật</span>
        </p>
      </div>
    </div>
  );
}
