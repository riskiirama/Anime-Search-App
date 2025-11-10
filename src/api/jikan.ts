import type { SearchResponse } from '../types';

const BASE = 'https://api.jikan.moe/v4';

export const searchAnime = async (q: string, page = 1, signal?: AbortSignal): Promise<SearchResponse> => {
  const res = await fetch(`${BASE}/anime?q=${encodeURIComponent(q)}&page=${page}&limit=12`, { signal });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
};

export const getAnimeDetail = async (id: number, signal?: AbortSignal) => {
  const res = await fetch(`${BASE}/anime/${id}`, { signal });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
};
