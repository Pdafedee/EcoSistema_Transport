import React from 'react';
import { useStore } from '../store/useStore';
import { Home, Briefcase, Award, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';

export function BottomNav() {
  const { activeTab, setActiveTab, cart } = useStore();

  const navItems = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'bookings', label: 'Reservas', icon: Briefcase },
    { id: 'loyalty', label: 'Club', icon: Award },
    { id: 'profile', label: 'Perfil', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 px-6 py-2 pb-safe md:hidden shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-between">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as any)}
            className={cn(
              "flex flex-col items-center gap-1 p-2 rounded-2xl transition-all duration-300 relative",
              activeTab === item.id 
                ? "text-brand-orange" 
                : "text-slate-400"
            )}
          >
            <div className={cn(
              "p-1.5 rounded-xl transition-all duration-300",
              activeTab === item.id ? "bg-brand-orange/10" : ""
            )}>
              <item.icon size={22} strokeWidth={activeTab === item.id ? 2.5 : 2} />
            </div>
            <span className="text-[10px] font-semibold tracking-wide uppercase">
              {item.label}
            </span>
            
            {item.id === 'bookings' && cart.length > 0 && (
              <Badge className="absolute top-1 right-1 bg-brand-orange text-white text-[10px] h-4 min-w-[16px] px-1 animate-in zoom-in">
                {cart.length}
              </Badge>
            )}

            {activeTab === item.id && (
              <motion.div 
                layoutId="navIndicator"
                className="absolute -bottom-2 w-1 h-1 bg-brand-orange rounded-full"
              />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}
