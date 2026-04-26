export type EquipmentCategory = 'Vợt' | 'Giày' | 'Balo' | 'Phụ kiện' | 'Ống cầu' | 'Đan cước';

export type EquipmentStatus = 'Đang dùng' | 'Đã cất' | 'Đã thay';

export interface EquipmentItem {
  id: string;
  category: EquipmentCategory;
  status: EquipmentStatus;
  brand: string;
  name: string;
  price: number;
  purchaseDate: string; // ISO date string
  tag?: string; // Thẻ gợi nhớ
  stringType?: string; // Loại cước (only for Vợt)
  stringTension?: number; // Số KG căng (only for Vợt)
}

export type PerformanceLevel = 'Bùng nổ' | 'Bình thường' | 'Đuối';

export interface SessionEntry {
  id: string;
  groupName: string; // Tên sân/Nhóm
  courtFee: number; // Tiền sân
  waterFee: number; // Tiền nước
  shuttleCount: number; // Số lượng cầu
  shuttlePrice: number; // Giá mỗi quả cầu
  shuttleCost: number; // Tiền cầu (calculated: count * price)
  totalCost: number; // Tổng tiền (calculated)
  performance: PerformanceLevel; // Phong độ hôm nay
  date: string; // Ngày chơi (ISO date string)
}

export interface ActivityItem {
  id: string;
  type: 'equipment' | 'session';
  title: string;
  subtitle: string;
  amount: number;
  date: string; // ISO date string
}
