// src/store/slices/tipsSlice.js
// Fetches wellness tips (quotes) and stores them with loading/error states.
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchTips as fetchTipsApi } from '../../services/tipsApi';

const hashtags = ['Hydration', 'Recovery', 'Mindfulness', 'Movement', 'Sleep', 'Nutrition'];

export const fetchTips = createAsyncThunk('tips/fetchTips', async (_, { rejectWithValue }) => {
  try {
    const quotes = await fetchTipsApi();
    return quotes.map((quote, index) => {
      const id = quote.id || index + 1;
      const author = quote.author || 'Health Expert';
      const text = quote.quote || quote.content || '';
      const tag = hashtags[index % hashtags.length];
      return {
        id,
        title: `${tag} Tip`,
        description: text,
        author,
        status: tag,
      };
    });
  } catch (_error) {
    return rejectWithValue('Unable to load tips. Please try again.');
  }
});

const tipsSlice = createSlice({
  name: 'tips',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    clearTips: (state) => {
      state.items = [];
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTips.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchTips.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchTips.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { clearTips } = tipsSlice.actions;
export default tipsSlice.reducer;
