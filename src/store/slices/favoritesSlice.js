// src/store/slices/favoritesSlice.js
// Tracks favourited tips and exercises.
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  favoriteTipIds: [],
  favoriteExerciseIds: [],
  savedTipIds: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavoriteTip: (state, action) => {
      const id = action.payload;
      if (state.favoriteTipIds.includes(id)) {
        state.favoriteTipIds = state.favoriteTipIds.filter((tipId) => tipId !== id);
      } else {
        state.favoriteTipIds.push(id);
      }
    },
    toggleFavoriteExercise: (state, action) => {
      const id = action.payload;
      if (state.favoriteExerciseIds.includes(id)) {
        state.favoriteExerciseIds = state.favoriteExerciseIds.filter((itemId) => itemId !== id);
      } else {
        state.favoriteExerciseIds.push(id);
      }
    },
    toggleSavedTip: (state, action) => {
      const id = action.payload;
      if (state.savedTipIds.includes(id)) {
        state.savedTipIds = state.savedTipIds.filter((tipId) => tipId !== id);
      } else {
        state.savedTipIds.push(id);
      }
    },
    clearFavorites: () => initialState,
  },
});

export const { toggleFavoriteTip, toggleFavoriteExercise, toggleSavedTip, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
