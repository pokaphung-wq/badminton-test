import { EquipmentItem, SessionEntry, ActivityItem } from './types';

function parseInputDate(dateString: string): Date {
  const [year, month, day] = dateString.split('-').map(Number);
  return year && month && day ? new Date(year, month - 1, day) : new Date(dateString);
}

export function calculateTotalEquipmentCost(items: EquipmentItem[]): number {
  return items.reduce((total, item) => total + item.price, 0);
}

export function calculateTotalSessionCost(sessions: SessionEntry[]): number {
  return sessions.reduce((total, session) => total + session.totalCost, 0);
}

export function calculateTotalSpending(items: EquipmentItem[], sessions: SessionEntry[]): number {
  return calculateTotalEquipmentCost(items) + calculateTotalSessionCost(sessions);
}

export function generateRecentActivities(items: EquipmentItem[], sessions: SessionEntry[]): ActivityItem[] {
  const activities: ActivityItem[] = [];

  items.forEach(item => {
    activities.push({
      id: `eq-${item.id}`,
      type: 'equipment',
      title: item.name,
      subtitle: `${item.brand} • ${item.category}`,
      amount: item.price,
      date: item.purchaseDate,
    });
  });

  sessions.forEach(session => {
    activities.push({
      id: `ss-${session.id}`,
      type: 'session',
      title: session.groupName,
      subtitle: 'Buổi giao lưu',
      amount: session.totalCost,
      date: session.date,
    });
  });

  // Sort by date descending (newest first)
  return activities.sort((a, b) => parseInputDate(b.date).getTime() - parseInputDate(a.date).getTime());
}

export function calculateSessionStats(sessions: SessionEntry[]) {
  return sessions.reduce(
    (stats, session) => {
      stats.totalSessions += 1;
      if (session.performance === 'Bùng nổ') stats.countBungNo += 1;
      else if (session.performance === 'Bình thường') stats.countBinhThuong += 1;
      else if (session.performance === 'Đuối') stats.countDuoi += 1;
      return stats;
    },
    { totalSessions: 0, countBungNo: 0, countBinhThuong: 0, countDuoi: 0 }
  );
}

export function calculateCurrentMonthSessionCost(sessions: SessionEntry[], now = new Date()): number {
  return sessions.reduce((total, session) => {
    const date = parseInputDate(session.date);
    const isCurrentMonth = date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
    return isCurrentMonth ? total + session.totalCost : total;
  }, 0);
}

export function calculateAverageSessionCost(sessions: SessionEntry[]): number {
  if (sessions.length === 0) return 0;
  return Math.round(calculateTotalSessionCost(sessions) / sessions.length);
}

export function countActiveEquipment(items: EquipmentItem[]): number {
  return items.filter(item => item.status === 'Đang dùng').length;
}

export function generateSmartInsights(items: EquipmentItem[], sessions: SessionEntry[]) {
  const insights: { title: string; body: string; tone: 'emerald' | 'indigo' | 'amber' }[] = [];
  const sessionStats = calculateSessionStats(sessions);
  const averageSessionCost = calculateAverageSessionCost(sessions);
  const activeEquipment = countActiveEquipment(items);

  if (items.length === 0 && sessions.length === 0) {
    insights.push({
      title: 'Bắt đầu nhẹ nhàng',
      body: 'Thêm món đồ đang dùng hoặc buổi giao lưu gần nhất để app bắt đầu tính chi phí cho bạn.',
      tone: 'emerald',
    });
    return insights;
  }

  if (activeEquipment === 0 && items.length > 0) {
    insights.push({
      title: 'Tủ đồ cần cập nhật',
      body: 'Bạn chưa có món nào ở trạng thái đang dùng. Đánh dấu vợt hoặc giày chính để xem tủ đồ sát thực tế hơn.',
      tone: 'amber',
    });
  }

  if (sessions.length >= 3 && averageSessionCost > 0) {
    insights.push({
      title: 'Nhịp chi trung bình',
      body: `Mỗi buổi giao lưu đang khoảng ${new Intl.NumberFormat('vi-VN').format(averageSessionCost)} đ. Con số này giúp bạn so sánh giữa các sân/nhóm.`,
      tone: 'indigo',
    });
  }

  if (sessionStats.countBungNo > sessionStats.countDuoi && sessions.length >= 2) {
    insights.push({
      title: 'Phong độ đang ổn',
      body: 'Số buổi bùng nổ đang nhiều hơn số buổi đuối. Cứ lưu đều để nhìn rõ nhịp chơi của bạn theo thời gian.',
      tone: 'emerald',
    });
  }

  if (insights.length === 0) {
    insights.push({
      title: 'Dữ liệu đang đẹp dần',
      body: 'Tiếp tục lưu đều tủ đồ và buổi giao lưu, dashboard sẽ có thêm góc nhìn rõ hơn về chi phí và phong độ.',
      tone: 'indigo',
    });
  }

  return insights.slice(0, 3);
}
