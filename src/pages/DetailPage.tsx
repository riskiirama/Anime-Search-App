import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks';
import { fetchAnimeDetail } from '../redux/animeSlice';
import Loader from '../components/Loader';

const DetailPage: React.FC = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { selected, loading } = useAppSelector((s) => s.anime as any);

  useEffect(() => {
    if (!id) return;
    dispatch(fetchAnimeDetail(id));
  }, [id, dispatch]);

  if (loading || !selected) return <Loader />;

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/" className="text-blue-600 underline">← Back</Link>
      <h1 className="text-2xl font-bold mt-4">{selected.title}</h1>
      <img src={selected.images.jpg.image_url} alt={selected.title} className="w-full rounded-md mt-4" />
      <p className="mt-4 text-gray-700">{selected.synopsis}</p>
      <div className="mt-4">
        <p><strong>Episodes:</strong> {selected.episodes ?? 'N/A'}</p>
        <p><strong>Score:</strong> {selected.score ?? 'N/A'}</p>
      </div>
    </div>
  );
};

export default DetailPage;
