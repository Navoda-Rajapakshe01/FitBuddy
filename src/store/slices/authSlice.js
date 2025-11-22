// src/store/slices/authSlice.js
// Handles authentication state, async login/register, and logout.
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as authApi from '../../services/authApi';

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  status: 'idle',
  error: null,
};

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const data = await authApi.login({ username, password });
      return data;
    } catch (error) {
      const message = error?.response?.data?.message || 'Invalid credentials';
      return rejectWithValue(message);
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async ({ fullName, email, username, password }, { rejectWithValue }) => {
    try {
      const data = await authApi.register({ fullName, email, username, password });
      return data;
    } catch (error) {
      const message = error?.response?.data?.message || 'Registration failed';
      return rejectWithValue(message);
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: () => initialState,
    clearAuthError: (state) => {
      state.error = null;
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = {
          firstName: action.payload?.firstName || action.payload?.username,
          email: action.payload?.email,
          username: action.payload?.username,
        };
        state.token = action.payload?.token || action.payload?.accessToken || 'dummy-token';
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Login failed';
      })
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = {
          firstName: action.payload?.firstName || action.payload?.username,
          lastName: action.payload?.lastName,
          email: action.payload?.email,
          username: action.payload?.username,
        };
        state.token = action.payload?.id?.toString() || 'dummy-token';
        state.isAuthenticated = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Registration failed';
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
