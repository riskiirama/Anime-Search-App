export interface Anime {
  mal_id: number;
  url: string;
  images: { jpg: { image_url: string } };
  title: string;
  synopsis?: string;
  episodes?: number;
  score?: number;
  genres?: { name: string }[];
}

export interface SearchResponse {
  data: Anime[];
  pagination: {
    current_page: number;
    last_visible_page: number;
    has_next_page: boolean;
  };
}
