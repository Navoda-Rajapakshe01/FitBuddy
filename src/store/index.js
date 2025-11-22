// src/store/index.js
// Configures Redux store with redux-persist and all feature slices.
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

import authReducer from './slices/authSlice';
import tipsReducer from './slices/tipsSlice';
import favoritesReducer from './slices/favoritesSlice';
import waterReducer from './slices/waterSlice';
import exerciseReducer from './slices/exerciseSlice';
import themeReducer from './slices/themeSlice';
import guidedReducer from './slices/guidedSlice';
import planReducer from './slices/planSlice';
import socialReducer from './slices/socialSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  tips: tipsReducer,
  favorites: favoritesReducer,
  water: waterReducer,
  exercise: exerciseReducer,
  theme: themeReducer,
  guided: guidedReducer,
  plan: planReducer,
  social: socialReducer,
});

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['auth', 'favorites', 'water', 'exercise', 'theme', 'guided', 'plan', 'social'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
export default store;
