import React from 'react';
import { ViewState } from '../types';

interface NavbarProps {
  cartCount: number;
  setView: (view: ViewState) => void;
  currentView: ViewState;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, setView, currentView }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gold-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div 
            className="flex-shrink-0 cursor-pointer flex flex-col items-center justify-center" 
            onClick={() => setView(ViewState.HOME)}
          >
            <span className="font-serif text-2xl font-bold tracking-widest text-gray-900">LUMIÈRE</span>
            <span className="text-[0.65rem] tracking-[0.3em] uppercase text-gold-500">Parfumerie</span>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => setView(ViewState.HOME)}
              className={`text-sm font-medium transition-colors ${currentView === ViewState.HOME ? 'text-gold-500' : 'text-gray-500 hover:text-gray-900'}`}
            >
              Collection
            </button>
            
            <button 
              onClick={() => setView(ViewState.ADMIN)}
              className={`text-sm font-medium transition-colors ${currentView === ViewState.ADMIN ? 'text-gold-500' : 'text-gray-500 hover:text-gray-900'}`}
            >
              Admin
            </button>

            <button 
              onClick={() => setView(ViewState.CART)}
              className="relative p-2 text-gray-800 hover:text-gold-500 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-gold-500 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};