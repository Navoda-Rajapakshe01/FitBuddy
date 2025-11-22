// src/utils/statsUtils.js
// Helpers to compute streaks, recent summaries, and simple trend deltas.
import { getTodayKey } from './dateUtils';

const dateKeysBackwards = (days) => {
  const result = [];
  const today = new Date(getTodayKey());
  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    result.push(d.toISOString().split('T')[0]);
  }
  return result;
};

export const lastNDaysSeries = (history = {}, days = 7) => {
  const keys = dateKeysBackwards(days);
  return keys.map((key) => {
    const raw = history[key];
    const value =
      typeof raw === 'object' && raw !== null ? Object.values(raw).filter(Boolean).length : raw || 0;
    return { key, value };
  });
};

export const computeStreak = (history = {}, predicate = (v) => v > 0) => {
  let streak = 0;
  let date = new Date(getTodayKey());
  while (true) {
    const key = date.toISOString().split('T')[0];
    const val = history[key] || 0;
    if (!predicate(val)) break;
    streak += 1;
    date.setDate(date.getDate() - 1);
  }
  return streak;
};

export const computeTrend = (series = []) => {
  if (series.length < 4) return 0;
  const mid = Math.floor(series.length / 2);
  const firstAvg =
    series.slice(0, mid).reduce((sum, item) => sum + item.value, 0) / Math.max(1, mid);
  const lastAvg =
    series.slice(mid).reduce((sum, item) => sum + item.value, 0) / Math.max(1, series.length - mid);
  if (firstAvg === 0) return lastAvg > 0 ? 100 : 0;
  return Math.round(((lastAvg - firstAvg) / firstAvg) * 100);
};

export const badgeForStreak = (streak) => {
  if (streak >= 14) return 'Consistency Champ';
  if (streak >= 7) return 'One Week Strong';
  if (streak >= 3) return 'Getting Started';
  return null;
};
