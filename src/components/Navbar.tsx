
import React, { useState } from 'react';
import { TEAM_LOGO_URL } from '../constants';
import { Section } from '../types';
import { SafeImage } from './SafeImage';

interface NavbarProps {
  activeSection: Section;
  onNavigate: (section: Section) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Início', value: Section.HOME },
    { label: 'Lançamento', value: Section.LAUNCH },
    { label: 'Elenco', value: Section.SQUAD },
    { label: 'História', value: Section.HISTORY },
    { label: 'Patrocinadores', value: Section.SPONSORS },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-prosperidade-dark/90 border-b border-prosperidade-red/30 backdrop-blur-md shadow-lg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          <div className="flex items-center cursor-pointer group shrink-0" onClick={() => onNavigate(Section.HOME)}>
            <div className="relative">
              <div className="absolute inset-0 bg-prosperidade-red rounded-full blur opacity-20 group-hover:opacity-60 transition-opacity duration-300"></div>
              <SafeImage
                src={TEAM_LOGO_URL}
                alt="Prosperidade FC Logo"
                className="relative h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 rounded-full border-2 border-prosperidade-red object-cover bg-white"
                loading="eager"
              />
            </div>
            <span className="ml-2 sm:ml-3 text-lg sm:text-xl font-heading font-bold text-white tracking-wider uppercase">
              Prosperidade <span className="text-prosperidade-red">FC</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-4 flex items-baseline space-x-2 lg:space-x-6">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => onNavigate(item.value)}
                  className={`px-3 py-2 rounded-md text-xs lg:text-sm font-bold transition-all duration-200 uppercase tracking-wide whitespace-nowrap ${
                    activeSection === item.value
                      ? 'text-prosperidade-red bg-white/5 border-b-2 border-prosperidade-red'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-3 rounded-md text-prosperidade-red hover:text-white transition-colors focus:outline-none"
              aria-label="Abrir menu"
            >
              <svg className="h-7 w-7" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                <path
                  className={isOpen ? 'hidden' : 'inline-flex'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
                <path
                  className={isOpen ? 'inline-flex' : 'hidden'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Sidebar */}
      <div className={`fixed inset-0 z-[60] md:hidden transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsOpen(false)}></div>
        <div className="absolute right-0 top-0 bottom-0 w-72 bg-prosperidade-dark border-l border-prosperidade-red/20 flex flex-col pt-[calc(env(safe-area-inset-top)+20px)]">
           <div className="flex justify-end px-6 mb-8">
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white p-2">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
           </div>
           <nav className="flex flex-col px-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => {
                    onNavigate(item.value);
                    setIsOpen(false);
                  }}
                  className={`text-left px-4 py-4 rounded-xl text-lg font-bold uppercase tracking-widest transition-all ${
                    activeSection === item.value
                      ? 'text-white bg-prosperidade-red shadow-lg'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
           </nav>
        </div>
      </div>
    </nav>
  );
};
