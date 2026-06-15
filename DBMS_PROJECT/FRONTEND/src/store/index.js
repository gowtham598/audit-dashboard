import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import logReducer from './logSlice';
import analyticsReducer from './analyticsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    logs: logReducer,
    analytics: analyticsReducer,
  },
});

export default store;
