
import React from 'react';
import { asset } from '../constants';

interface FinalVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  url: string;
}

export const RecentFinals: React.FC = () => {
  const finals: FinalVideo[] = [
    {
      id: "1",
      title: "GRANDE FINAL - BICAMPEONATO CAPIXABA",
      description: "O momento histórico em que o Prosperidade FC levantou o troféu pela segunda vez consecutiva.",
      // Imagens locais (evita falhas por bloqueio/instabilidade de links externos)
      thumbnail: asset('assets/final-1.jpg'),
      // Link direto (abre no vídeo correto)
      url: "https://youtu.be/rSskPvZaVPk"
    },
    {
      id: "2",
      title: "PROSPERIDADE X VILA NOVA - FINAL 2024",
      description: "A emocionante disputa de pênaltis que parou o Espírito Santo e consagrou nossas atletas.",
      thumbnail: asset('assets/final-2.jpg'),
      // Link direto (abre no vídeo correto)
      url: "https://youtu.be/ZnPAkoVnd_Q"
    },
    {
      id: "3",
      title: "COPA DO BRASIL: O SONHO CONTINUA",
      description: "Melhores momentos da nossa trajetória na competição mais democrática do país.",
      thumbnail: asset('assets/final-3.jpg'),
      // Link direto (abre no vídeo correto)
      url: "https://youtu.be/cqZhri74-zo"
    }
  ];

  return (
    <div className="bg-prosperidade-dark py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-prosperidade-red to-transparent opacity-50"></div>
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-prosperidade-red/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="text-left">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-[2px] bg-prosperidade-red"></span>
              <span className="text-prosperidade-red font-bold uppercase tracking-[0.3em] text-xs">História em vídeo</span>
            </div>
            <h2 className="text-5xl md:text-8xl font-heading font-bold uppercase italic leading-none tracking-tighter">
              MOMENTOS DE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">GLÓRIA</span>
            </h2>
          </div>
          <a 
            href="https://www.youtube.com/@ProsperidadeFC" 
            target="_blank" 
            className="group flex items-center gap-4 bg-white/5 border border-white/10 px-8 py-4 rounded-full hover:bg-prosperidade-red hover:border-prosperidade-red transition-all duration-300"
          >
            <span className="font-bold uppercase tracking-widest text-sm">Ver tudo na TV Prospê</span>
            <div className="bg-prosperidade-red group-hover:bg-white p-2 rounded-full transition-colors">
              <svg className="w-4 h-4 text-white group-hover:text-prosperidade-red" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
              </svg>
            </div>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {finals.map((video) => (
            <a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noreferrer"
              className="group relative flex flex-col h-full bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden hover:border-prosperidade-red/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                   <div className="w-16 h-16 bg-prosperidade-red rounded-full flex items-center justify-center shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-500 group-hover:scale-110">
                     <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                     </svg>
                   </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-black/70 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded uppercase tracking-widest border border-white/10">
                    Final Histórica
                  </span>
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-4 leading-tight group-hover:text-prosperidade-red transition-colors">
                  {video.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                  {video.description}
                </p>
                <span className="inline-flex items-center text-xs font-bold uppercase tracking-[0.2em] text-prosperidade-red group/link">
                  Assistir na íntegra
                  <svg className="w-4 h-4 ml-2 group-hover/link:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Big Social Stats */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
           <div className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center">
              <span className="block text-4xl md:text-6xl font-heading font-bold text-white mb-2">100+</span>
              <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">Troféus</span>
           </div>
           <div className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center">
              <span className="block text-4xl md:text-6xl font-heading font-bold text-white mb-2">6K+</span>
              <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">Views/Jogo</span>
           </div>
           <div className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center">
              <span className="block text-4xl md:text-6xl font-heading font-bold text-white mb-2">2x</span>
              <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">Campeão</span>
           </div>
           <div className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center">
              <span className="block text-4xl md:text-6xl font-heading font-bold text-white mb-2">50+</span>
              <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">Anos</span>
           </div>
        </div>
      </div>
    </div>
  );
};
