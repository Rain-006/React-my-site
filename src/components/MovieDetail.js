import './MovieDetail.css';
import React from 'react';
import { useParams } from 'react-router-dom';
import { movies } from '../data/movies';

const MovieDetail = () => {
  const { id } = useParams();
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) {
    return <h2>Фильм не найден</h2>;
  }

  return (
    <div>
      <h1>{movie.title} ({movie.year})</h1>
      <p><strong>Жанр:</strong> {movie.genre}</p>
      <p><strong>Описание:</strong> {movie.description}</p>
      <p><strong>Рейтинг:</strong> {movie.rating}</p>
    </div>
  );
};

export default MovieDetail;