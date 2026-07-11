import { configureStore } from '@reduxjs/toolkit';
import taskFiltersReducer from './taskFiltersSlice';
import themeReducer from './themeSlice';

export const store = configureStore({
  reducer: {
    taskFilters: taskFiltersReducer,
    theme: themeReducer,
  },
});
