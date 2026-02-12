// @/store/slices/userSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// ----------------------
// UI State Types
// ----------------------

interface UserFilters {
  search: string;
  role: string;
}

type ViewMode = 'grid' | 'list';

interface UserUIState {
  selectedUserId: number | null;
  filters: UserFilters;
  viewMode: ViewMode;
}

// ----------------------
// Initial State
// ----------------------

const initialState: UserUIState = {
  selectedUserId: null,
  filters: {
    search: '',
    role: '',
  },
  viewMode: 'grid',
};

// ----------------------
// Slice
// ----------------------

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setSelectedUserId: (state, action: PayloadAction<number | null>) => {
      state.selectedUserId = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<UserFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setViewMode: (state, action: PayloadAction<ViewMode>) => {
      state.viewMode = action.payload;
    },
    clearSelectedUser: (state) => {
      state.selectedUserId = null;
    },
    clearFilters: (state) => {
      state.filters = { search: '', role: '' };
    },
  },
});

// Export actions for UI
export const {
  setSelectedUserId,
  setFilters,
  setViewMode,
  clearSelectedUser,
  clearFilters,
} = userSlice.actions;

// Export reducer for store
export default userSlice.reducer;
