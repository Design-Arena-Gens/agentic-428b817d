'use client';

import { useState } from 'react';
import { Search, Menu, X, User, Bell, Wallet } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-dark-900/95 backdrop-blur-md border-b border-dark-800">
      <nav className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-8">
            <a href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center font-bold text-xl">
                G
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                Gamting
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              <a href="#casino" className="px-4 py-2 rounded-lg hover:bg-dark-800 transition-colors text-sm font-medium">
                Casino
              </a>
              <a href="#live-casino" className="px-4 py-2 rounded-lg hover:bg-dark-800 transition-colors text-sm font-medium">
                Live Casino
              </a>
              <a href="#sports" className="px-4 py-2 rounded-lg hover:bg-dark-800 transition-colors text-sm font-medium">
                Sports
              </a>
              <a href="#promotions" className="px-4 py-2 rounded-lg hover:bg-dark-800 transition-colors text-sm font-medium">
                Promotions
              </a>
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-3">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 hover:bg-dark-800 rounded-lg transition-colors"
              aria-label="Search games"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center space-x-2">
              <button className="px-4 py-2 text-sm font-medium hover:bg-dark-800 rounded-lg transition-colors">
                Sign In
              </button>
              <button className="px-6 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 rounded-lg text-sm font-semibold transition-all shadow-lg shadow-primary-500/20">
                Join Now
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-dark-800 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="mt-3 animate-in slide-in-from-top-2">
            <input
              type="search"
              placeholder="Search games, providers..."
              className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-lg focus:outline-none focus:border-primary-500 transition-colors"
              autoFocus
            />
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 space-y-2 animate-in slide-in-from-top-2">
            <a href="#casino" className="block px-4 py-2 rounded-lg hover:bg-dark-800 transition-colors">
              Casino
            </a>
            <a href="#live-casino" className="block px-4 py-2 rounded-lg hover:bg-dark-800 transition-colors">
              Live Casino
            </a>
            <a href="#sports" className="block px-4 py-2 rounded-lg hover:bg-dark-800 transition-colors">
              Sports
            </a>
            <a href="#promotions" className="block px-4 py-2 rounded-lg hover:bg-dark-800 transition-colors">
              Promotions
            </a>
            <div className="pt-2 space-y-2">
              <button className="w-full px-4 py-2 text-sm font-medium hover:bg-dark-800 rounded-lg transition-colors">
                Sign In
              </button>
              <button className="w-full px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg font-semibold">
                Join Now
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
