// src/store/slices/waterSlice.js
// Manages daily water intake and historical tracking.
import { createSlice } from '@reduxjs/toolkit';
import { getTodayKey } from '../../utils/dateUtils';

const today = getTodayKey();

const initialState = {
  todayIntakeMl: 0,
  dailyGoalMl: 3000,
  history: {},
  lastUpdatedDate: today,
};

const ensureToday = (state) => {
  const current = getTodayKey();
  if (state.lastUpdatedDate !== current) {
    state.lastUpdatedDate = current;
    state.todayIntakeMl = 0;
  }
};

const waterSlice = createSlice({
  name: 'water',
  initialState,
  reducers: {
    addWater: (state, action) => {
      ensureToday(state);
      const amount = action.payload || 0;
      state.todayIntakeMl = Math.max(0, state.todayIntakeMl + amount);
      state.history[state.lastUpdatedDate] = state.todayIntakeMl;
    },
    resetToday: (state) => {
      ensureToday(state);
      state.todayIntakeMl = 0;
      state.history[state.lastUpdatedDate] = 0;
    },
    setDailyGoal: (state, action) => {
      state.dailyGoalMl = action.payload || state.dailyGoalMl;
    },
    clearWaterHistory: () => initialState,
  },
});

export const { addWater, resetToday, setDailyGoal, clearWaterHistory } = waterSlice.actions;
export default waterSlice.reducer;
