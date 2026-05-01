import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="relative min-w-[200px] aspect-[2/3] rounded-lg overflow-hidden cursor-pointer group bg-[#1a1a1a] shadow-xl"
    >
      <img 
        src={movie.image} 
        alt={movie.title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <h3 className="font-bold text-white text-sm mb-1">{movie.title}</h3>
        <div className="flex items-center justify-between text-[10px] text-gray-300">
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            <span>{movie.rating}</span>
          </div>
          <span>{movie.year}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default MovieCard;
