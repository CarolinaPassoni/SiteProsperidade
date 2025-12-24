
import React, { useEffect, useState, useMemo } from 'react';

// Mantém o efeito do "quebra‑cabeça" sem depender de links externos (que podem falhar/bloquear).
// A imagem principal fica local (camisa) e, opcionalmente, tentamos carregar a remota.
const LAUNCH_IMAGE_REMOTE = "https://files.catbox.moe/f6bygc.jpeg";
const LAUNCH_IMAGE_LOCAL = `${import.meta.env.BASE_URL}assets/launch-puzzle.jpg`;

export const Launch: React.FC = () => {
  const [phase, setPhase] = useState<'scat' | 'assembling'>('scat');
  // Começa LOCAL para garantir que a imagem apareça em qualquer lugar/PC/celular.
  const [launchImage, setLaunchImage] = useState<string>(LAUNCH_IMAGE_LOCAL);
  
  const rows = 4;
  const cols = 4;
  const piecesCount = rows * cols;
  const pieces = Array.from({ length: piecesCount });

  const randomPositions = useMemo(() => 
    pieces.map(() => {
      const factor = typeof window !== 'undefined' && window.innerWidth < 768 ? 350 : 700;
      return {
        x: (Math.random() - 0.5) * factor * 2.5,
        y: (Math.random() - 0.5) * factor * 2.5,
        rotate: (Math.random() - 0.5) * 720,
        scale: 0.15 + Math.random() * 0.4
      };
    }), [piecesCount]
  );

  useEffect(() => {
    let timeoutId: number;
    const runAnimation = () => {
      setPhase('scat');
      timeoutId = window.setTimeout(() => {
        setPhase('assembling');
        timeoutId = window.setTimeout(() => {
          runAnimation();
        }, 4500); 
      }, 150);
    };
    runAnimation();
    return () => { if (timeoutId) clearTimeout(timeoutId); };
  }, []);

  // Pré-carrega a imagem remota e faz fallback para a local se falhar.
  useEffect(() => {
    const img = new Image();
    img.src = LAUNCH_IMAGE_REMOTE;
    img.onload = () => setLaunchImage(LAUNCH_IMAGE_REMOTE);
    img.onerror = () => setLaunchImage(LAUNCH_IMAGE_LOCAL);
  }, []);

  return (
    <div className="min-h-[100dvh] bg-prosperidade-dark flex flex-col items-center justify-center py-10 md:py-20 px-4 overflow-hidden relative">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] md:w-[900px] aspect-square bg-prosperidade-red/5 rounded-full blur-[80px] md:blur-[150px]"></div>
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl text-center">
        <div className="mb-6 md:mb-10 inline-block">
          <span className="bg-prosperidade-red text-white px-6 md:px-10 py-2 md:py-3 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] md:tracking-[0.6em] shadow-[0_0_25px_rgba(217,0,0,0.5)] border border-white/20">
            EM CONSTRUÇÃO
          </span>
        </div>

        <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[400px] md:max-w-[500px] aspect-square bg-white/5 rounded-2xl md:rounded-3xl border border-white/10 shadow-2xl overflow-visible">
          <div className="grid grid-cols-4 grid-rows-4 w-full h-full relative perspective-1000">
            {pieces.map((_, index) => {
              const r = Math.floor(index / cols);
              const c = index % cols;
              const pos = randomPositions[index];
              const isAssembling = phase === 'assembling';

              return (
                <div
                  key={index}
                  className={`relative overflow-hidden border-[0.5px] border-white/5 bg-no-repeat will-change-transform ${isAssembling ? 'transition-all duration-[2800ms] md:duration-[4000ms] cubic-bezier(0.19, 1, 0.22, 1)' : ''}`}
                  style={{
                    backgroundImage: `url(${launchImage})`,
                    backgroundSize: '400% 400%',
                    backgroundPosition: `${(c / (cols - 1)) * 100}% ${(r / (rows - 1)) * 100}%`,
                    transform: isAssembling 
                      ? 'translate3d(0, 0, 0) rotate(0deg) scale(1)' 
                      : `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${pos.rotate}deg) scale(${pos.scale})`,
                    // Evita "tela vazia" antes de montar o quebra‑cabeça
                    opacity: isAssembling ? 1 : 0.25,
                    zIndex: isAssembling ? 10 : 0,
                    transitionDelay: isAssembling ? `${index * 35}ms` : '0ms'
                  }}
                />
              );
            })}
          </div>
          <div className="absolute -inset-4 pointer-events-none rounded-[30px] md:rounded-[40px] border border-prosperidade-red/10 animate-pulse"></div>
        </div>

        <div className="mt-12 md:mt-20 px-4">
          <h2 className="text-2xl sm:text-5xl md:text-7xl font-heading font-bold uppercase italic tracking-tighter leading-tight mb-8">
            <span className="text-white">TRADIÇÃO QUE </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-prosperidade-red via-white to-prosperidade-red block md:inline">NÃO SE APAGA</span>
          </h2>
          
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="flex items-center gap-4 md:gap-8">
              <div className="h-[1px] w-10 md:w-32 bg-prosperidade-red/30"></div>
              <p className="text-lg md:text-5xl text-gray-400 font-light uppercase tracking-[0.3em] md:tracking-[0.8em] italic">
                Em breve
              </p>
              <div className="h-[1px] w-10 md:w-32 bg-prosperidade-red/30"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
