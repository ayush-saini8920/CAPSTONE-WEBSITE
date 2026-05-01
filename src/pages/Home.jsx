import React from 'react';
import { movies } from '../data/movies.js';
import HeroBanner from '../components/HeroBanner.jsx';
import MovieCard from '../components/MovieCard.jsx';
import { motion } from 'motion/react';

const MovieRow = ({ title, movies }) => (
  <div className="px-6 md:px-12 mb-12">
    <h2 className="text-2xl font-bold mb-6 text-white">{title}</h2>
    <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar snap-x">
      {movies.map((movie) => (
        <div key={movie.id} className="snap-start">
          <MovieCard movie={movie} />
        </div>
      ))}
    </div>
  </div>
);

const Home = () => {
  const featuredMovie = movies[0];
  const trendingMovies = movies.slice(0, 6);
  const popularMovies = movies.slice(6, 12);
  const topRatedMovies = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 6);

  return (
    <div className="animate-in fade-in duration-700">
      <HeroBanner movie={featuredMovie} />
      
      <MovieRow title="Trending Now" movies={trendingMovies} />
      <MovieRow title="Popular on CineStream" movies={popularMovies} />
      <MovieRow title="Top Rated Classics" movies={topRatedMovies} />
    </div>
  );
};

export default Home;
