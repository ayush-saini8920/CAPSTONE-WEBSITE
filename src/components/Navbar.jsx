import React from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Play } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-10">
        <Link to="/" className="text-red-600 font-black text-2xl tracking-tighter uppercase">
          CINESTREAM
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <Link to="/movies" className="hover:text-white transition-colors">Movies</Link>
          <span className="hover:text-white transition-colors cursor-pointer">TV Shows</span>
          <span className="hover:text-white transition-colors cursor-pointer">My List</span>
        </div>
      </div>
      
      <div className="flex items-center gap-5">
        <Link to="/search">
          <Search className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
        </Link>
        <Link to="/account" className="w-8 h-8 rounded bg-red-600 flex items-center justify-center cursor-pointer overflow-hidden border border-white/20 transition-transform hover:scale-110 active:scale-95">
          <User className="w-5 h-5 text-white" />
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
