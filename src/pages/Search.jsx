import React, { useState, useMemo } from 'react';
import { movies } from '../data/movies.js';
import MovieCard from '../components/MovieCard.jsx';
import { Search as SearchIcon, X } from 'lucide-react';

const Search = () => {
  const [query, setQuery] = useState('');

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    return movies.filter(movie => 
      movie.title.toLowerCase().includes(query.toLowerCase()) ||
      movie.genre.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <div className="pt-24 px-6 md:px-12 min-h-screen">
      <div className="max-w-4xl mx-auto mb-12">
        <h1 className="text-3xl font-bold mb-8 text-center">Search Movies</h1>
        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
          <input 
            type="text" 
            autoFocus
            placeholder="Search by title, genre or actors..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-[#1a1a1a] border-2 border-white/5 rounded-2xl py-4 pl-14 pr-12 text-lg focus:outline-none focus:border-red-600 transition-all shadow-2xl"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          )}
        </div>
      </div>

      {query ? (
        <div>
          <h2 className="text-xl font-medium text-gray-400 mb-6">
            {searchResults.length} results found for "{query}"
          </h2>
          {searchResults.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {searchResults.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-[#1a1a1a]/30 rounded-3xl border border-dashed border-white/5">
              <p className="text-gray-500 text-lg">No movies found. Try searching for something else like "Inception" or "Action".</p>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-500 italic">Type something above to explore our library...</p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {['Action', 'Sci-Fi', 'Christopher Nolan', 'Leonardo DiCaprio', 'Horror'].map(tag => (
              <button 
                key={tag}
                onClick={() => setQuery(tag)}
                className="px-4 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs text-gray-400"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Search;
