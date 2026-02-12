// @/store/store.ts

'use client';

import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { jsonPlaceholderApi } from '@/services/jsonPlaceholderApi';
import rootReducer from './rootReducer';

// SSR-safe storage
const isBrowser = typeof window !== 'undefined';
const safeStorage = isBrowser ? storage : createNoopStorage();

// Create noop storage for the server-side
function createNoopStorage() {
  return {
    getItem(_key: string) {
      return Promise.resolve(null);
    },
    setItem(_key: string, value: string) {
      return Promise.resolve(value);
    },
    removeItem(_key: string) {
      return Promise.resolve();
    },
  };
}

// Persist configuration - only persist theme
const persistConfig = {
  key: 'root',
  storage: safeStorage,
  whitelist: ['theme'], // Only persist theme slice
  blacklist: ['user'], // Don't persist user UI state
};

// Wrap rootReducer with persistReducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(jsonPlaceholderApi.middleware),
  devTools: process.env.NODE_ENV !== 'production',
});

setupListeners(store.dispatch);

// Persistor for Redux Persist
export const persistor = persistStore(store);
