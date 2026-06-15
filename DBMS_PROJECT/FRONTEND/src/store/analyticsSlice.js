import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api, { getApiError } from './api';

export const fetchAnalyticsSummary = createAsyncThunk(
  'analytics/fetchSummary',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/analytics/summary');
      return response.data;
    } catch (error) {
      return rejectWithValue(getApiError(error, 'Failed to fetch analytics'));
    }
  }
);

const initialState = {
  summary: {
    totalLogs: 0,
    failedLogins: 0,
    activeUsers: 0,
    errorCount: 0,
    severityCounts: { LOW: 0, MEDIUM: 0, HIGH: 0 },
    statusCounts: { SUCCESS: 0, FAILED: 0 },
  },
  isLoading: false,
  error: null,
};

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalyticsSummary.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAnalyticsSummary.fulfilled, (state, action) => {
        state.isLoading = false;
        state.summary = action.payload;
      })
      .addCase(fetchAnalyticsSummary.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default analyticsSlice.reducer;
