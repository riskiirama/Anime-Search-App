import React from 'react';
import { Link } from 'react-router-dom';
import type { Anime } from '../types';

const AnimeCard: React.FC<{ anime: Anime }> = ({ anime }) => {
  return (
    <Link to={`/anime/${anime.mal_id}`} className="block bg-white rounded-lg overflow-hidden shadow hover:scale-[1.02] transition">
      <img src={anime.images.jpg.image_url} alt={anime.title} className="w-full h-48 object-cover" />
      <div className="p-3">
        <h3 className="text-sm font-semibold truncate">{anime.title}</h3>
        <p className="text-xs text-gray-500">Score: {anime.score ?? 'N/A'}</p>
      </div>
    </Link>
  );
};

export default AnimeCard;
