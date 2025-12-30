'use client';

import { Play, Heart, Info } from 'lucide-react';
import { useState } from 'react';

const games = [
  { id: 1, name: 'Starburst', provider: 'NetEnt', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop', jackpot: null, hot: true },
  { id: 2, name: 'Book of Dead', provider: 'Play\'n GO', image: 'https://images.unsplash.com/photo-1518614485-13d2e1e2c74e?w=400&h=300&fit=crop', jackpot: null, hot: false },
  { id: 3, name: 'Mega Moolah', provider: 'Microgaming', image: 'https://images.unsplash.com/photo-1570303363992-5bced5c0ed62?w=400&h=300&fit=crop', jackpot: '$12.5M', hot: true },
  { id: 4, name: 'Gonzo\'s Quest', provider: 'NetEnt', image: 'https://images.unsplash.com/photo-1606922183889-e8c3c6f8e6e7?w=400&h=300&fit=crop', jackpot: null, hot: false },
  { id: 5, name: 'Wolf Gold', provider: 'Pragmatic Play', image: 'https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=400&h=300&fit=crop', jackpot: '$850K', hot: true },
  { id: 6, name: 'Sweet Bonanza', provider: 'Pragmatic Play', image: 'https://images.unsplash.com/photo-1481443511449-5f9f2ff1e3e7?w=400&h=300&fit=crop', jackpot: null, hot: false },
  { id: 7, name: 'Blackjack Live', provider: 'Evolution', image: 'https://images.unsplash.com/photo-1553481187-be93c21490a9?w=400&h=300&fit=crop', jackpot: null, hot: false },
  { id: 8, name: 'Roulette Live', provider: 'Evolution', image: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&h=300&fit=crop', jackpot: null, hot: true },
];

export default function GameGrid() {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (gameId: number) => {
    setFavorites(prev =>
      prev.includes(gameId)
        ? prev.filter(id => id !== gameId)
        : [...prev, gameId]
    );
  };

  return (
    <section className="py-8 bg-dark-950">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Popular Games</h2>
            <p className="text-gray-400">Top picks from our players</p>
          </div>
          <button className="px-4 py-2 text-sm text-primary-400 hover:text-primary-300 font-medium">
            View All →
          </button>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {games.map((game) => (
            <article key={game.id} className="group relative">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-dark-800">
                {/* Game Image */}
                <img
                  src={game.image}
                  alt={game.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />

                {/* Badges */}
                <div className="absolute top-2 left-2 flex gap-2">
                  {game.hot && (
                    <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-md">
                      HOT
                    </span>
                  )}
                  {game.jackpot && (
                    <span className="px-2 py-1 bg-primary-500 text-white text-xs font-bold rounded-md">
                      {game.jackpot}
                    </span>
                  )}
                </div>

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(game.id)}
                  className="absolute top-2 right-2 p-2 bg-dark-900/80 backdrop-blur-sm rounded-lg hover:bg-dark-900 transition-colors"
                  aria-label="Add to favorites"
                >
                  <Heart
                    className={`w-4 h-4 ${favorites.includes(game.id) ? 'fill-red-500 text-red-500' : 'text-white'}`}
                  />
                </button>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex gap-3">
                    <button className="p-3 bg-primary-500 hover:bg-primary-600 rounded-full transition-colors">
                      <Play className="w-5 h-5 text-white fill-white" />
                    </button>
                    <button className="p-3 bg-dark-800 hover:bg-dark-700 rounded-full transition-colors">
                      <Info className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Game Info */}
              <div className="mt-3">
                <h3 className="font-semibold text-white truncate">{game.name}</h3>
                <p className="text-sm text-gray-400">{game.provider}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-8 text-center">
          <button className="px-8 py-3 bg-dark-800 hover:bg-dark-700 border border-dark-700 rounded-lg font-semibold transition-colors">
            Load More Games
          </button>
        </div>
      </div>
    </section>
  );
}
