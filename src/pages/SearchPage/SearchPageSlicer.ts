import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { BASE_URL, SEARCH_URL } from '../../consts';

export interface Show {
  id: number;
  name: string;
  genres: string[];
  premiered: string | null;
  rating: { average: number | null };
  image: { medium: string; original: string } | null;
  summary: string | null;
}

interface SearchResult {
  show: Show;
}

interface SearchState {
  shows: Show[];
  loading: boolean;
  error: string | null;
}

const initialState: SearchState = {
  shows: [],
  loading: false,
  error: null,
};

export const searchShows = createAsyncThunk(
  'search/searchShows',
  async (query: string) => {
    const response = await fetch(
      `${BASE_URL}${SEARCH_URL}${encodeURIComponent(query)}`,
    );

    if (!response.ok) {
      throw new Error('error');
    }

    const data: SearchResult[] = await response.json();
    console.log(data);
    
    return data.map((item) => item.show);
  },
);

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(searchShows.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchShows.fulfilled, (state, action) => {
        state.loading = false;
        state.shows = action.payload;
      })
      .addCase(searchShows.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Something went wrong';
      });
  },
});

export default searchSlice.reducer;
