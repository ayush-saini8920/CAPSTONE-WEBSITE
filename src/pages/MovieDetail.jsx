import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { movies } from '../data/movies.js';
import { Star, Play, Plus, ThumbsUp, ChevronLeft } from 'lucide-react';
import MovieCard from '../components/MovieCard.jsx';

const MovieDetail = () => {
  const { id } = useParams();
  const movie = movies.find(m => m.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!movie) {
    return (
      <div className="pt-32 flex flex-col items-center justify-center h-[60vh]">
        <h1 className="text-4xl font-bold mb-4">Movie not found</h1>
        <Link to="/" className="text-red-600 hover:underline">Return Home</Link>
      </div>
    );
  }

  const similarMovies = movies
    .filter(m => m.genre === movie.genre && m.id !== movie.id)
    .slice(0, 6);

  return (
    <div className="animate-in fade-in duration-500 pb-20">
      {/* Background/Hero Section */}
      <div className="relative h-[60vh] md:h-[75vh] w-full">
        <div className="absolute inset-0">
          <img 
            src={movie.image} 
            alt={movie.title} 
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/60 to-transparent"></div>
        </div>
        
        <Link to="/movies" className="absolute top-24 left-6 md:left-12 flex items-center gap-2 text-white hover:text-red-500 transition-colors z-10 font-bold drop-shadow-md">
          <ChevronLeft className="w-6 h-6" />
          Back to Movies
        </Link>
      </div>

      {/* Movie Info Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 -mt-40 relative z-10 flex flex-col md:flex-row gap-12">
        {/* Left: Poster */}
        <div className="hidden md:block w-72 shrink-0 rounded-xl overflow-hidden shadow-2xl border border-white/10 aspect-[2/3]">
          <img src={movie.image} alt={movie.title} className="w-full h-full object-cover" />
        </div>

        {/* Right: Details */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter uppercase">{movie.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300 mb-6">
            <span className="flex items-center gap-1 text-yellow-500 font-bold">
              <Star className="w-4 h-4 fill-yellow-500" />
              {movie.rating}
            </span>
            <span className="bg-gray-800 px-2 py-0.5 rounded text-xs">HD</span>
            <span className="bg-gray-800 px-2 py-0.5 rounded text-xs">{movie.year}</span>
            <span>{movie.duration}</span>
            <span className="text-gray-500">|</span>
            <span className="text-red-500 font-semibold">{movie.genre}</span>
          </div>

          <div className="flex flex-wrap gap-4 mb-8">
            <button className="bg-white text-black px-8 py-3 rounded-md font-bold flex items-center gap-2 hover:bg-white/80 transition-transform active:scale-95">
              <Play className="fill-black w-5 h-5" />
              Watch Now
            </button>
            <button className="bg-gray-500/20 text-white p-3 rounded-md font-bold hover:bg-gray-500/40 transition-colors border border-white/10">
              <Plus className="w-6 h-6" />
            </button>
            <button className="bg-gray-500/20 text-white p-3 rounded-md font-bold hover:bg-gray-500/40 transition-colors border border-white/10">
              <ThumbsUp className="w-6 h-6" />
            </button>
          </div>

          <div className="mb-10 max-w-3xl">
            <h2 className="text-xl font-bold mb-3">Synopsis</h2>
            <p className="text-gray-400 text-lg leading-relaxed italic">"{movie.description}"</p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-4">Top Cast</h2>
            <div className="flex flex-wrap gap-6">
              {movie.cast.map((actor, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center overflow-hidden border border-white/10">
                    <img 
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${actor}`} 
                      alt={actor}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-xs text-gray-400 text-center w-24 font-medium">{actor}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Similar Movies */}
      <div className="mt-24 px-6 md:px-12 bg-gradient-to-t from-[#0a0a0a] to-transparent pt-12">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
          <div className="w-1 h-8 bg-red-600 rounded"></div>
          More Like This
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar">
          {similarMovies.length > 0 ? (
            similarMovies.map(m => (
              <MovieCard key={m.id} movie={m} />
            ))
          ) : (
            <p className="text-gray-500 italic">No similar movies found</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
