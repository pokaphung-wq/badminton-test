import React from 'react';

interface SummaryCardProps {
  totalSpending: number;
  equipmentCost: number;
  sessionCost: number;
  currentMonthSessionCost: number;
  averageSessionCost: number;
  activeEquipmentCount: number;
  sessionStats: {
    totalSessions: number;
    countBungNo: number;
    countBinhThuong: number;
    countDuoi: number;
  };
}

export function SummaryCard({
  totalSpending,
  equipmentCost,
  sessionCost,
  currentMonthSessionCost,
  averageSessionCost,
  activeEquipmentCount,
  sessionStats
}: SummaryCardProps) {
  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
  };

  return (
    <div className="bg-gradient-to-br from-emerald-700 via-emerald-800 to-teal-900 rounded-[28px] p-7 text-white shadow-xl shadow-emerald-900/20 mb-8 relative overflow-hidden">
      {/* Subtle Pattern Background */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
      <div className="absolute top-0 right-0 p-8 opacity-20 blur-3xl rounded-full bg-emerald-300 w-40 h-40 transform translate-x-12 -translate-y-12"></div>
      
      <div className="mb-6 relative z-10">
        <p className="text-emerald-100/80 text-[11px] font-semibold uppercase tracking-widest mb-2 drop-shadow-sm">Tổng chi phí</p>
        <h2 className="text-[34px] font-extrabold tracking-tight leading-none drop-shadow-md">{formatMoney(totalSpending)}</h2>
      </div>
      
      <div className="flex gap-3 relative z-10 mb-5 pb-5 border-b border-white/10">
        <div className="flex-1 bg-white/10 rounded-2xl p-4 backdrop-blur-md border border-white/20 shadow-sm">
          <p className="text-emerald-100 text-[10px] font-semibold uppercase tracking-widest mb-1.5">Dụng cụ</p>
          <p className="font-bold text-[15px] tracking-tight">{formatMoney(equipmentCost)}</p>
        </div>
        <div className="flex-1 bg-white/10 rounded-2xl p-4 backdrop-blur-md border border-white/20 shadow-sm">
          <p className="text-emerald-100 text-[10px] font-semibold uppercase tracking-widest mb-1.5">Giao lưu</p>
          <p className="font-bold text-[15px] tracking-tight">{formatMoney(sessionCost)}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 relative z-10 mb-5 pb-5 border-b border-white/10">
        <div className="bg-white/10 rounded-2xl p-3 border border-white/15">
          <p className="text-emerald-100/70 text-[8px] uppercase tracking-widest font-bold mb-1">Tháng này</p>
          <p className="font-extrabold text-[12px] leading-tight">{formatMoney(currentMonthSessionCost)}</p>
        </div>
        <div className="bg-white/10 rounded-2xl p-3 border border-white/15">
          <p className="text-emerald-100/70 text-[8px] uppercase tracking-widest font-bold mb-1">TB/buổi</p>
          <p className="font-extrabold text-[12px] leading-tight">{formatMoney(averageSessionCost)}</p>
        </div>
        <div className="bg-white/10 rounded-2xl p-3 border border-white/15">
          <p className="text-emerald-100/70 text-[8px] uppercase tracking-widest font-bold mb-1">Đang dùng</p>
          <p className="font-extrabold text-[12px] leading-tight">{activeEquipmentCount} món</p>
        </div>
      </div>

      <div className="relative z-10 flex justify-between items-center text-center">
        <div>
          <p className="text-emerald-100/70 text-[9px] uppercase tracking-widest font-bold mb-1">Số buổi</p>
          <p className="font-extrabold text-[15px]">{sessionStats.totalSessions}</p>
        </div>
        <div className="w-px h-6 bg-white/10"></div>
        <div>
          <p className="text-emerald-100/70 text-[9px] uppercase tracking-widest font-bold mb-1">Bùng nổ</p>
          <p className="font-extrabold text-[15px]">{sessionStats.countBungNo}</p>
        </div>
        <div className="w-px h-6 bg-white/10"></div>
        <div>
          <p className="text-emerald-100/70 text-[9px] uppercase tracking-widest font-bold mb-1">Bình thường</p>
          <p className="font-extrabold text-[15px]">{sessionStats.countBinhThuong}</p>
        </div>
        <div className="w-px h-6 bg-white/10"></div>
        <div>
          <p className="text-emerald-100/70 text-[9px] uppercase tracking-widest font-bold mb-1">Đuối</p>
          <p className="font-extrabold text-[15px]">{sessionStats.countDuoi}</p>
        </div>
      </div>
    </div>
  );
}
