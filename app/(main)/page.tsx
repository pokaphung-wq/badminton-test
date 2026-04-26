"use client";

import React from 'react';
import { AppHeader } from '../../components/layout/AppHeader';
import { SummaryCard } from '../../components/ui/SummaryCard';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { useAppContext } from '../../lib/store';
import { 
  calculateTotalSpending, 
  calculateTotalEquipmentCost, 
  calculateTotalSessionCost,
  generateRecentActivities,
  calculateSessionStats
} from '../../lib/calculations';
import { EmptyState } from '../../components/ui/EmptyState';
import { Clock } from 'lucide-react';
import { formatDateVi } from '../../lib/date';

export default function OverviewPage() {
  const { equipment, sessions } = useAppContext();

  const totalSpending = calculateTotalSpending(equipment, sessions);
  const equipmentCost = calculateTotalEquipmentCost(equipment);
  const sessionCost = calculateTotalSessionCost(sessions);
  const sessionStats = calculateSessionStats(sessions);
  const recentActivities = generateRecentActivities(equipment, sessions).slice(0, 5);

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  return (
    <main className="min-h-full flex flex-col">
      <AppHeader title="Tổng quan" />
      
      <div className="p-4 flex-1">
        <SummaryCard 
          totalSpending={totalSpending}
          equipmentCost={equipmentCost}
          sessionCost={sessionCost}
          sessionStats={sessionStats}
        />

        <div className="mt-8">
          <SectionHeader title="Chi gần đây" />
          
          {recentActivities.length === 0 ? (
            <EmptyState 
              title="Chưa có dữ liệu" 
              description="Thêm món đồ hoặc buổi giao lưu để xem lịch sử." 
              icon={<Clock size={32} strokeWidth={1.5} />}
            />
          ) : (
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-[24px] shadow-[0_4px_20px_rgb(0,0,0,0.02)] border border-slate-100 dark:border-slate-700 overflow-hidden">
              {recentActivities.map((activity, index) => (
                <div 
                  key={activity.id} 
                  className={`flex justify-between items-center p-4 ${
                    index !== recentActivities.length - 1 ? 'border-b border-slate-50 dark:border-slate-700' : ''
                  } hover:bg-slate-50/50 dark:hover:bg-slate-700/50 transition-colors`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-11 h-11 rounded-[14px] flex items-center justify-center text-xl shadow-sm border ${
                      activity.type === 'equipment' 
                        ? 'bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 border-orange-100/50 dark:border-orange-800/50' 
                        : 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border-indigo-100/50 dark:border-indigo-800/50'
                    }`}>
                      {activity.type === 'equipment' ? '🛍️' : '🏸'}
                    </div>
                    <div>
                      <h4 className="text-slate-900 dark:text-white font-bold text-[14px] leading-tight mb-0.5">{activity.title}</h4>
                      <p className="text-slate-400 dark:text-slate-400 text-[11px] font-semibold uppercase tracking-wider">{activity.subtitle} • {formatDateVi(activity.date)}</p>
                    </div>
                  </div>
                  <div className="text-right pl-3">
                    <span className="text-slate-900 dark:text-white font-extrabold text-[15px]">
                      {formatMoney(activity.amount)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
