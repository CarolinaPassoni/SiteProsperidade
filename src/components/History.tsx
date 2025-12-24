
import React, { useState } from 'react';
import { SafeImage } from './SafeImage';
import { Section } from '../types';

interface HistoryProps {
  onNavigate: (section: Section) => void;
}

interface NewsItem {
  source: string;
  date: string;
  title: string;
  snippet: string;
  fullText: string;
}

export const History: React.FC<HistoryProps> = ({ onNavigate }) => {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const mediaHighlights: NewsItem[] = [
    {
      source: "CBF",
      date: "10 de Setembro de 2025",
      title: "Prosperidade comemora bicampeonato capixaba e vagas nacionais",
      snippet: "O clube garantiu participação na Copa do Brasil Feminina e no Brasileiro Série A3 de 2026.",
      fullText: "O Prosperidade Futebol Clube reafirmou sua hegemonia no futebol capixaba feminino ao conquistar o bicampeonato estadual. Com uma campanha sólida e um futebol ofensivo, a equipe de Vargem Alta não apenas levantou o troféu, mas também assegurou um calendário nacional cheio para 2026. O clube representará o Espírito Santo na Copa do Brasil e no Campeonato Brasileiro Série A3, elevando o patamar do futebol feminino regional para o cenário brasileiro."
    },
    {
      source: "Folha Iconha",
      date: "08 de Setembro de 2025",
      title: "Prosperidade é bicampeã do estadual feminino",
      snippet: "No jogo de volta das finais, o Prospê garantiu o título e a hegemonia no futebol capixaba.",
      fullText: "Em uma final emocionante disputada no Estádio Araripe, o Prosperidade (o carinhoso 'Prospê') mostrou por que é a maior força do futebol feminino no estado atualmente. Com uma vitória convincente sobre seu rival, a equipe celebrou junto à sua apaixonada torcida que viajou de Vargem Alta para apoiar as atletas. 'Este título é fruto de um trabalho profissional e de uma dedicação sem limites dessas jogadoras', afirmou a diretoria após o apito final."
    },
    {
      source: "Diário do Estado",
      date: "06 de Setembro de 2025",
      title: "Prospê coloca Vargem Alta no mapa do Brasil",
      snippet: "Equipe domina o cenário estadual pelo segundo ano consecutivo e faz história.",
      fullText: "O sucesso do Prosperidade FC vai além das quatro linhas. Ao conquistar o bicampeonato estadual, o clube coloca a cidade de Vargem Alta em destaque nacional. A visibilidade gerada pelas futuras participações em competições da CBF atrai olhares de investidores e valoriza o esporte local. O projeto, que já dura décadas, colhe agora os frutos de um planejamento focado em excelência e representatividade feminina."
    },
    {
      source: "FES",
      date: "09 de Setembro de 2025",
      title: "Federação parabeniza o Prosperidade pela conquista do Bi",
      snippet: "O Prospê irá novamente representar o Espírito Santo nas competições nacionais.",
      fullText: "A Federação de Futebol do Estado do Espírito Santo (FES) manifestou oficialmente seu orgulho pela trajetória do Prosperidade FC. Em nota, a entidade destacou que a organização estrutural do clube serve de modelo para outras agremiações. O bicampeonato é visto como um marco para a profissionalização da modalidade no estado, garantindo que o pavilhão capixaba seja bem representado nas competições nacionais da próxima temporada."
    }
  ];

  return (
    <div className="bg-prosperidade-dark min-h-screen text-white pb-20 selection:bg-prosperidade-red selection:text-white">
      
      {/* Hero Section */}
      <div className="relative h-[70vh] flex items-center justify-center overflow-hidden border-b-8 border-prosperidade-red">
        <div className="absolute inset-0 z-0">
          <SafeImage
            src="https://files.catbox.moe/p6d7nu.jpg"
            alt="Prosperidade FC Comemoração"
            className="w-full h-full object-cover opacity-30 grayscale mix-blend-multiply"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-prosperidade-dark via-transparent to-prosperidade-dark"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 animate-fade-in">
          <div className="bg-white p-4 inline-block rounded-full mb-8 shadow-[0_0_50px_rgba(255,255,255,0.2)]">
            <SafeImage
              src="https://files.catbox.moe/91axjx.jpg"
              alt="Escudo Prosperidade"
              className="h-24 w-24 md:h-32 md:w-32 object-contain"
              loading="eager"
            />
          </div>
          <h1 className="text-5xl md:text-[120px] font-heading font-bold uppercase tracking-tighter italic leading-none mb-4">
            Prosperidade <span className="text-prosperidade-red">FC</span>
          </h1>
          <p className="text-2xl md:text-5xl font-heading font-medium text-white uppercase tracking-[0.4em]">
            Apresentação
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 space-y-32">
        
        {/* Quem Somos */}
        <section>
          <div className="flex flex-col md:flex-row items-center gap-8 mb-16">
            <h2 className="text-5xl md:text-8xl font-heading font-bold uppercase italic text-white leading-none">QUEM <span className="text-prosperidade-red">SOMOS</span></h2>
            <div className="h-1 flex-grow bg-white/10 hidden md:block"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-prosperidade-red/50 transition-all group relative overflow-hidden">
              <span className="absolute -top-4 -right-2 text-8xl font-heading font-black text-white/5 group-hover:text-prosperidade-red/10 transition-colors">01</span>
              <h3 className="text-prosperidade-red font-bold uppercase tracking-widest mb-4">Institucional</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                O Prosperidade Futebol Clube é uma instituição esportiva capixaba dedicada ao desenvolvimento do futebol feminino com foco em <span className="text-white font-bold">excelência técnica, disciplina e representatividade.</span>
              </p>
            </div>
            
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-prosperidade-red/50 transition-all group relative overflow-hidden">
              <span className="absolute -top-4 -right-2 text-8xl font-heading font-black text-white/5 group-hover:text-prosperidade-red/10 transition-colors">02</span>
              <h3 className="text-prosperidade-red font-bold uppercase tracking-widest mb-4">Origens</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                Equipe do interior de <span className="text-white font-bold">Vargem Alta</span>, fundado nas primeiras décadas do século XX, sendo um dos times mais antigos da região serrana do Espírito Santo.
              </p>
            </div>

            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-prosperidade-red/50 transition-all group relative overflow-hidden">
              <span className="absolute -top-4 -right-2 text-8xl font-heading font-black text-white/5 group-hover:text-prosperidade-red/10 transition-colors">03</span>
              <h3 className="text-prosperidade-red font-bold uppercase tracking-widest mb-4">Pioneirismo</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                A equipe feminina existe <span className="text-white font-bold">há mais de cinquenta anos</span>. Foi a Campeã do Primeiro Campeonato Municipal e desde 2013 disputa competições nacionais.
              </p>
            </div>

            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-prosperidade-red/50 transition-all group relative overflow-hidden">
              <span className="absolute -top-4 -right-2 text-8xl font-heading font-black text-white/5 group-hover:text-prosperidade-red/10 transition-colors">04</span>
              <h3 className="text-prosperidade-red font-bold uppercase tracking-widest mb-4">Trajetória</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                Atual <span className="text-white font-bold">bicampeã Capixaba</span> e em 2025 fez história classificando para a 2ª fase da Copa do Brasil, figurando no top 73 do ranking CBF.
              </p>
            </div>
          </div>
        </section>

        {/* Conquistas */}
        <section className="bg-white/5 rounded-[40px] p-8 md:p-16 border border-white/10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-8xl font-heading font-bold uppercase italic inline-block border-b-4 border-prosperidade-red pb-4">Conquistas</h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center bg-white/[0.02] p-6 rounded-3xl border border-white/5 hover:border-prosperidade-red/30 transition-colors group">
              <div className="shrink-0 w-16 h-16 bg-prosperidade-red rounded-2xl flex items-center justify-center shadow-lg shadow-prosperidade-red/20 group-hover:scale-110 transition-transform">
                 <span className="text-2xl font-heading font-bold text-white italic">N</span>
              </div>
              <div>
                <h4 className="text-2xl font-heading font-bold text-white uppercase mb-1">Nacional</h4>
                <p className="text-gray-400 leading-relaxed">No âmbito nacional, atual número <span className="text-white font-bold">73 do Ranking CBF</span>. Em 2025 foi destaque na Copa do Brasil.</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center bg-white/[0.02] p-6 rounded-3xl border border-white/5 hover:border-prosperidade-red/30 transition-colors group">
              <div className="shrink-0 w-16 h-16 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                 <span className="text-2xl font-heading font-bold text-white italic">E</span>
              </div>
              <div>
                <h4 className="text-2xl font-heading font-bold text-white uppercase mb-1">Estadual</h4>
                <p className="text-gray-400 leading-relaxed"><span className="text-prosperidade-red font-bold">Bicampeão Capixaba</span>. Conquistas consecutivas que comprovam a evolução estrutural e técnica do clube.</p>
              </div>
            </div>

            <div className="bg-prosperidade-red/10 p-8 rounded-3xl border border-prosperidade-red/20 text-center">
              <h4 className="text-2xl font-heading font-bold text-prosperidade-red uppercase mb-2">Demais Conquistas</h4>
              <p className="text-gray-300 text-lg">O Prosperidade soma mais de <span className="text-white font-bold">100 troféus</span> em diversas categorias.</p>
            </div>
          </div>
        </section>

        {/* Destaque na Mídia - COM LEITOR INTERNO */}
        <section>
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-8xl font-heading font-bold uppercase italic text-white leading-none">DESTAQUE NA <span className="text-prosperidade-red">MÍDIA</span></h2>
            <div className="h-1 w-32 bg-prosperidade-red mx-auto mt-6"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mediaHighlights.map((item, idx) => (
              <button 
                key={idx} 
                onClick={() => setSelectedNews(item)}
                className="group text-left bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:bg-white/10 hover:border-prosperidade-red/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="bg-prosperidade-red text-white px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest">
                      {item.source}
                    </span>
                    <span className="text-gray-500 text-xs">{item.date}</span>
                  </div>
                  <h4 className="text-xl md:text-2xl font-heading font-bold text-white group-hover:text-prosperidade-red transition-colors leading-tight mb-4">
                    "{item.title}"
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {item.snippet}
                  </p>
                </div>
                <div className="flex items-center text-prosperidade-red text-xs font-bold uppercase tracking-widest">
                  Ler Notícia Completa
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Notícias Reader Modal */}
        {selectedNews && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setSelectedNews(null)}></div>
            <div className="relative bg-white text-black w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl animate-fade-in">
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex justify-between items-center z-20">
                <div className="flex items-center gap-3">
                  <span className="bg-prosperidade-red text-white px-3 py-1 rounded text-[10px] font-bold uppercase">
                    {selectedNews.source}
                  </span>
                  <span className="text-gray-400 text-xs">{selectedNews.date}</span>
                </div>
                <button onClick={() => setSelectedNews(null)} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-8 md:p-12">
                <h2 className="text-3xl md:text-5xl font-heading font-bold leading-tight mb-8">
                  {selectedNews.title}
                </h2>
                <div className="h-1 w-20 bg-prosperidade-red mb-8"></div>
                <div className="text-lg text-gray-700 leading-relaxed space-y-6 font-serif">
                   {selectedNews.fullText}
                </div>
                <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                  <p className="text-gray-400 text-sm italic">Fonte: Arquivo Histórico Prosperidade FC / {selectedNews.source}</p>
                  <button 
                    onClick={() => setSelectedNews(null)}
                    className="bg-black text-white px-8 py-3 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-prosperidade-red transition-colors"
                  >
                    Voltar para o site
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Redes Sociais */}
        <section>
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-8xl font-heading font-bold uppercase text-white mb-4">REDES <span className="text-prosperidade-red">SOCIAIS</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] p-[1px] rounded-[32px] overflow-hidden group">
               <div className="bg-prosperidade-dark p-8 rounded-[31px] h-full flex flex-col items-center text-center">
                  <h4 className="text-3xl font-heading font-bold mb-4">INSTAGRAM</h4>
                  <p className="text-gray-300 mb-8 leading-relaxed">
                    Mais de <span className="text-white font-bold">6 mil seguidores</span>, destaque nacional em assessoria de imprensa feminina.
                  </p>
                  <div className="grid grid-cols-2 gap-4 w-full">
                     <div className="bg-white/5 py-4 rounded-xl"><span className="block text-2xl font-bold">300k+</span><span className="text-[10px] uppercase opacity-50">Views</span></div>
                     <div className="bg-white/5 py-4 rounded-xl"><span className="block text-2xl font-bold">5k+</span><span className="text-[10px] uppercase opacity-50">Interações</span></div>
                  </div>
               </div>
            </div>

            <div className="bg-[#FF0000] p-[1px] rounded-[32px] overflow-hidden group">
               <div className="bg-prosperidade-dark p-8 rounded-[31px] h-full flex flex-col items-center text-center">
                  <h4 className="text-3xl font-heading font-bold mb-4">YOUTUBE (TV PROSPÊ)</h4>
                  <p className="text-gray-300 mb-8 leading-relaxed">
                    Em jogos nacionais alcança audiência de mais de <span className="text-white font-bold">6 mil aparelhos</span> simultâneos.
                  </p>
                  <div className="grid grid-cols-2 gap-4 w-full">
                     <div className="bg-white/5 py-4 rounded-xl"><span className="block text-2xl font-bold">6k+</span><span className="text-[10px] uppercase opacity-50">Audiência</span></div>
                     <div className="bg-white/5 py-4 rounded-xl"><span className="block text-2xl font-bold">1.4k+</span><span className="text-[10px] uppercase opacity-50">Inscritos</span></div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* Calendário 2026 */}
        <section className="bg-white text-black rounded-[40px] p-8 md:p-16">
           <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <h2 className="text-5xl md:text-7xl font-heading font-bold uppercase italic leading-none">CALENDÁRIO <br/><span className="text-prosperidade-red">2026</span></h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border-l-4 border-prosperidade-red pl-6">
                 <h4 className="font-bold uppercase text-prosperidade-red mb-2">Brasileiro A3</h4>
                 <ul className="space-y-2 text-sm text-gray-600">
                    <li>• 21/03 a 05/09</li>
                    <li>• Turno e retorno na 1ª fase</li>
                 </ul>
              </div>
              <div className="border-l-4 border-black pl-6">
                 <h4 className="font-bold uppercase mb-2">Copa do Brasil</h4>
                 <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Começo: 22/04 | Término: 15/11</li>
                 </ul>
              </div>
              <div className="border-l-4 border-green-600 pl-6">
                 <h4 className="font-bold uppercase text-green-600 mb-2">Estadual Capixaba</h4>
                 <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Profissional: 07/08 a 01/11</li>
                    <li>• Sub-17: 04/04 a 08/07</li>
                 </ul>
              </div>
           </div>
        </section>

        {/* Call to Action Final */}
        <section className="bg-gradient-to-br from-prosperidade-red to-red-900 rounded-[40px] md:rounded-[60px] p-8 md:p-24 text-center shadow-2xl relative overflow-hidden">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
           <div className="relative z-10 space-y-8">
              <h2 className="text-4xl md:text-8xl font-heading font-bold uppercase leading-none tracking-tighter">PATROCINE QUEM <br/>JÁ FAZ HISTÓRIA.</h2>
              <p className="text-lg md:text-3xl text-white font-light max-w-4xl mx-auto leading-relaxed">
                "Quando um clube cresce, toda uma comunidade cresce junto. O Prosperidade Feminino carrega o nome do Espírito Santo."
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                 <button 
                  onClick={() => onNavigate(Section.SPONSORS)}
                  className="bg-white text-prosperidade-red font-bold py-5 px-12 rounded-full uppercase tracking-widest text-lg hover:scale-105 transition-all shadow-xl active:scale-95"
                 >
                   Pedido de Parceria
                 </button>
                 <a 
                  href="https://www.youtube.com/@ProsperidadeFC" 
                  target="_blank" 
                  className="bg-transparent border-2 border-white text-white font-bold py-5 px-12 rounded-full uppercase tracking-widest text-lg hover:bg-white/10 transition-all active:scale-95 flex items-center justify-center gap-3"
                 >
                   Ver na TV Prospê
                 </a>
              </div>
           </div>
        </section>

      </div>
    </div>
  );
};
