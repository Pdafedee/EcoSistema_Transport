import { create } from 'zustand';
import { Vehicle, User, Reservation, Category } from '../types';
import { MOCK_USER, MOCK_VEHICLES } from '../data/mockData';

interface FleetStore {
  user: User;
  vehicles: Vehicle[];
  selectedCategory: Category | 'Todos';
  searchQuery: string;
  cart: Reservation[];
  activeTab: 'home' | 'bookings' | 'loyalty' | 'profile';
  
  // Actions
  setCategory: (category: Category | 'Todos') => void;
  setSearchQuery: (query: string) => void;
  setActiveTab: (tab: 'home' | 'bookings' | 'loyalty' | 'profile') => void;
  addToCart: (reservation: Reservation) => void;
  removeFromCart: (reservationId: string) => void;
  updateUser: (user: Partial<User>) => void;
}

export const useStore = create<FleetStore>((set) => ({
  user: MOCK_USER,
  vehicles: MOCK_VEHICLES,
  selectedCategory: 'Todos',
  searchQuery: '',
  cart: [],
  activeTab: 'home',

  setCategory: (category) => set({ selectedCategory: category }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  addToCart: (reservation) => set((state) => ({ cart: [...state.cart, reservation] })),
  removeFromCart: (id) => set((state) => ({ cart: state.cart.filter(r => r.id !== id) })),
  updateUser: (userData) => set((state) => ({ user: { ...state.user, ...userData } })),
}));
