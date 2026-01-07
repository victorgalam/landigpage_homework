
import React from 'react';
import { Compass } from 'lucide-react';

interface NavbarProps {
  isScrolled: boolean;
  onAdminToggle?: () => void;
  onHomeClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isScrolled, onAdminToggle, onHomeClick }) => {
  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center gap-2 group">
            <div 
              onClick={onAdminToggle}
              className={`p-2 rounded-lg cursor-pointer transition-all ${isScrolled ? 'bg-emerald-100 text-emerald-700' : 'bg-white/20 text-white'}`}
            >
              <Compass size={28} className="group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <span 
              onClick={onHomeClick}
              className={`text-2xl font-black tracking-tighter transition-colors select-none cursor-pointer ${isScrolled ? 'text-emerald-700' : 'text-white'}`}
            >
              DANA.TRAILS
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={onHomeClick}
              className={`px-6 py-2 rounded-full text-sm font-bold border transition-all ${
                isScrolled 
                ? 'text-emerald-700 border-emerald-700 hover:bg-emerald-700 hover:text-white' 
                : 'text-white border-white/30 hover:bg-white/10'
              }`}
            >
              בית
            </button>
            <a
              href="#contact"
              className={`hidden sm:block px-6 py-2 rounded-full text-sm font-bold transition-all ${
                isScrolled 
                ? 'bg-emerald-600 text-white hover:bg-emerald-700' 
                : 'bg-white text-emerald-900 hover:bg-stone-100'
              }`}
            >
              דברו איתי
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
