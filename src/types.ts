export type City = 'Piura' | 'Trujillo' | 'Chiclayo' | 'Cajamarca' | 'Tumbes' | 'Tarapoto' | 'All';

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Trámites' | 'Salud' | 'Trabajo' | 'Clima' | 'Economía' | 'General';
  city: City;
  imageUrl: string;
  publishedAt: string;
  author: string;
  readTime: string;
  views: number;
  featured?: boolean;
}

export interface TramiteItem {
  id: string;
  title: string;
  description: string;
  category: 'Documentos' | 'Transporte' | 'Salud' | 'Municipalidad' | 'Negocios';
  city: City;
  duration: string;
  price: string;
  requirements: string[];
  steps: {
    number: number;
    title: string;
    description: string;
    isOnline?: boolean;
  }[];
  officialUrl?: string;
  contactNumber?: string;
}

export interface HealthCenter {
  id: string;
  name: string;
  type: 'Hospital' | 'Clínica' | 'Centro de Salud' | 'Farmacia';
  city: City;
  address: string;
  phone: string;
  schedule: string;
  isEmergency24h: boolean;
  onDutyThisWeek?: boolean; // For "farmacias de turno"
  mapsLink: string;
}

export interface JobItem {
  id: string;
  title: string;
  company: string;
  city: City;
  salary: string;
  type: 'Full-time' | 'Part-time' | 'Remoto' | 'Híbrido' | 'Temporal';
  experience: string;
  description: string;
  postedAt: string;
  requirements: string[];
  benefitList: string[];
  contactEmail: string;
}

export interface BusinessItem {
  id: string;
  name: string;
  category: 'Restaurante' | 'Turismo' | 'Servicios' | 'Comercio' | 'Tecnología';
  city: City;
  rating: number;
  reviewCount: number;
  description: string;
  phone: string;
  address: string;
  featured?: boolean;
  imageUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}
