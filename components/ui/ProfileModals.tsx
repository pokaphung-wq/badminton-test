import React, { useState, useRef, useEffect } from 'react';
import { User, Settings, Download, Upload } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '../../lib/store';
import { getTodayInputValue } from '../../lib/date';

interface ProfileModalsProps {
  activeModal: 'thong-tin' | 'cai-dat' | 'dang-xuat' | null;
  onClose: () => void;
}

export function ProfileModals({ activeModal, onClose }: ProfileModalsProps) {
  const { theme, setTheme, userProfile, setUserProfile, logout, exportData, importData } = useAppContext();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [tempProfile, setTempProfile] = useState(userProfile);
  const [restoreMessage, setRestoreMessage] = useState('');

  useEffect(() => {
    setTempProfile(userProfile);
  }, [userProfile, activeModal]);

  const handleExport = () => {
    const backup = exportData();
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `so-tay-cau-long-${getTodayInputValue()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      importData(JSON.parse(text));
      setRestoreMessage('Đã khôi phục dữ liệu thành công.');
    } catch {
      setRestoreMessage('File sao lưu không hợp lệ.');
    } finally {
      event.target.value = '';
    }
  };

  if (!activeModal) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm transition-opacity">
      <div className="bg-white dark:bg-slate-800 rounded-[24px] p-6 w-full max-w-sm shadow-[0_20px_40px_rgb(0,0,0,0.12)] animate-in fade-in zoom-in-95 duration-200 relative border border-slate-100 dark:border-slate-700">
        
        {activeModal === 'thong-tin' && (
          <>
            <h3 className="text-[18px] font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight flex items-center gap-2">
              <User size={20} className="text-indigo-500" /> Thông tin cá nhân
            </h3>
            <div className="space-y-4 mb-6">
              <div className="flex flex-col space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Họ tên</label>
                <input 
                  type="text" 
                  value={tempProfile.name}
                  onChange={(e) => setTempProfile({...tempProfile, name: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[16px] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-[15px]"
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Tuổi</label>
                <input 
                  type="text" 
                  value={tempProfile.age}
                  onChange={(e) => setTempProfile({...tempProfile, age: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[16px] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-[15px]"
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1">Kinh nghiệm chơi</label>
                <input 
                  type="text" 
                  value={tempProfile.experience}
                  onChange={(e) => setTempProfile({...tempProfile, experience: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[16px] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-[15px]"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={onClose} className="flex-1 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-3.5 rounded-[16px] transition-all active:scale-[0.98]">
                Đóng
              </button>
              <button onClick={() => { setUserProfile(tempProfile); onClose(); }} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-[16px] transition-all active:scale-[0.98] shadow-lg shadow-indigo-600/20">
                Lưu
              </button>
            </div>
          </>
        )}

        {activeModal === 'cai-dat' && (
          <>
            <h3 className="text-[18px] font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight flex items-center gap-2">
              <Settings size={20} className="text-slate-500" /> Cài đặt
            </h3>
            <div className="mb-6">
              <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1 block mb-2">Chế độ giao diện</label>
              <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-[16px] border border-slate-200 dark:border-slate-700">
                <button
                  onClick={() => setTheme('light')}
                  className={`flex-1 flex justify-center items-center py-3 rounded-[12px] transition-all font-bold text-[14px] ${theme === 'light' ? 'bg-white shadow-sm border border-slate-200/50 text-slate-900' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                >
                  Sáng
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`flex-1 flex justify-center items-center py-3 rounded-[12px] transition-all font-bold text-[14px] ${theme === 'dark' ? 'bg-slate-800 shadow-sm border border-slate-700 text-white' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                >
                  Tối
                </button>
              </div>
            </div>
            <div className="mb-6">
              <label className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 ml-1 block mb-2">Dữ liệu cá nhân</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleExport}
                  className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-[16px] transition-all active:scale-[0.98] shadow-lg shadow-emerald-600/20"
                >
                  <Download size={16} /> Sao lưu
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-[16px] transition-all active:scale-[0.98] shadow-lg shadow-indigo-600/20"
                >
                  <Upload size={16} /> Khôi phục
                </button>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleImport}
                className="hidden"
              />
              {restoreMessage && (
                <p className="mt-2 text-[12px] text-slate-500 dark:text-slate-400 font-medium">{restoreMessage}</p>
              )}
            </div>
            <button onClick={onClose} className="w-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-3.5 rounded-[16px] transition-all active:scale-[0.98]">
              Xong
            </button>
          </>
        )}

        {activeModal === 'dang-xuat' && (
          <>
            <h3 className="text-[18px] font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight text-center">
              Đăng xuất?
            </h3>
            <p className="text-[13px] text-slate-500 dark:text-slate-400 text-center mb-6 leading-relaxed">
              Bạn có chắc muốn đăng xuất không?
            </p>
            <div className="flex gap-3">
              <button onClick={onClose} className="flex-1 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-3.5 rounded-[16px] transition-all active:scale-[0.98]">
                Hủy
              </button>
              <button
                onClick={() => {
                  logout();
                  onClose();
                  router.replace('/login');
                }}
                className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold py-3.5 rounded-[16px] transition-all active:scale-[0.98] shadow-lg shadow-rose-600/20"
              >
                Đăng xuất
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
