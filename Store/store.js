import { configureStore } from '@reduxjs/toolkit';
import savedTextReducer from './savedTextSlice';

export const store = configureStore({
  reducer: {
    savedText: savedTextReducer,
  },
});