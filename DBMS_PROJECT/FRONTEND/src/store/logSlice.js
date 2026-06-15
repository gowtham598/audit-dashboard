import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api, { getApiError } from './api';

export const fetchLogs = createAsyncThunk(
  'logs/fetchLogs',
  async ({ page = 0, size = 10, filters = {} }, { rejectWithValue }) => {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        size: size.toString(),
        ...Object.fromEntries(
          Object.entries(filters).filter(([_, v]) => v != null && v !== '')
        )
      });
      
      const response = await api.get(`/logs?${params.toString()}`);
      return response.data; // Page object: { content: [...], totalPages: N, totalElements: X, number: page }
    } catch (error) {
      return rejectWithValue(getApiError(error, 'Failed to fetch logs'));
    }
  }
);

export const searchLogs = createAsyncThunk(
  'logs/searchLogs',
  async ({ keyword, page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const response = await api.get(`/logs/search?keyword=${encodeURIComponent(keyword)}&page=${page}&size=${size}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(getApiError(error, 'Search failed'));
    }
  }
);

export const deleteLog = createAsyncThunk(
  'logs/deleteLog',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/logs/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(getApiError(error, 'Failed to delete log'));
    }
  }
);

const initialState = {
  logs: [],
  currentPage: 0,
  totalPages: 0,
  totalElements: 0,
  isLoading: false,
  isDeleting: false,
  error: null,
  filters: {
    username: '',
    action: '',
    severity: '',
    startDate: '',
    endDate: '',
  },
  searchKeyword: '',
  isSearchActive: false,
};

const logSlice = createSlice({
  name: 'logs',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.isSearchActive = false;
      state.searchKeyword = '';
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
      state.isSearchActive = false;
      state.searchKeyword = '';
    },
    setSearchKeyword: (state, action) => {
      state.searchKeyword = action.payload;
      state.isSearchActive = action.payload !== '';
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Logs
      .addCase(fetchLogs.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchLogs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.logs = action.payload.content || [];
        state.currentPage = action.payload.number || 0;
        state.totalPages = action.payload.totalPages || 0;
        state.totalElements = action.payload.totalElements || 0;
      })
      .addCase(fetchLogs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Search Logs
      .addCase(searchLogs.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchLogs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.logs = action.payload.content || [];
        state.currentPage = action.payload.number || 0;
        state.totalPages = action.payload.totalPages || 0;
        state.totalElements = action.payload.totalElements || 0;
      })
      .addCase(searchLogs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Delete Log
      .addCase(deleteLog.pending, (state) => {
        state.isDeleting = true;
        state.error = null;
      })
      .addCase(deleteLog.fulfilled, (state, action) => {
        state.isDeleting = false;
        state.logs = state.logs.filter((log) => log.id !== action.payload);
        state.totalElements = Math.max(0, state.totalElements - 1);
      })
      .addCase(deleteLog.rejected, (state, action) => {
        state.isDeleting = false;
        state.error = action.payload;
      });
  },
});

export const { setFilters, resetFilters, setSearchKeyword } = logSlice.actions;
export default logSlice.reducer;
