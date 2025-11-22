// src/store/slices/planSlice.js
// Generates simple weekly plans based on user goals and focus areas.
import { createSlice } from '@reduxjs/toolkit';

const defaultGoals = {
  goalType: 'maintain',
  focusArea: 'mobility',
  daysPerWeek: 3,
};

const focusTemplates = {
  strength: ['Strength', 'Strength', 'Mobility', 'Strength', 'Conditioning'],
  mobility: ['Mobility', 'Mobility', 'Strength', 'Mobility', 'Conditioning'],
  conditioning: ['Conditioning', 'Strength', 'Mobility', 'Conditioning', 'Restorative'],
};

const buildPlan = (goals) => {
  const { focusArea, daysPerWeek } = goals;
  const template = focusTemplates[focusArea] || focusTemplates.mobility;
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map((day, idx) => {
    if (idx >= daysPerWeek) {
      return { day, focus: 'Rest', items: ['Light walk', 'Stretch 5-10 min'] };
    }
    const focus = template[idx % template.length];
    const items = [
      focus === 'Strength' ? '30-45m strength session' : undefined,
      focus === 'Mobility' ? '15-20m mobility flow' : undefined,
      focus === 'Conditioning' ? '20-30m cardio/interval' : undefined,
      'Drink 2.5-3L water',
      '5m breathing / wind-down',
    ].filter(Boolean);
    return { day, focus, items };
  });
};

const initialState = {
  goals: defaultGoals,
  weeklyPlan: buildPlan(defaultGoals),
};

const planSlice = createSlice({
  name: 'plan',
  initialState,
  reducers: {
    setGoals: (state, action) => {
      state.goals = { ...state.goals, ...action.payload };
    },
    generatePlan: (state) => {
      state.weeklyPlan = buildPlan(state.goals);
    },
  },
});

export const { setGoals, generatePlan } = planSlice.actions;
export default planSlice.reducer;
