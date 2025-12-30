'use client';

import { useState } from 'react';
import { Sparkles, Flame, Trophy, Zap, Star, Crown } from 'lucide-react';

const categories = [
  { id: 'popular', name: 'Popular', icon: Flame, count: 156 },
  { id: 'new', name: 'New Games', icon: Sparkles, count: 42 },
  { id: 'slots', name: 'Slots', icon: Zap, count: 289 },
  { id: 'live', name: 'Live Casino', icon: Crown, count: 78 },
  { id: 'jackpot', name: 'Jackpots', icon: Trophy, count: 34 },
  { id: 'favorites', name: 'Favorites', icon: Star, count: 0 },
];

export default function CategoryNav() {
  const [activeCategory, setActiveCategory] = useState('popular');

  return (
    <section className="sticky top-16 z-40 bg-dark-900/95 backdrop-blur-md border-b border-dark-800">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center space-x-2 overflow-x-auto scrollbar-hide">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`
                  flex items-center space-x-2 px-4 py-2.5 rounded-lg font-medium whitespace-nowrap transition-all
                  ${isActive
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30'
                    : 'bg-dark-800 text-gray-300 hover:bg-dark-700'
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                <span>{category.name}</span>
                {category.count > 0 && (
                  <span className={`
                    text-xs px-2 py-0.5 rounded-full
                    ${isActive ? 'bg-white/20' : 'bg-dark-700'}
                  `}>
                    {category.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
