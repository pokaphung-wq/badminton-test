"use client";

import React, { useState } from 'react';
import { AppHeader } from '../../../components/layout/AppHeader';
import { useAppContext } from '../../../lib/store';
import { EquipmentCard } from '../../../components/ui/EquipmentCard';
import { CustomSelect } from '../../../components/ui/CustomSelect';
import { MoneyInput } from '../../../components/ui/MoneyInput';
import { SectionHeader } from '../../../components/ui/SectionHeader';
import { EquipmentCategory, EquipmentStatus, EquipmentItem } from '../../../lib/types';
import { EmptyState } from '../../../components/ui/EmptyState';
import { PackageOpen } from 'lucide-react';
import { ConfirmDeleteDialog } from '../../../components/ui/ConfirmDeleteDialog';
import { getTodayInputValue } from '../../../lib/date';

export default function InventoryPage() {
  const { equipment, addEquipment, updateEquipment, deleteEquipment } = useAppContext();
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [category, setCategory] = useState<EquipmentCategory>('Vợt');
  const [status, setStatus] = useState<EquipmentStatus>('Đang dùng');
  const [brand, setBrand] = useState('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number>(0);
  const [purchaseDate, setPurchaseDate] = useState(getTodayInputValue());
  const [tag, setTag] = useState('');
  const [stringType, setStringType] = useState('');
  const [stringTension, setStringTension] = useState<number>(0);

  const resetForm = () => {
    setEditingId(null);
    setCategory('Vợt');
    setStatus('Đang dùng');
    setBrand('');
    setName('');
    setPrice(0);
    setPurchaseDate(getTodayInputValue());
    setTag('');
    setStringType('');
    setStringTension(0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brand || !name || price <= 0) return;
    if (category === 'Vợt' && (!stringType || stringTension <= 0)) return;

    if (editingId) {
      updateEquipment(editingId, {
        category,
        status,
        brand,
        name,
        price,
        purchaseDate,
        tag: tag || undefined,
        stringType: category === 'Vợt' ? stringType : undefined,
        stringTension: category === 'Vợt' ? stringTension : undefined
      });
    } else {
      addEquipment({
        category,
        status,
        brand,
        name,
        price,
        purchaseDate,
        tag: tag || undefined,
        stringType: category === 'Vợt' ? stringType : undefined,
        stringTension: category === 'Vợt' ? stringTension : undefined
      });
    }

    resetForm();
  };

  const handleEdit = (item: EquipmentItem) => {
    setEditingId(item.id);
    setCategory(item.category);
    setStatus(item.status);
    setBrand(item.brand);
    setName(item.name);
    setPrice(item.price);
    setPurchaseDate(item.purchaseDate);
    setTag(item.tag || '');
    setStringType(item.stringType || '');
    setStringTension(item.stringTension || 0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-full flex flex-col">
      <AppHeader title="Tủ đồ" />
      
      <div className="p-4 flex-1">
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] border border-slate-100 dark:border-slate-700 p-6 mb-8">
          <SectionHeader title={editingId ? "Cập nhật món đồ" : "Thêm món đồ"} />
          <form onSubmit={handleSubmit} className="space-y-4 mt-5">
            <div className="grid grid-cols-2 gap-4">
              <CustomSelect 
                label="Phân loại"
                value={category}
                onChange={(val) => setCategory(val as EquipmentCategory)}
                options={[
                  { label: 'Vợt', value: 'Vợt' },
                  { label: 'Giày', value: 'Giày' },
                  { label: 'Balo', value: 'Balo' },
                  { label: 'Phụ kiện', value: 'Phụ kiện' },
                  { label: 'Ống cầu', value: 'Ống cầu' },
                  { label: 'Đan cước', value: 'Đan cước' }
                ]}
              />
              <CustomSelect 
                label="Trạng thái"
                value={status}
                onChange={(val) => setStatus(val as EquipmentStatus)}
                options={[
                  { label: 'Đang dùng', value: 'Đang dùng' },
                  { label: 'Đã cất', value: 'Đã cất' },
                  { label: 'Đã thay', value: 'Đã thay' }
                ]}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Hãng</label>
                <input 
                  type="text" 
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[16px] px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-slate-300 dark:hover:border-slate-600 font-medium text-[15px]"
                  placeholder="VD: Yonex"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Tên món đồ</label>
                <input 
                  type="text" 
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[16px] px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-slate-300 dark:hover:border-slate-600 font-medium text-[15px]"
                  placeholder="VD: Astrox 88D"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            <MoneyInput 
              label="Giá"
              value={price}
              onChange={setPrice}
              required
            />

            {category === 'Vợt' && (
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Loại cước</label>
                  <input 
                    type="text" 
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[16px] px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-slate-300 dark:hover:border-slate-600 font-medium text-[15px]"
                    placeholder="VD: BG65, Aerobite"
                    value={stringType}
                    onChange={(e) => setStringType(e.target.value)}
                    required
                  />
                </div>
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Số KG căng</label>
                  <input 
                    type="number" 
                    min="1"
                    step="0.5"
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[16px] px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-slate-300 dark:hover:border-slate-600 font-bold text-[15px]"
                    placeholder="VD: 11"
                    value={stringTension || ''}
                    onChange={(e) => setStringTension(parseFloat(e.target.value) || 0)}
                    required
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Ngày mua</label>
                <input 
                  type="date" 
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[16px] px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-slate-300 dark:hover:border-slate-600 font-medium text-[15px]"
                  value={purchaseDate}
                  onChange={(e) => setPurchaseDate(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Thẻ gợi nhớ</label>
                <input 
                  type="text" 
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[16px] px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-slate-300 dark:hover:border-slate-600 font-medium text-[15px]"
                  placeholder="Tùy chọn"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                />
              </div>
            </div>

            <div className="flex gap-3 mt-4">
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
                {editingId ? "Cập nhật" : "Lưu món đồ"}
              </button>
            </div>
          </form>
        </div>

        <SectionHeader title="Danh sách thiết bị" />
        {equipment.length === 0 ? (
          <EmptyState 
            title="Chưa có dữ liệu" 
            description="Hãy thêm món đồ đầu tiên của bạn" 
            icon={<PackageOpen size={32} strokeWidth={1.5} />}
          />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {equipment.slice().reverse().map((item) => (
              <EquipmentCard 
                key={item.id} 
                item={item} 
                onEdit={() => handleEdit(item)}
                onDelete={() => setDeletingId(item.id)}
              />
            ))}
          </div>
        )}
      </div>

      <ConfirmDeleteDialog 
        isOpen={!!deletingId} 
        onConfirm={() => {
          if (deletingId) deleteEquipment(deletingId);
          setDeletingId(null);
        }} 
        onCancel={() => setDeletingId(null)} 
      />
    </main>
  );
}
