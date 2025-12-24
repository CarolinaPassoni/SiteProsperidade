
import React, { useState } from 'react';
import { ALLAN_FERREIRA_LOGO_URL } from '../constants';

export const Sponsors: React.FC = () => {
  const [vargemAltaActive, setVargemAltaActive] = useState(false);

  const goldSponsors = [
    "https://files.catbox.moe/o4zcim.jpeg",
    "https://files.catbox.moe/hkhutu.jpeg",
    "https://files.catbox.moe/rbj4k1.jpeg",
    "https://files.catbox.moe/720o2y.jpeg"
  ];

  const officialSupporters = [
    ALLAN_FERREIRA_LOGO_URL,
    "https://files.catbox.moe/cy00lf.jpeg",
    "https://files.catbox.moe/3v06oy.jpeg",
    "https://files.catbox.moe/98pm98.jpeg"
  ];

  const cityHallLogo = "https://files.catbox.moe/ro2lxk.jpeg";

  return (
    <div className="bg-white min-h-screen">
      
      {/* Hero Header */}
      <div className={`py-24 relative overflow-hidden transition-colors duration-700 ${vargemAltaActive ? 'bg-prosperidade-red/5' : 'bg-prosperidade-dark'}`}>
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
         <div className="absolute top-0 right-0 w-96 h-96 bg-prosperidade-red/20 rounded-full blur-[120px] -mr-48 -mt-48"></div>
         
         <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
            <h1 className={`text-5xl md:text-7xl font-heading font-bold uppercase mb-4 tracking-tight transition-all duration-500 ${vargemAltaActive ? 'text-prosperidade-red' : 'text-white'}`}>
              Nossos <span className={vargemAltaActive ? 'text-gray-900' : 'text-transparent bg-clip-text bg-gradient-to-r from-prosperidade-red to-white'}>Parceiros</span>
            </h1>
            <p className={`text-xl max-w-2xl mx-auto transition-colors duration-500 ${vargemAltaActive ? 'text-gray-700' : 'text-gray-400'}`}>
              Grandes marcas que vestem a camisa e acreditam na força do Prosperidade FC.
            </p>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        
        {/* Master Sponsor */}
        <div className="mb-24">
            <div className="flex items-center justify-center mb-8">
                <div className="h-[1px] bg-gray-200 flex-grow max-w-[100px]"></div>
                <span className={`mx-4 font-bold uppercase tracking-[0.3em] text-sm transition-colors duration-500 ${vargemAltaActive ? 'text-gray-900' : 'text-prosperidade-red'}`}>Patrocínio Master</span>
                <div className="h-[1px] bg-gray-200 flex-grow max-w-[100px]"></div>
            </div>
            <div className="flex justify-center">
                <div className="w-full max-w-7xl bg-white border border-gray-100 shadow-2xl shadow-gray-200/50 rounded-2xl overflow-hidden group hover:border-prosperidade-red/50 transition-all duration-500 transform hover:-translate-y-2 cursor-pointer">
                    <div className="w-full flex justify-center p-4">
                        <img 
                          src={cityHallLogo} 
                          alt="Prefeitura de Vargem Alta - Patrocinador Master" 
                          className="max-h-[300px] w-auto block object-contain"
                        />
                    </div>
                </div>
            </div>
        </div>

        {/* Gold Sponsors */}
        <div className="mb-20">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {goldSponsors.map((url, i) => (
                    <div key={i} className="bg-white border border-gray-100 h-56 rounded-xl flex items-center justify-center p-4 shadow-sm hover:shadow-xl hover:border-prosperidade-red/30 transition-all duration-300 cursor-pointer overflow-hidden group">
                        <img 
                          src={url} 
                          alt={`Patrocinador ${i + 1}`} 
                          className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" 
                        />
                    </div>
                ))}
            </div>
        </div>

        {/* Official Supporters */}
        <div className="mb-20">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {officialSupporters.map((url, i) => {
                    const isCityHall = url === cityHallLogo;
                    return (
                        <div 
                          key={i} 
                          onClick={() => isCityHall && setVargemAltaActive(!vargemAltaActive)}
                          className={`bg-white border rounded-xl flex flex-col items-center justify-center p-4 transition-all duration-300 overflow-hidden group shadow-sm ${isCityHall ? 'cursor-pointer border-prosperidade-red/40 hover:border-prosperidade-red hover:shadow-lg ring-2 ring-transparent hover:ring-prosperidade-red/10' : 'border-gray-100 hover:shadow-lg'}`}
                        >
                             <div className="h-28 w-full flex items-center justify-center">
                                <img 
                                  src={url} 
                                  alt={isCityHall ? "Prefeitura de Vargem Alta" : `Apoio ${i + 1}`} 
                                  className={`max-w-full max-h-full object-contain transition-all duration-500 ${isCityHall && vargemAltaActive ? 'scale-110' : 'group-hover:scale-110'}`} 
                                />
                             </div>
                             {isCityHall && (
                               <span className={`mt-4 text-sm font-bold uppercase tracking-widest text-center transition-all duration-500 ${vargemAltaActive ? 'text-prosperidade-red scale-110 drop-shadow-sm' : 'text-gray-400'}`}>
                                 Prefeitura de Vargem Alta
                               </span>
                             )}
                        </div>
                    );
                })}
            </div>
        </div>

        {/* CTA Section */}
        <div className="bg-prosperidade-dark rounded-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-prosperidade-red/20 rounded-full blur-[80px] -mr-20 -mt-20"></div>
            <div className="relative z-10 px-8 py-12 md:p-16 text-center md:text-left flex flex-col md:flex-row items-center justify-between">
                <div className="mb-8 md:mb-0">
                    <h2 className="text-3xl font-heading font-bold text-white mb-2 uppercase tracking-tight">Sua marca na armadura da Prosperidade</h2>
                    <p className="text-gray-400 max-w-lg">Junte-se ao time que mais cresce no estado. Exponha sua marca para milhares de torcedores apaixonados.</p>
                </div>
                <button className="bg-prosperidade-red text-white font-bold py-4 px-10 rounded uppercase tracking-widest hover:bg-white hover:text-prosperidade-red transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg shadow-red-900/50 hover:shadow-xl whitespace-nowrap">
                    Seja um Patrocinador
                </button>
            </div>
        </div>

      </div>
    </div>
  );
};
