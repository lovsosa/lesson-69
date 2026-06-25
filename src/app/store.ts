import { configureStore } from '@reduxjs/toolkit';
import searchReducer from '../pages/SearchPage/SearchPageSlicer';

export const store = configureStore({
  reducer: {
    search: searchReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
