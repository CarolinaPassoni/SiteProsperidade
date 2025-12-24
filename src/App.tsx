
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Schedule } from './components/Schedule';
import { Sponsors } from './components/Sponsors';
import { Squad } from './components/Squad';
import { History } from './components/History';
import { Launch } from './components/Launch';
import { RecentFinals } from './components/RecentFinals';
import { Footer } from './components/Footer';
import { Section } from './types';

function App() {
  const [activeSection, setActiveSection] = useState<Section>(Section.HOME);

  const handleNavigation = (section: Section) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-prosperidade-dark text-gray-100 font-sans selection:bg-prosperidade-red selection:text-white">
      <Navbar activeSection={activeSection} onNavigate={handleNavigation} />

      <main>
        {activeSection === Section.HOME && (
          <>
            <Hero onNavigate={handleNavigation} />
            <RecentFinals />
          </>
        )}

        {activeSection === Section.LAUNCH && (
          <div className="animate-fade-in">
            <Launch />
          </div>
        )}

        {activeSection === Section.SCHEDULE && (
          <div className="animate-fade-in">
            <Schedule />
          </div>
        )}

        {activeSection === Section.SQUAD && (
          <div className="animate-fade-in">
            <Squad />
          </div>
        )}

        {activeSection === Section.HISTORY && (
          <div className="animate-fade-in">
            <History onNavigate={handleNavigation} />
          </div>
        )}

        {activeSection === Section.SPONSORS && (
          <div className="animate-fade-in">
            <Sponsors />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
