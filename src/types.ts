
export interface Match {
  id: number;
  opponent: string;
  date: string;
  time: string;
  location: string;
  isHome: boolean;
  ticketPrice?: number;
  status: 'upcoming' | 'finished' | 'live';
  score?: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  image: string;
  category: 'jersey' | 'accessory' | 'ticket';
}

export interface Plan {
  id: number;
  name: string;
  price: number;
  features: string[];
  highlight?: boolean;
  discountStore: number;
  ticketPriority: number;
}

export interface Player {
  id: number;
  name: string;
  number: number;
  position: 'Goleiro' | 'Defensor' | 'Meio-Campo' | 'Atacante' | 'Técnico';
  image: string;
  nationality?: string;
  height?: string;
  age?: number;
}

export enum Section {
  HOME = 'home',
  SCHEDULE = 'schedule',
  SQUAD = 'squad',
  SPONSORS = 'sponsors',
  CONTACT = 'contact',
  HISTORY = 'history',
  LAUNCH = 'launch'
}
