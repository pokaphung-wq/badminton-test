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
  calculateSessionStats,
  calculateCurrentMonthSessionCost,
  calculateAverageSessionCost,
  countActiveEquipment,
  generateSmartInsights
} from '../../lib/calculations';
import { EmptyState } from '../../components/ui/EmptyState';
import { Clock, Sparkles } from 'lucide-react';
import { formatDateVi } from '../../lib/date';

export default function OverviewPage() {
  const { equipment, sessions } = useAppContext();

  const totalSpending = calculateTotalSpending(equipment, sessions);
  const equipmentCost = calculateTotalEquipmentCost(equipment);
  const sessionCost = calculateTotalSessionCost(sessions);
  const sessionStats = calculateSessionStats(sessions);
  const currentMonthSessionCost = calculateCurrentMonthSessionCost(sessions);
  const averageSessionCost = calculateAverageSessionCost(sessions);
  const activeEquipmentCount = countActiveEquipment(equipment);
  const smartInsights = generateSmartInsights(equipment, sessions);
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
          currentMonthSessionCost={currentMonthSessionCost}
          averageSessionCost={averageSessionCost}
          activeEquipmentCount={activeEquipmentCount}
          sessionStats={sessionStats}
        />

        <div className="mt-8">
          <SectionHeader title="Gợi ý nhanh" />
          <div className="space-y-3">
            {smartInsights.map((insight) => {
              const toneClass = {
                emerald: 'bg-emerald-50/80 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800/50 text-emerald-700 dark:text-emerald-300',
                indigo: 'bg-indigo-50/80 dark:bg-indigo-900/20 border-indigo-100 dark:border-indigo-800/50 text-indigo-700 dark:text-indigo-300',
                amber: 'bg-amber-50/80 dark:bg-amber-900/20 border-amber-100 dark:border-amber-800/50 text-amber-700 dark:text-amber-300',
              }[insight.tone];

              return (
                <div key={insight.title} className={`rounded-[20px] border p-4 ${toneClass}`}>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-[12px] bg-white/70 dark:bg-slate-900/40 flex items-center justify-center shrink-0">
                      <Sparkles size={17} strokeWidth={2.3} />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-[14px] leading-tight mb-1">{insight.title}</h4>
                      <p className="text-[12px] leading-relaxed opacity-80 font-medium">{insight.body}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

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
