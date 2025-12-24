
import { Match, Product, Plan, Player } from './types';

export const TEAM_LOGO_URL = "https://files.catbox.moe/91axjx.jpg";

// Helper para carregar arquivos do /public respeitando o `base` do Vite
export const asset = (path: string) => {
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${path.replace(/^\/+/, '')}`;
};

export const ALLAN_FERREIRA_LOGO_URL = asset('assets/allan-ferreira-deputado.jpeg');

export const UPCOMING_MATCHES: Match[] = [
  {
    id: 1,
    opponent: "Brasileiro A3 (Estreia)",
    date: "2026-03-21",
    time: "15:00",
    location: "Estádio em Vargem Alta",
    isHome: true,
    ticketPrice: 0,
    status: 'upcoming'
  },
  {
    id: 2,
    opponent: "Copa do Brasil (1ª Fase)",
    date: "2026-04-22",
    time: "19:00",
    location: "A Definir",
    isHome: false,
    status: 'upcoming'
  },
  {
    id: 3,
    opponent: "Campeonato Capixaba Feminino",
    date: "2026-08-07",
    time: "16:00",
    location: "Vargem Alta, ES",
    isHome: true,
    ticketPrice: 0,
    status: 'upcoming'
  }
];

export const MERCH_PRODUCTS: Product[] = [
  {
    id: 101,
    name: "Camisa Oficial Titular 25/26 - Masculina",
    price: 299.90,
    originalPrice: 349.90,
    rating: 5,
    image: "https://files.catbox.moe/v3037c.png",
    category: 'jersey'
  },
  {
    id: 107,
    name: "Camisa Oficial Titular 25/26 - Feminina",
    price: 299.90,
    originalPrice: 349.90,
    rating: 5,
    image: "https://files.catbox.moe/v3037c.png",
    category: 'jersey'
  },
  {
    id: 103,
    name: "Boné Oficial Aba Reta 2026",
    price: 89.90,
    originalPrice: 119.90,
    rating: 5,
    image: "https://files.catbox.moe/nk7amk.jpg",
    category: 'accessory'
  },
  {
    id: 108,
    name: "Boné Casual Snapback - Edição Especial",
    price: 99.90,
    originalPrice: 129.90,
    rating: 5,
    image: "https://files.catbox.moe/g9842c.jpg",
    category: 'accessory'
  },
  {
    id: 106,
    name: "Copo Oficial - Vermelho",
    price: 29.90,
    rating: 5,
    image: "https://files.catbox.moe/3y281b.png",
    category: 'accessory'
  },
  {
    id: 109,
    name: "Copo Oficial - Preto",
    price: 29.90,
    rating: 5,
    image: "https://files.catbox.moe/kcel8l.png",
    category: 'accessory'
  }
];

export const MEMBERSHIP_PLANS: Plan[] = [
  {
    id: 1,
    name: "Plano Raiz",
    price: 19.90,
    discountStore: 5,
    ticketPriority: 4,
    features: [
      "Carteirinha Digital",
      "Prioridade 4 na compra de ingressos",
      "5% de desconto na loja oficial",
      "Participação em sorteios mensais"
    ]
  },
  {
    id: 2,
    name: "Plano Guerreiro",
    price: 49.90,
    discountStore: 10,
    ticketPriority: 3,
    highlight: true,
    features: [
      "Carteirinha Digital + Física",
      "Prioridade 3 na compra de ingressos",
      "10% de desconto na loja oficial",
      "Direito a 1 convidado com 50% desc."
    ]
  },
  {
    id: 3,
    name: "Plano Majestade",
    price: 99.90,
    discountStore: 15,
    ticketPriority: 2,
    features: [
      "Kit de Boas-vindas Exclusivo",
      "Prioridade 2 na compra de ingressos",
      "15% de desconto na loja oficial",
      "Acesso ao treino aberto mensal",
      "Nome no mural do CT"
    ]
  },
  {
    id: 4,
    name: "Plano Eterno",
    price: 199.90,
    discountStore: 20,
    ticketPriority: 1,
    features: [
      "Camisa Oficial da Temporada (1x/ano)",
      "Prioridade MÁXIMA em ingressos",
      "20% de desconto na loja oficial",
      "Acesso ao Camarote Prosperidade",
      "Experiência 'Dia de Jogo' (Bastidores)"
    ]
  }
];

export const SQUAD_PLAYERS: Player[] = [
  { id: 1, name: "Ação de Campo", number: 10, position: "Atacante", image: "https://files.catbox.moe/030j7b.jpg" },
  { id: 2, name: "Treinamento Técnico", number: 1, position: "Goleiro", image: "https://files.catbox.moe/fbjv3r.jpg" },
  { id: 3, name: "Festa da Torcida", number: 12, position: "Defensor", image: "https://files.catbox.moe/2847ov.jpg" },
  { id: 4, name: "Momento Decisivo", number: 7, position: "Meio-Campo", image: "https://files.catbox.moe/vwwfd2.jpg" },
  { id: 5, name: "União de Equipe", number: 5, position: "Atacante", image: "https://files.catbox.moe/p6d7nu.jpg" }
];
