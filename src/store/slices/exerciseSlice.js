// src/store/slices/exerciseSlice.js
// Stores predefined workouts and completion tracking.
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getTodayKey } from '../../utils/dateUtils';
import { fetchExercises as fetchExercisesApi } from '../../services/exerciseApi';

const today = getTodayKey();

const defaultWorkouts = [
  { id: '1', name: 'Morning Yoga', category: 'Flexibility', target: '15 mins' },
  { id: '2', name: 'Evening Walk', category: 'Cardio', target: '20 mins' },
  { id: '3', name: 'Push-ups', category: 'Strength', target: '3 x 12 reps' },
  { id: '4', name: 'Stretch Break', category: 'Mobility', target: '10 mins' },
];

const initialState = {
  workouts: defaultWorkouts,
  completedToday: {},
  history: {},
  lastUpdatedDate: today,
  status: 'idle',
  error: null,
};

const ensureToday = (state) => {
  const current = getTodayKey();
  if (state.lastUpdatedDate !== current) {
    state.lastUpdatedDate = current;
    state.completedToday = {};
  }
};

export const fetchExercises = createAsyncThunk('exercise/fetchExercises', async (_, { rejectWithValue }) => {
  try {
    const list = await fetchExercisesApi();
    if (!list || !list.length) return defaultWorkouts;
    return list.map((item, idx) => ({
      id: item.id?.toString() || `api-${idx}`,
      name: item.name || 'Workout',
      category: item.type || item.muscle || 'General',
      target: item.difficulty ? `${item.difficulty} • ${item.equipment || 'No equipment'}` : item.target || '10 mins',
    }));
  } catch (_err) {
    return rejectWithValue('Unable to fetch exercises');
  }
});

const exerciseSlice = createSlice({
  name: 'exercise',
  initialState,
  reducers: {
    toggleExerciseCompleted: (state, action) => {
      ensureToday(state);
      const id = action.payload;
      const current = !!state.completedToday[id];
      state.completedToday[id] = !current;
      const completedCount = Object.values(state.completedToday).filter(Boolean).length;
      state.history[state.lastUpdatedDate] = completedCount;
    },
    logWorkout: (state, action) => {
      ensureToday(state);
      const { id } = action.payload || {};
      state.completedToday[id] = true;
      const completedCount = Object.values(state.completedToday).filter(Boolean).length;
      state.history[state.lastUpdatedDate] = completedCount;
    },
    resetExercises: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchExercises.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchExercises.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.workouts = action.payload?.length ? action.payload : defaultWorkouts;
      })
      .addCase(fetchExercises.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
        state.workouts = defaultWorkouts;
      });
  },
});

export const { toggleExerciseCompleted, logWorkout, resetExercises } = exerciseSlice.actions;
export default exerciseSlice.reducer;
