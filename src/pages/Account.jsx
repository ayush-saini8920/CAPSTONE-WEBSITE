import React from 'react';
import { User, Settings, CreditCard, Shield, LogOut, Heart, Clock } from 'lucide-react';
import { movies } from '../data/movies.js';
import MovieCard from '../components/MovieCard.jsx';

const Account = () => {
  const user = {
    name: "Alex Johnson",
    email: "alex.j@example.com",
    plan: "Premium Ultra HD",
    joined: "May 2024",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
  };

  const mySelection = movies.slice(0, 4);
  const watchHistory = movies.slice(4, 7);

  return (
    <div className="pt-24 px-6 md:px-12 max-w-7xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row gap-10">
        {/* Sidebar / Profile Summary */}
        <div className="w-full md:w-80 shrink-0">
          <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/5 shadow-xl text-center">
            <div className="w-24 h-24 rounded-full bg-red-600 mx-auto mb-4 overflow-hidden border-4 border-white/10">
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            </div>
            <h1 className="text-2xl font-bold mb-1">{user.name}</h1>
            <p className="text-gray-500 text-sm mb-6">{user.email}</p>
            
            <div className="flex flex-col gap-2">
              <button className="flex items-center gap-3 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm transition-colors text-left">
                <User className="w-4 h-4 text-red-500" />
                Edit Profile
              </button>
              <button className="flex items-center gap-3 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm transition-colors text-left">
                <Settings className="w-4 h-4 text-red-500" />
                Settings
              </button>
              <button className="flex items-center gap-3 px-4 py-2 bg-red-600/10 hover:bg-red-600/20 text-red-500 rounded-lg text-sm font-semibold transition-colors text-left mt-4">
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col gap-10">
          {/* Membership Info */}
          <section className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/5 shadow-xl">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Shield className="w-5 h-5 text-red-600" />
              Membership & Billing
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-4 rounded-xl bg-black/40">
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Current Plan</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold">{user.plan}</span>
                  <button className="text-xs text-red-600 font-bold hover:underline">Change</button>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-black/40">
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Next Payment</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold">June 1, 2026</span>
                  <CreditCard className="w-4 h-4 text-gray-500" />
                </div>
              </div>
            </div>
          </section>

          {/* My List */}
          <section>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-600" />
              My List
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
              {mySelection.map(movie => (
                <div key={movie.id} className="w-48 shrink-0">
                  <MovieCard movie={movie} />
                </div>
              ))}
            </div>
          </section>

          {/* Watch History */}
          <section>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-red-600" />
              Recent Activity
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
              {watchHistory.map(movie => (
                <div key={movie.id} className="w-48 shrink-0">
                  <MovieCard movie={movie} />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Account;
