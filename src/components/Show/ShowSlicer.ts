import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { BASE_URL, SHOW_URL } from '../../consts';

export interface ShowDetails {
  id: number;
  name: string;
  type: string;
  language: string | null;
  genres: string[];
  status: string;
  runtime: number | null;
  averageRuntime: number | null;
  premiered: string | null;
  ended: string | null;
  officialSite: string | null;
  rating: { average: number | null };
  network: { name: string; country: { name: string } | null } | null;
  image: { medium: string; original: string } | null;
  summary: string | null;
}

interface ShowState {
  show: ShowDetails | null;
  loading: boolean;
  error: string | null;
}

const initialState: ShowState = {
  show: null,
  loading: false,
  error: null,
};

export const fetchShowById = createAsyncThunk(
  'show/fetchShowById',
  async (id: string) => {
    const response = await fetch(`${BASE_URL}${SHOW_URL}${id}`);

    if (!response.ok) {
      throw new Error('Request failed');
    }

    const data: ShowDetails = await response.json();
    return data;
  },
);

const showSlice = createSlice({
  name: 'show',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchShowById.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.show = null;
      })
      .addCase(fetchShowById.fulfilled, (state, action) => {
        state.loading = false;
        state.show = action.payload;
      })
      .addCase(fetchShowById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Something went wrong';
      });
  },
});

export default showSlice.reducer;
