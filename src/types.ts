export type Category = 'Autos' | 'Camiones' | 'Omnibus' | 'Motos';

export interface Vehicle {
  id: string;
  name: string;
  category: Category;
  type: string;
  pricePerDay: number;
  capacity: string;
  transmission: 'Manual' | 'Automático';
  fuel: 'Gasolina' | 'Diesel' | 'Eléctrico';
  image: string;
  description: string;
  specs: {
    label: string;
    value: string;
  }[];
  rating: number;
  popular?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  tier: 'Bronce' | 'Plata' | 'Oro' | 'Platino';
  points: number;
  stamps: number;
}

export interface Reservation {
  id: string;
  vehicleId: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'Pendiente' | 'Confirmada' | 'En curso' | 'Completada';
  createdAt: string;
}
