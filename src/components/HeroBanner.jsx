import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Info } from 'lucide-react';

const HeroBanner = ({ movie }) => {
  if (!movie) return null;

  return (
    <div className="relative h-[85vh] w-full mb-12">
      <div className="absolute inset-0">
        <img 
          src={movie.image} 
          alt={movie.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f0f] via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent"></div>
      </div>

      <div className="relative h-full flex flex-col justify-center px-6 md:px-12 max-w-2xl">
        <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter uppercase">{movie.title}</h1>
        <p className="text-gray-300 text-lg mb-8 line-clamp-3 leading-relaxed drop-shadow-md">
          {movie.description}
        </p>
        
        <div className="flex items-center gap-4">
          <button className="bg-white text-black px-8 py-3 rounded-md font-bold flex items-center gap-2 hover:bg-white/80 transition-colors">
            <Play className="fill-black w-5 h-5" />
            Play
          </button>
          <Link 
            to={`/movie/${movie.id}`}
            className="bg-gray-500/50 text-white px-8 py-3 rounded-md font-bold flex items-center gap-2 backdrop-blur-sm hover:bg-gray-500/70 transition-colors"
          >
            <Info className="w-5 h-5" />
            More Info
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
