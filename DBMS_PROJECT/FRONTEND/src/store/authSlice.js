import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api, { getApiError } from './api';
import { AUTH_STORAGE_KEYS, clearStoredAuth, getStoredAuth } from '../config/apiConfig';

const { token: storedToken, username: storedUsername, role: storedRole } = getStoredAuth();

const initialState = {
  token: storedToken || null,
  username: storedUsername || null,
  role: storedRole || null,
  isAuthenticated: !!storedToken,
  isLoading: false,
  error: null,
};

export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      return rejectWithValue(getApiError(error, 'Registration failed'));
    }
  }
);

export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/login', credentials);
      const { token, username, role } = response.data;

      // Save to localStorage
      localStorage.setItem(AUTH_STORAGE_KEYS.token, token);
      localStorage.setItem(AUTH_STORAGE_KEYS.username, username);
      localStorage.setItem(AUTH_STORAGE_KEYS.role, role);

      return response.data;
    } catch (error) {
      return rejectWithValue(getApiError(error, 'Login failed'));
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { getState, rejectWithValue }) => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      // Ignore logout API failures and clear state regardless
    } finally {
      clearStoredAuth();
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Login
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        state.username = action.payload.username;
        state.role = action.payload.role;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.token = null;
        state.username = null;
        state.role = null;
        state.error = action.payload;
      })
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.token = null;
        state.username = null;
        state.role = null;
        state.isAuthenticated = false;
      })
      .addCase(logoutUser.rejected, (state) => {
        state.token = null;
        state.username = null;
        state.role = null;
        state.isAuthenticated = false;
      });
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
