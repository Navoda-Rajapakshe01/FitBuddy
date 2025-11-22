// src/utils/dateUtils.js
// Simple date helpers focused on daily tracking (local time).
export const getTodayKey = () => {
  return new Date().toISOString().split('T')[0];
};

export const isSameDay = (dateKey) => dateKey === getTodayKey();
