import './MovieList.css';
import React from 'react';
import { Link } from 'react-router-dom';
import { movies } from '../data/movies';

const MovieList = () => {
  return (
    <div>
      <h1>Список фильмов</h1>
      <ul>
        {movies.map(movie => (
          <li key={movie.id}>
            <Link to={`/movie/${movie.id}`}>
              {movie.title} ({movie.year}) - {movie.genre}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MovieList;
