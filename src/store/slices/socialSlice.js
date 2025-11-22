// src/store/slices/socialSlice.js
// Manages challenges, buddies, reminders, and social sharing preferences.
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  buddies: [
    { id: 'b1', name: 'Alex', status: 'Active' },
    { id: 'b2', name: 'Jordan', status: 'Cheering you on' },
  ],
  challenges: [
    { id: 'c1', title: '7-day Hydration', description: 'Hit your water goal 7 days straight.', joined: true, completed: false },
    { id: 'c2', title: '5-workout Week', description: 'Complete 5 workouts this week.', joined: false, completed: false },
    { id: 'c3', title: 'Mindful Evenings', description: '5 nights of 5-min breathing.', joined: false, completed: false },
  ],
  remindersEnabled: true,
};

const socialSlice = createSlice({
  name: 'social',
  initialState,
  reducers: {
    toggleJoinChallenge: (state, action) => {
      const id = action.payload;
      state.challenges = state.challenges.map((c) =>
        c.id === id ? { ...c, joined: !c.joined, completed: c.joined ? false : c.completed } : c
      );
    },
    markChallengeComplete: (state, action) => {
      const id = action.payload;
      state.challenges = state.challenges.map((c) => (c.id === id ? { ...c, completed: true, joined: true } : c));
    },
    toggleReminders: (state) => {
      state.remindersEnabled = !state.remindersEnabled;
    },
  },
});

export const { toggleJoinChallenge, markChallengeComplete, toggleReminders } = socialSlice.actions;
export default socialSlice.reducer;
