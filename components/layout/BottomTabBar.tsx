"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, Users } from 'lucide-react';

export function BottomTabBar() {
  const pathname = usePathname();

  const tabs = [
    { name: 'Tổng quan', href: '/', icon: LayoutDashboard },
    { name: 'Tủ đồ', href: '/tu-do', icon: Package },
    { name: 'Giao lưu', href: '/giao-luu', icon: Users },
  ];

  return (
    <div className="shrink-0 px-4 pb-3 pt-2">
      <nav className="bg-white/92 dark:bg-slate-800/92 backdrop-blur-2xl border border-slate-200/40 dark:border-slate-600/40 shadow-[0_-4px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_-4px_30px_rgba(0,0,0,0.3)] rounded-full px-2 py-1.5 flex justify-around items-center h-[60px]">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          const Icon = tab.icon;
          
          return (
            <Link 
              key={tab.name} 
              href={tab.href}
              className={`flex items-center justify-center h-[44px] px-4 rounded-full transition-all duration-200 ${
                isActive 
                  ? 'bg-emerald-100/70 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300' 
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
                {isActive && (
                  <span className="text-[12px] font-bold tracking-wide whitespace-nowrap">
                    {tab.name}
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
