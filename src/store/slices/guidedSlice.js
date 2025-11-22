// src/store/slices/guidedSlice.js
// Stores guided workout routines and persists progress.
import { createSlice } from '@reduxjs/toolkit';

const routines = [
  {
    id: 'mobility',
    name: '10-min Mobility Boost',
    description: 'Light flow with rests to loosen joints and wake up muscles.',
    steps: [
      { title: 'Cat-Cow Flow', durationSec: 40, restSec: 15, cue: 'Slow spine waves with deep breaths.' },
      { title: 'Worlds Greatest Stretch', durationSec: 45, restSec: 15, cue: 'Elbow to instep, rotate to ceiling.' },
      { title: 'Hip Circles', durationSec: 40, restSec: 15, cue: 'Open hips gently, switch directions mid-way.' },
      { title: 'Thoracic Rotations', durationSec: 45, restSec: 15, cue: 'Kneel, hand behind head, rotate up/down.' },
      { title: 'Glute Bridge March', durationSec: 45, restSec: 15, cue: 'Hips tall, alternate knee lifts.' },
      { title: 'Box Breathing', durationSec: 60, restSec: 0, cue: 'Inhale 4, hold 4, exhale 4, hold 4.' },
    ],
  },
  {
    id: 'strength',
    name: 'Bodyweight Strength 12-min',
    description: 'Circuit of strength moves with short rests.',
    steps: [
      { title: 'Push-ups', durationSec: 40, restSec: 20, cue: 'Strong plank, elbows ~45°.' },
      { title: 'Air Squats', durationSec: 45, restSec: 20, cue: 'Tall chest, knees track toes.' },
      { title: 'Reverse Lunges', durationSec: 45, restSec: 20, cue: 'Alternate legs, soft knees.' },
      { title: 'Plank Hold', durationSec: 45, restSec: 20, cue: 'Glutes tight, ribs down.' },
      { title: 'Superman Hold', durationSec: 40, restSec: 20, cue: 'Squeeze upper back and glutes.' },
      { title: 'Mountain Climbers', durationSec: 40, restSec: 0, cue: 'Steady pace, hips level.' },
    ],
  },
  {
    id: 'conditioning',
    name: '8-min Conditioning',
    description: 'Low-impact cardio intervals to raise heart rate.',
    steps: [
      { title: 'High Knees March', durationSec: 40, restSec: 15, cue: 'Drive arms, tall posture.' },
      { title: 'Jumping Jacks / Step Jacks', durationSec: 40, restSec: 15, cue: 'Pick your impact level.' },
      { title: 'Lateral Steps', durationSec: 40, restSec: 15, cue: 'Quick side shuffles, light feet.' },
      { title: 'Butt Kicks', durationSec: 40, restSec: 15, cue: 'Heels to glutes, relaxed shoulders.' },
      { title: 'Fast Feet', durationSec: 30, restSec: 0, cue: 'Short, quick steps in place.' },
    ],
  },
];

const initialState = {
  routines,
  selectedId: routines[0].id,
  progress: {},
};

const guidedSlice = createSlice({
  name: 'guided',
  initialState,
  reducers: {
    selectRoutine: (state, action) => {
      state.selectedId = action.payload || state.selectedId;
    },
    setProgress: (state, action) => {
      const { id, progress } = action.payload || {};
      if (!id) return;
      state.progress[id] = progress;
    },
    resetProgress: (state, action) => {
      const id = action.payload;
      if (id) {
        state.progress[id] = undefined;
      } else {
        state.progress = {};
      }
    },
  },
});

export const { selectRoutine, setProgress, resetProgress } = guidedSlice.actions;
export default guidedSlice.reducer;
