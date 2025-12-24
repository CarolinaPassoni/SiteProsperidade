
import React, { useState, useEffect } from 'react';
import { SafeImage } from './SafeImage';
import { SQUAD_PLAYERS } from '../constants';

export const Squad: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlay]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % SQUAD_PLAYERS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + SQUAD_PLAYERS.length) % SQUAD_PLAYERS.length);
  };

  return (
    <div className="min-h-screen bg-prosperidade-dark flex flex-col items-center justify-center py-20 overflow-hidden relative">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-prosperidade-red/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-prosperidade-red/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-prosperidade-red/30 bg-prosperidade-red/5 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-prosperidade-red opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-prosperidade-red"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Direto do Campo</span>
          </div>
          <h2 className="text-6xl md:text-8xl font-heading font-bold text-white uppercase italic tracking-tighter">
            GALERIA <span className="text-prosperidade-red">OFICIAL</span>
          </h2>
          <p className="mt-4 text-gray-400 text-lg md:text-xl font-light max-w-2xl mx-auto">
            Os melhores momentos da nossa trajetória em Vargem Alta.
          </p>
        </div>

        {/* Modern Carousel Container */}
        <div 
          className="relative group"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black">
            {SQUAD_PLAYERS.map((player, index) => (
              <div
                key={player.id}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${
                  index === currentIndex 
                    ? 'opacity-100 scale-100 translate-x-0' 
                    : index < currentIndex 
                      ? 'opacity-0 scale-110 -translate-x-full' 
                      : 'opacity-0 scale-110 translate-x-full'
                }`}
              >
                {/* Image with Instagram-like Overlay */}
                <img
                  src={player.image}
                  alt={`Prosperidade FC Moment ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-prosperidade-dark via-transparent to-transparent opacity-80"></div>
                
                {/* Floating Card Content */}
                <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 max-w-md animate-fade-in">
                  <div className="backdrop-blur-md bg-white/5 border border-white/10 p-6 rounded-2xl">
                    <div className="flex items-center gap-4 mb-3">
                       <div className="w-12 h-12 rounded-full border-2 border-prosperidade-red p-0.5 bg-white">
                         <SafeImage src="https://files.catbox.moe/91axjx.jpg" alt="Logo" className="w-full h-full rounded-full object-cover" loading="eager" />
                       </div>
                       <div>
                         <h4 className="font-bold text-white uppercase tracking-wider">Prosperidade FC</h4>
                         <p className="text-xs text-gray-400">Vargem Alta, ES</p>
                       </div>
                    </div>
                    <p className="text-gray-200 text-sm md:text-base leading-relaxed italic">
                      "Honrando as cores vermelho e branco em cada disputa. Nossa força vem da união!"
                    </p>
                    <div className="mt-4 flex gap-4 text-xs font-bold text-prosperidade-red uppercase tracking-widest">
                      <span>#AvanteProsperidade</span>
                      <span>#VargemAlta</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4 md:-left-8 z-20">
            <button 
              onClick={prevSlide}
              className="p-4 rounded-full bg-prosperidade-red hover:bg-white text-white hover:text-prosperidade-red transition-all duration-300 shadow-xl group"
            >
              <svg className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-4 md:-right-8 z-20">
            <button 
              onClick={nextSlide}
              className="p-4 rounded-full bg-prosperidade-red hover:bg-white text-white hover:text-prosperidade-red transition-all duration-300 shadow-xl group"
            >
              <svg className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Thumbnail Progress Indicators */}
        <div className="flex justify-center mt-12 gap-3">
          {SQUAD_PLAYERS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1 transition-all duration-500 rounded-full ${
                idx === currentIndex ? 'w-16 bg-prosperidade-red' : 'w-6 bg-gray-800 hover:bg-gray-600'
              }`}
            />
          ))}
        </div>

        {/* Instagram Link CTA */}
        <div className="mt-20 text-center">
          <a 
            href="https://www.instagram.com/prosperidadefc/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white font-bold rounded-full hover:scale-105 transition-transform shadow-lg shadow-red-500/20"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            Siga-nos no Instagram
          </a>
        </div>
      </div>
    </div>
  );
};
