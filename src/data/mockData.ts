import { Vehicle, User } from '../types';

export const CATEGORIES: { id: string; name: string; icon: string }[] = [
  { id: 'Autos', name: 'Autos', icon: 'Car' },
  { id: 'Camiones', name: 'Carga', icon: 'Truck' },
  { id: 'Omnibus', name: 'Pasajeros', icon: 'Bus' },
  { id: 'Motos', name: 'Motos', icon: 'Bike' },
];

export const MOCK_VEHICLES: Vehicle[] = [
  // Autos
  {
    id: 'a1',
    name: 'Executive Sedan Premium',
    category: 'Autos',
    type: 'Ejecutivo',
    pricePerDay: 85,
    capacity: '5 Personas',
    transmission: 'Automático',
    fuel: 'Gasolina',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=800&auto=format&fit=crop',
    description: 'Sedán de lujo con interiores de cuero y asistencia de conducción avanzada.',
    popular: true,
    rating: 4.9,
    specs: [{ label: 'Maletero', value: '450L' }, { label: 'Motor', value: '2.0 Turbo' }]
  },
  {
    id: 'a2',
    name: 'Explorer SUV 4x4',
    category: 'Autos',
    type: 'SUV',
    pricePerDay: 75,
    capacity: '7 Personas',
    transmission: 'Automático',
    fuel: 'Diesel',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800&auto=format&fit=crop',
    description: 'Ideal para viajes familiares en todo terreno con máxima seguridad.',
    popular: true,
    rating: 4.8,
    specs: [{ label: 'Tracción', value: '4WD' }, { label: 'Techo', value: 'Panorámico' }]
  },
  // Camiones
  {
    id: 'c1',
    name: 'Transporter Furgón',
    category: 'Camiones',
    type: 'Furgoneta',
    pricePerDay: 120,
    capacity: '3.5 Toneladas',
    transmission: 'Manual',
    fuel: 'Diesel',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=800&auto=format&fit=crop',
    description: 'Capacidad de carga media para mudanzas y logística urbana.',
    rating: 4.7,
    specs: [{ label: 'Volumen', value: '12m³' }, { label: 'Puerta', value: 'Lateral' }]
  },
  {
    id: 'c2',
    name: 'Heavy Duty Flatbed',
    category: 'Camiones',
    type: 'Plataforma',
    pricePerDay: 250,
    capacity: '10 Toneladas',
    transmission: 'Manual',
    fuel: 'Diesel',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop',
    description: 'Plataforma reforzada para maquinaria pesada y materiales de construcción.',
    rating: 4.6,
    specs: [{ label: 'Longitud', value: '8m' }, { label: 'Ruedas', value: '10' }]
  },
  // Omnibus
  {
    id: 'o1',
    name: 'City Tour Bus',
    category: 'Omnibus',
    type: 'Bus Turístico',
    pricePerDay: 350,
    capacity: '30 pax',
    transmission: 'Manual',
    fuel: 'Diesel',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800&auto=format&fit=crop',
    description: 'Autobús panorámico ideal para tours urbanos y viajes de corta distancia.',
    rating: 4.5,
    specs: [{ label: 'Clima', value: 'Bi-zona' }, { label: 'Audio', value: 'PA System' }]
  },
  {
    id: 'o2',
    name: 'Executive Coach 50',
    category: 'Omnibus',
    type: 'Ejecutivo',
    pricePerDay: 580,
    capacity: '50 pax',
    transmission: 'Automático',
    fuel: 'Diesel',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=800&auto=format&fit=crop',
    description: 'Máximo confort para largas distancias con asientos reclinables 160°.',
    rating: 5.0,
    popular: true,
    specs: [{ label: 'Baño', value: 'Incluido' }, { label: 'WiFi', value: 'Alta Vel.' }]
  },
  // Motos
  {
    id: 'm1',
    name: 'Urban Scooter XE',
    category: 'Motos',
    type: 'Scooter',
    pricePerDay: 25,
    capacity: '2 Personas',
    transmission: 'Automático',
    fuel: 'Eléctrico',
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=800&auto=format&fit=crop',
    description: 'Agilidad urbana sin emisiones. Perfecta para el tráfico denso.',
    rating: 4.8,
    specs: [{ label: 'Autonomía', value: '80km' }, { label: 'Batería', value: 'Extraíble' }]
  },
  {
    id: 'm2',
    name: 'Transcontinental 650',
    category: 'Motos',
    type: 'Touring',
    pricePerDay: 65,
    capacity: '2 Personas',
    transmission: 'Manual',
    fuel: 'Gasolina',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=800&auto=format&fit=crop',
    description: 'Diseñada para el asfalto infinito. Confort y potencia en cada curva.',
    rating: 4.9,
    popular: true,
    specs: [{ label: 'Cilindrada', value: '650cc' }, { label: 'Maletas', value: 'Laterales' }]
  }
];

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Carlos Fernández',
  email: 'carlos.f@fleetrent.com',
  tier: 'Oro',
  points: 1250,
  stamps: 7
};
