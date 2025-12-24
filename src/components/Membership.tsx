import React from 'react';
import { MEMBERSHIP_PLANS } from '../constants';

export const Membership: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      
      {/* Hero Section */}
      <div className="relative h-[400px] md:h-[500px] bg-prosperidade-dark overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-prosperidade-red">
            <img 
                src="https://files.catbox.moe/p6d7nu.jpg"
                alt="Torcida Prosperidade FC"
                className="w-full h-full object-cover object-center opacity-60 mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-prosperidade-dark via-transparent to-transparent opacity-90"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-10">
            <h1 className="text-5xl md:text-8xl font-heading font-bold text-white mb-6 tracking-tighter drop-shadow-2xl">
                NAÇÃO <span className="text-prosperidade-red text-transparent bg-clip-text bg-gradient-to-b from-red-400 to-red-700">PROSPERIDADE</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 mb-10 font-light max-w-2xl mx-auto drop-shadow-md">
                Jogue junto com o time. Benefícios exclusivos, prioridade em ingressos e experiências únicas.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a href="#plans" className="bg-prosperidade-red hover:bg-red-700 text-white text-lg font-bold py-4 px-12 rounded uppercase tracking-widest transition-all duration-300 shadow-lg transform hover:-translate-y-2 hover:scale-105 hover:shadow-prosperidade-red/50">
                    Seja Sócio
                </a>
            </div>
        </div>
      </div>

      {/* Benefits Bar */}
      <div className="bg-white py-8 border-b border-gray-200 shadow-sm relative z-20 -mt-8 mx-4 md:mx-12 rounded-lg">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center p-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-prosperidade-red">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"></path></svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 uppercase mb-2">Prioridade em Ingressos</h3>
                  <p className="text-gray-500 text-sm">Garanta seu lugar na Arena antes de todo mundo. Quanto maior o plano, maior a prioridade.</p>
              </div>
              <div className="flex flex-col items-center p-4 border-t md:border-t-0 md:border-l md:border-r border-gray-100">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-prosperidade-red">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 uppercase mb-2">Descontos na Loja</h3>
                  <p className="text-gray-500 text-sm">Economize até 20% em camisas e produtos oficiais na loja física e online.</p>
              </div>
              <div className="flex flex-col items-center p-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-prosperidade-red">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 uppercase mb-2">Experiências Exclusivas</h3>
                  <p className="text-gray-500 text-sm">Visitas ao CT, sorteios de camisas autografadas e encontros com jogadores.</p>
              </div>
          </div>
      </div>

      {/* Plans Grid */}
      <div id="plans" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-gray-900 uppercase">Escolha seu plano</h2>
            <div className="h-1 w-24 bg-prosperidade-red mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MEMBERSHIP_PLANS.map((plan) => (
                <div 
                    key={plan.id} 
                    className={`relative flex flex-col bg-white rounded-xl shadow-xl overflow-hidden transition-all duration-300 transform hover:-translate-y-2 ${
                        plan.highlight ? 'border-2 border-prosperidade-red ring-4 ring-red-50 scale-105 z-10' : 'border border-gray-200'
                    }`}
                >
                    {plan.highlight && (
                        <div className="bg-prosperidade-red text-white text-center py-1 text-xs font-bold uppercase tracking-widest">
                            Mais Popular
                        </div>
                    )}
                    
                    <div className={`p-6 ${plan.highlight ? 'bg-gray-50' : 'bg-white'}`}>
                        <h3 className="text-xl font-bold text-gray-900 uppercase text-center mb-2">{plan.name}</h3>
                        <div className="text-center mb-6">
                            <span className="text-sm text-gray-500 align-top">R$</span>
                            <span className="text-4xl font-bold text-prosperidade-red">{Math.floor(plan.price)}</span>
                            <span className="text-sm font-bold text-prosperidade-red">,{plan.price.toFixed(2).split('.')[1]}</span>
                            <span className="text-gray-400 text-sm">/mês</span>
                        </div>
                        
                        <button className={`w-full py-3 rounded font-bold uppercase tracking-wide text-sm mb-6 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:scale-105 ${
                            plan.highlight 
                                ? 'bg-prosperidade-red text-white hover:bg-red-700 shadow-lg shadow-red-200' 
                                : 'bg-gray-900 text-white hover:bg-gray-800'
                        }`}>
                            Assinar Agora
                        </button>

                        <div className="space-y-4">
                            {plan.features.map((feature, idx) => (
                                <div key={idx} className="flex items-start">
                                    <svg className="w-5 h-5 text-prosperidade-red mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                    <span className="text-sm text-gray-600 leading-tight">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Call to Action Bottom */}
      <div className="bg-prosperidade-red py-16 text-white text-center">
          <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 uppercase">Não fique de fora dessa história</h2>
              <p className="text-xl mb-8 text-red-100">O Prosperidade FC precisa de você. Junte-se a milhares de torcedores apaixonados.</p>
              <button className="bg-white text-prosperidade-red font-bold py-4 px-10 rounded-full uppercase tracking-widest hover:bg-gray-100 transition-all duration-300 shadow-xl transform hover:scale-105 hover:-translate-y-1 hover:shadow-2xl">
                  Quero ser Sócio
              </button>
          </div>
      </div>

    </div>
  );
};