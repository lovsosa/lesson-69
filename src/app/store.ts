import { configureStore } from '@reduxjs/toolkit';
import searchReducer from '../pages/SearchPage/SearchPageSlicer';
import showReducer from '../components/Show/ShowSlicer';

export const store = configureStore({
  reducer: {
    search: searchReducer,
    show: showReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
