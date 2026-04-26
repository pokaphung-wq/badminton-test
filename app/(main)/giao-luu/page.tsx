"use client";

import React, { useState } from 'react';
import { AppHeader } from '../../../components/layout/AppHeader';
import { useAppContext } from '../../../lib/store';
import { SessionCard } from '../../../components/ui/SessionCard';
import { CustomSelect } from '../../../components/ui/CustomSelect';
import { MoneyInput } from '../../../components/ui/MoneyInput';
import { SectionHeader } from '../../../components/ui/SectionHeader';
import { PerformanceLevel, SessionEntry } from '../../../lib/types';
import { EmptyState } from '../../../components/ui/EmptyState';
import { Ghost, Flame, Smile, Frown } from 'lucide-react';
import { ConfirmDeleteDialog } from '../../../components/ui/ConfirmDeleteDialog';
import { getTodayInputValue } from '../../../lib/date';

export default function SessionsPage() {
  const { sessions, addSession, updateSession, deleteSession } = useAppContext();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [groupName, setGroupName] = useState('');
  const [courtFee, setCourtFee] = useState<number>(0);
  const [waterFee, setWaterFee] = useState<number>(0);
  const [shuttleCount, setShuttleCount] = useState<number>(1);
  const [shuttlePrice, setShuttlePrice] = useState<number>(20000);
  const [performance, setPerformance] = useState<PerformanceLevel>('Bình thường');
  const [date, setDate] = useState(getTodayInputValue());

  const resetForm = () => {
    setEditingId(null);
    setGroupName('');
    setCourtFee(0);
    setWaterFee(0);
    setShuttleCount(1);
    setShuttlePrice(20000);
    setPerformance('Bình thường');
    setDate(getTodayInputValue());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupName) return;

    const shuttleCost = shuttleCount * shuttlePrice;
    const totalCost = courtFee + waterFee + shuttleCost;

    if (editingId) {
      updateSession(editingId, {
        groupName,
        courtFee,
        waterFee,
        shuttleCount,
        shuttlePrice,
        shuttleCost,
        totalCost,
        performance,
        date
      });
    } else {
      addSession({
        groupName,
        courtFee,
        waterFee,
        shuttleCount,
        shuttlePrice,
        shuttleCost,
        totalCost,
        performance,
        date
      });
    }

    resetForm();
  };

  const handleEdit = (session: SessionEntry) => {
    setEditingId(session.id);
    setGroupName(session.groupName);
    setCourtFee(session.courtFee);
    setWaterFee(session.waterFee);
    setShuttleCount(session.shuttleCount);
    setShuttlePrice(session.shuttlePrice);
    setPerformance(session.performance);
    setDate(session.date);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-full flex flex-col">
      <AppHeader title="Giao lưu" />
      
      <div className="p-4 flex-1">
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] border border-slate-100 dark:border-slate-700 p-6 mb-8">
          <SectionHeader title={editingId ? "Cập nhật buổi giao lưu" : "Lưu buổi giao lưu"} />
          <form onSubmit={handleSubmit} className="space-y-4 mt-5">
            
            <div className="flex flex-col space-y-1.5">
              <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Nhóm / Sân</label>
              <input 
                type="text" 
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[16px] px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-slate-300 dark:hover:border-slate-600 font-medium text-[15px]"
                placeholder="VD: Sân Viettel"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <MoneyInput 
                label="Tiền sân"
                value={courtFee}
                onChange={setCourtFee}
                required
              />
              <MoneyInput 
                label="Tiền nước"
                value={waterFee}
                onChange={setWaterFee}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Số lượng cầu</label>
                <input 
                  type="number" 
                  min="0"
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[16px] px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-slate-300 dark:hover:border-slate-600 font-bold text-[15px]"
                  value={shuttleCount}
                  onChange={(e) => setShuttleCount(parseInt(e.target.value) || 0)}
                  required
                />
              </div>
              <MoneyInput 
                label="Giá 1 quả"
                value={shuttlePrice}
                onChange={setShuttlePrice}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Phong độ hôm nay</label>
                <div className="flex bg-slate-100/50 dark:bg-slate-900/50 p-1 rounded-[16px] border border-slate-200/50 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => setPerformance('Đuối')}
                    className={`flex-1 flex justify-center items-center py-2.5 rounded-[12px] transition-all ${performance === 'Đuối' ? 'bg-white dark:bg-slate-800 shadow-sm border border-slate-200/50 dark:border-slate-600 text-rose-600 dark:text-rose-400 scale-[1.02]' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'}`}
                  >
                    <Frown size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPerformance('Bình thường')}
                    className={`flex-1 flex justify-center items-center py-2.5 rounded-[12px] transition-all ${performance === 'Bình thường' ? 'bg-white dark:bg-slate-800 shadow-sm border border-slate-200/50 dark:border-slate-600 text-slate-700 dark:text-slate-200 scale-[1.02]' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'}`}
                  >
                    <Smile size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPerformance('Bùng nổ')}
                    className={`flex-1 flex justify-center items-center py-2.5 rounded-[12px] transition-all ${performance === 'Bùng nổ' ? 'bg-white dark:bg-slate-800 shadow-sm border border-slate-200/50 dark:border-slate-600 text-emerald-600 dark:text-emerald-400 scale-[1.02]' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'}`}
                  >
                    <Flame size={20} />
                  </button>
                </div>
              </div>
              <div className="flex flex-col space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Ngày chơi</label>
                <input 
                  type="date" 
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[16px] px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-slate-300 dark:hover:border-slate-600 font-medium text-[15px]"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="pt-4">
              <div className="flex justify-between items-center bg-indigo-50/50 dark:bg-indigo-900/20 p-4 rounded-[16px] border border-indigo-100 dark:border-indigo-800/50 mb-5">
                <span className="text-indigo-900 dark:text-indigo-300 font-semibold text-[13px] uppercase tracking-wider">Tổng tiền dự tính</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-extrabold text-[22px]">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(courtFee + waterFee + (shuttleCount * shuttlePrice))}
                </span>
              </div>

              <div className="flex gap-3">
                {editingId && (
                  <button 
                    type="button"
                    onClick={resetForm}
                    className="w-1/3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-4 rounded-[16px] transition-all active:scale-[0.98]"
                  >
                    Hủy
                  </button>
                )}
                <button 
                  type="submit"
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-[16px] transition-all active:scale-[0.98] shadow-lg shadow-indigo-600/20"
                >
                  {editingId ? "Cập nhật" : "Lưu buổi đánh"}
                </button>
              </div>
            </div>
          </form>
        </div>

        <SectionHeader title="Lịch sử giao lưu" />
        {sessions.length === 0 ? (
          <EmptyState 
            title="Chưa có dữ liệu" 
            description="Hãy lưu buổi giao lưu đầu tiên của bạn" 
            icon={<Ghost size={32} strokeWidth={1.5} />}
          />
        ) : (
          <div className="space-y-3">
            {sessions.slice().reverse().map((session) => (
              <SessionCard 
                key={session.id} 
                session={session} 
                onEdit={() => handleEdit(session)}
                onDelete={() => setDeletingId(session.id)}
              />
            ))}
          </div>
        )}
      </div>

      <ConfirmDeleteDialog 
        isOpen={!!deletingId} 
        onConfirm={() => {
          if (deletingId) deleteSession(deletingId);
          setDeletingId(null);
        }} 
        onCancel={() => setDeletingId(null)} 
      />
    </main>
  );
}
