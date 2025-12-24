
import React from 'react';
import { Section } from '../types';

interface HeroProps {
  onNavigate: (section: Section) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative bg-prosperidade-dark h-[80dvh] sm:h-[700px] flex items-center overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://files.catbox.moe/p6d7nu.jpg"
          alt=""
          className="w-full h-full object-cover opacity-50 grayscale mix-blend-multiply"
        />
        {/* Red Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-prosperidade-dark via-prosperidade-red/10 to-prosperidade-dark mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-prosperidade-dark via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <div className="inline-block px-5 py-1.5 border border-prosperidade-red/40 rounded-full bg-black/70 backdrop-blur-sm mb-6 animate-fade-in">
          <span className="text-white text-xs md:text-sm font-bold tracking-[0.3em] uppercase">
            Temporada 2026
          </span>
        </div>
        
        <h1 className="text-4xl sm:text-7xl lg:text-9xl font-heading font-bold text-white mb-6 leading-none shadow-black drop-shadow-2xl tracking-tighter">
          AVANTE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-prosperidade-red via-white to-prosperidade-red">
            PROSPERIDADE
          </span>
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-2xl text-gray-200 mb-10 drop-shadow-lg font-light leading-snug">
          A vitória se veste de <span className="text-prosperidade-red font-bold">Vermelho</span> e <span className="text-white font-bold">Branco</span>.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4 px-4">
          <a 
            href="https://www.youtube.com/@ProsperidadeFC"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-prosperidade-red text-white font-heading font-bold text-lg uppercase tracking-widest rounded-xl hover:bg-white hover:text-prosperidade-red transition-all duration-300 shadow-xl flex items-center justify-center gap-3 active:scale-95"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
            TV Prospê
          </a>
          <button 
            onClick={() => onNavigate(Section.HISTORY)}
            className="px-8 py-4 bg-transparent border-2 border-white text-white font-heading font-bold text-lg uppercase tracking-widest rounded-xl hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm active:scale-95"
          >
            História
          </button>
        </div>
      </div>
    </div>
  );
};
