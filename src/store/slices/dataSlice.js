import { createSlice } from '@reduxjs/toolkit';

// Sample dataset
const generateUsers = () =>
  Array.from({ length: 40 }, (_, i) => ({
    id: i + 1,
    name: ['Alice Chen', 'Bob Martinez', 'Carol White', 'David Kim', 'Emma Davis',
           'Frank Lee', 'Grace Patel', 'Henry Wu', 'Isla Johnson', 'Jack Brown',
           'Karen Taylor', 'Liam Scott', 'Mia Wilson', 'Noah Clark', 'Olivia Moore'][i % 15] + ` ${Math.floor(i / 15) > 0 ? 'II' : ''}`,
    email: `user${i + 1}@company.io`,
    role: ['Admin', 'Developer', 'Designer', 'Manager', 'Analyst'][i % 5],
    status: ['Active', 'Active', 'Active', 'Inactive', 'Pending'][i % 5],
    joined: `2${['022', '023', '023', '024', '024'][i % 5]}-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
    score: Math.floor(Math.random() * 40) + 60,
  }));

const dataSlice = createSlice({
  name: 'data',
  initialState: {
    users: generateUsers(),
    currentPage: 1,
    rowsPerPage: 8,
    sortField: 'id',
    sortDir: 'asc',
    filterStatus: 'all',
    filterRole: 'all',
    selectedRows: [],
  },
  reducers: {
    setPage(state, { payload }) {
      state.currentPage = payload;
    },
    setRowsPerPage(state, { payload }) {
      state.rowsPerPage = payload;
      state.currentPage = 1;
    },
    setSort(state, { payload }) {
      if (state.sortField === payload) {
        state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortField = payload;
        state.sortDir = 'asc';
      }
      state.currentPage = 1;
    },
    setFilterStatus(state, { payload }) {
      state.filterStatus = payload;
      state.currentPage = 1;
      state.selectedRows = [];
    },
    setFilterRole(state, { payload }) {
      state.filterRole = payload;
      state.currentPage = 1;
      state.selectedRows = [];
    },
    toggleRowSelect(state, { payload }) {
      if (state.selectedRows.includes(payload)) {
        state.selectedRows = state.selectedRows.filter(id => id !== payload);
      } else {
        state.selectedRows.push(payload);
      }
    },
    toggleSelectAll(state, { payload }) {
      if (state.selectedRows.length === payload.length) {
        state.selectedRows = [];
      } else {
        state.selectedRows = payload.map(u => u.id);
      }
    },
    clearSelection(state) {
      state.selectedRows = [];
    },
  },
});

export const {
  setPage, setRowsPerPage, setSort,
  setFilterStatus, setFilterRole,
  toggleRowSelect, toggleSelectAll, clearSelection,
} = dataSlice.actions;

export default dataSlice.reducer;
