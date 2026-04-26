import { EquipmentItem, SessionEntry, ActivityItem } from './types';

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
  return activities.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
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
