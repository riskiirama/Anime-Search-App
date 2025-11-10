import React, { useCallback, useEffect, useRef, useState } from 'react';
import SearchInput from '../components/SearchInput';
import AnimeCard from '../components/AnimeCard';
import Loader from '../components/Loader';
import { useAppDispatch, useAppSelector } from '../hooks';
import { setQuery, setPage, fetchSearch } from '../redux/animeSlice';
import { searchAnime } from '../api/jikan';
import type { SearchResponse } from '../types';

const SearchPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { query, page, list, loading } = useAppSelector((s) => s.anime);
  const [localData, setLocalData] = useState<SearchResponse | null>(null);
  const fetchController = useRef<AbortController | null>(null);

  const handleSearchWithSignal = useCallback(async (q: string, signal: AbortSignal) => {
    if (!q.trim()) {
      setLocalData(null);
      return;
    }

    try {
      const res = await searchAnime(q, 1, signal);
      setLocalData(res);
      dispatch(setQuery(q));
      dispatch(setPage(1));
    } catch (err) {
      if ((err as any).name === 'AbortError') return;
      console.error(err);
    }
  }, [dispatch]);

  useEffect(() => {
    let ac: AbortController | null = new AbortController();
    if (!query.trim()) return;

    const run = async () => {
      try {
        const res = await searchAnime(query, page, ac!.signal);
        setLocalData(res);
        dispatch(fetchSearch({ q: query, page }));
      } catch (err) {
        if ((err as any).name === 'AbortError') return;
      }
    };

    run();

    return () => { ac?.abort(); ac = null; };
  }, [page]); // eslint-disable-line

  const lastPage = localData?.pagination.last_visible_page ?? 1;
  const items = localData?.data ?? [];

  return (
    <div>
      <div className="mt-6">
        <SearchInput value={query} onChange={(q) => dispatch(setQuery(q))} onSearchWithSignal={handleSearchWithSignal} />
      </div>

      <div className="mt-6">
        {loading && <Loader />}
        {!loading && items.length === 0 && query.trim() !== '' && <div className="text-center text-gray-500 py-6">No results</div>}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {items.map((a) => <AnimeCard key={a.mal_id} anime={a} />)}
        </div>

        <div className="flex justify-center items-center gap-4 mt-6">
          <button onClick={() => dispatch(setPage(Math.max(1, page - 1)))} disabled={page <= 1} className="px-4 py-2 bg-white border rounded disabled:opacity-50">Prev</button>
          <span>Page {page} / {lastPage}</span>
          <button onClick={() => dispatch(setPage(Math.min(lastPage, page + 1)))} disabled={page >= lastPage} className="px-4 py-2 bg-white border rounded disabled:opacity-50">Next</button>
        </div>

      </div>
    </div>
  );
};

export default SearchPage;
