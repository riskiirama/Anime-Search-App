import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { searchAnime } from '../api/jikan';
import type { SearchResponse } from '../types';

interface AnimeState {
  query: string;
  page: number;
  list: SearchResponse | null;
  loading: boolean;
  error: string | null;
  selected: any;
}

const initialState: AnimeState = {
  query: '',
  page: 1,
  list: null,
  loading: false,
  error: null,
  selected: null,
};

export const fetchSearch = createAsyncThunk(
  'anime/fetchSearch',
  async ({ q, page }: { q: string; page: number }, { signal }) => {
    const res = await searchAnime(q, page, signal);
    return res as SearchResponse;
  }
);

export const fetchAnimeDetail = createAsyncThunk('anime/fetchDetail', async (id: string, { signal }) => {
  const res = await fetch(`https://api.jikan.moe/v4/anime/${id}`, { signal });
  if (!res.ok) throw new Error('Failed to fetch detail');
  const data = await res.json();
  return data.data;
});

const slice = createSlice({
  name: 'anime',
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
      state.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    clear(state) {
      state.query = '';
      state.list = null;
      state.page = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSearch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSearch.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchSearch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Error';
      })
      .addCase(fetchAnimeDetail.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAnimeDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload;
      })
      .addCase(fetchAnimeDetail.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { setQuery, setPage, clear } = slice.actions;
export default slice.reducer;
