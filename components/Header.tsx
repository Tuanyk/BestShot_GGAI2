
import React, { useState, useEffect } from 'react';
import { LogoIcon } from './icons';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2">
          <LogoIcon />
          <span className="text-2xl font-bold text-white">Best Shot</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-gray-300 hover:text-lime-400 transition-colors">Features</a>
          <a href="#testimonials" className="text-gray-300 hover:text-lime-400 transition-colors">Testimonials</a>
        </nav>
        <a href="#download" className="bg-lime-500 text-slate-900 font-bold py-2 px-6 rounded-full hover:bg-lime-400 transition-colors transform hover:scale-105">
          Download
        </a>
      </div>
    </header>
  );
};

export default Header;
