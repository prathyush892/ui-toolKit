import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    theme: 'dark',           // 'dark' | 'light'
    activeCategory: 'buttons',
    searchQuery: '',
    searchResults: [],
    sidebarOpen: true,
    toasts: [],              // [{ id, type, message }]
  },
  reducers: {
    setTheme(state, { payload }) {
      state.theme = payload;
    },
    toggleTheme(state) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
    },
    setActiveCategory(state, { payload }) {
      state.activeCategory = payload;
      state.searchQuery = '';
    },
    setSearchQuery(state, { payload }) {
      state.searchQuery = payload;
    },
    setSidebarOpen(state, { payload }) {
      state.sidebarOpen = payload;
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    addToast(state, { payload }) {
      state.toasts.push({ id: Date.now(), ...payload });
    },
    removeToast(state, { payload }) {
      state.toasts = state.toasts.filter(t => t.id !== payload);
    },
  },
});

export const {
  setTheme, toggleTheme,
  setActiveCategory,
  setSearchQuery,
  setSidebarOpen, toggleSidebar,
  addToast, removeToast,
} = uiSlice.actions;

export default uiSlice.reducer;
