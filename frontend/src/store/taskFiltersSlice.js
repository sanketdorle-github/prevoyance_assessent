import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  search: '',
  status: '',   // '' means "all statuses"
  priority: '', // '' means "all priorities"
  page: 1,
  limit: 10,
};

const taskFiltersSlice = createSlice({
  name: 'taskFilters',
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
      state.page = 1;
    },
    setStatus(state, action) {
      state.status = action.payload;
      state.page = 1;
    },
    setPriority(state, action) {
      state.priority = action.payload;
      state.page = 1;
    },
    setPage(state, action) {
      state.page = action.payload;
    },
    resetFilters(state) {
      return initialState;
    },
  },
});

export const { setSearch, setStatus, setPriority, setPage, resetFilters } = taskFiltersSlice.actions;
export default taskFiltersSlice.reducer;
