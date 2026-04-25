export interface ServiceProvider {
  id: string;
  name: string;
  category: ServiceCategory;
  address: string;
  city: string;
  municipality: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  description: string;
  rating: number;
  reviewCount: number;
  isAvailable: boolean;
  isOpen24h: boolean;
  location: {
    lat: number;
    lng: number;
  };
  images: string[];
  createdAt: Date;
  updatedAt: Date;
  ownerId?: string;
}

export type ServiceCategory =
  | 'taller'
  | 'grua'
  | 'vulcanizadora'
  | 'gasolinera'
  | 'hospital'
  | 'policia'
  | 'bomberos'
  | 'otro';

export interface CategoryInfo {
  id: ServiceCategory;
  label: string;
  icon: string;
  color: string;
  bgColor: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'taller',
    label: 'Talleres',
    icon: '🔧',
    color: '#1565C0',
    bgColor: '#E3F2FD',
  },
  {
    id: 'grua',
    label: 'Grúas',
    icon: '🚛',
    color: '#E65100',
    bgColor: '#FBE9E7',
  },
  {
    id: 'vulcanizadora',
    label: 'Vulcanizadoras',
    icon: '🔄',
    color: '#2E7D32',
    bgColor: '#E8F5E9',
  },
  {
    id: 'gasolinera',
    label: 'Gasolineras',
    icon: '⛽',
    color: '#F57F17',
    bgColor: '#FFFDE7',
  },
  {
    id: 'hospital',
    label: 'Hospitales',
    icon: '🏥',
    color: '#C62828',
    bgColor: '#FFEBEE',
  },
  {
    id: 'policia',
    label: 'Policía',
    icon: '🚔',
    color: '#1A237E',
    bgColor: '#E8EAF6',
  },
  {
    id: 'bomberos',
    label: 'Bomberos',
    icon: '🚒',
    color: '#B71C1C',
    bgColor: '#FFEBEE',
  },
  {
    id: 'otro',
    label: 'Otros',
    icon: '🔍',
    color: '#37474F',
    bgColor: '#ECEFF1',
  },
];

export interface UserProfile {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  phone?: string;
  city?: string;
  municipality?: string;
  createdAt: Date;
}

export interface Review {
  id: string;
  serviceId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface EmergencyContact {
  name: string;
  phone: string;
  type: ServiceCategory;
}

export interface LocationState {
  lat: number;
  lng: number;
  city: string;
  municipality: string;
  accuracy: number;
}
