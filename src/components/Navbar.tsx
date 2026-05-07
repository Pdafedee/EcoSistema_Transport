import React from 'react';
import { useStore } from '../store/useStore';
import { Button } from './ui/button';
import { Car, Briefcase, Award, User, ShoppingCart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from './ui/badge';

export function Navbar() {
  const { activeTab, setActiveTab, cart } = useStore();

  const navItems = [
    { id: 'home', label: 'Inicio', icon: Car },
    { id: 'bookings', label: 'Reservas', icon: Briefcase },
    { id: 'loyalty', label: 'Fidelidad', icon: Award },
    { id: 'profile', label: 'Mi Perfil', icon: User },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-brand-navy text-white shadow-md hidden md:block">
      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setActiveTab('home')}
        >
          <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center">
            <Car size={24} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">Fleet<span className="text-brand-orange">Rent</span></span>
        </div>

        <div className="flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                activeTab === item.id 
                  ? "bg-white/10 text-brand-orange" 
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon size={18} />
              {item.label}
              {item.id === 'bookings' && cart.length > 0 && (
                <Badge className="ml-1 bg-brand-orange hover:bg-brand-orange text-white h-5 min-w-[20px] px-1 flex items-center justify-center">
                  {cart.length}
                </Badge>
              )}
            </button>
          ))}
          
          <div className="h-6 w-px bg-slate-700 mx-2" />
          
          <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-white/5 relative">
            <ShoppingCart size={20} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-orange rounded-full text-[10px] flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
          </Button>
        </div>
      </div>
    </nav>
  );
}
