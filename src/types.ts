export interface Service {
  id: string;
  name: string;
  category: 'haircuts' | 'coloring' | 'styling' | 'treatments';
  price: string;
  duration: string;
  description: string;
  image: string;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  rating: number;
  image: string;
  bio: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  relativeTime: string;
  source: 'Google' | 'User';
  isLocal?: boolean;
}

export interface Appointment {
  id: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  serviceId: string;
  serviceName: string;
  servicePrice: string;
  date: string;
  time: string;
  stylistId: string;
  stylistName: string;
  notes?: string;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}
