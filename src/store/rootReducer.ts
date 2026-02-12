// @/store/rootReducer.ts
// Root reducer: combines all feature slice reducers into a single reducer used by the store.
// Strong TypeScript inference for RootState is preserved.

import { combineReducers } from '@reduxjs/toolkit';
import { jsonPlaceholderApi } from '@/services/jsonPlaceholderApi';

// Import your individual slice reducers here
import themeReducer from './slices/themeSlice';
import userReducer from './slices/userSlice';
// Add more as needed

// Combine reducers
// Keys here become top-level state keys: state.theme, state.user, state.api
const rootReducer = combineReducers({
  [jsonPlaceholderApi.reducerPath]: jsonPlaceholderApi.reducer,
  theme: themeReducer, // Theme state (will be persisted)
  user: userReducer, // User UI state (not persisted)
  // Add more slices here as needed
});

export default rootReducer;
