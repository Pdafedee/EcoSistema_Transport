import React, { useState } from 'react';
import { Vehicle } from '../types';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Users, Fuel, Settings, Star, ShoppingCart, Plus } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

interface VehicleCardProps {
  vehicle: Vehicle;
  key?: string | number;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const { addToCart } = useStore();
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const handleBooking = (e: React.MouseEvent) => {
    e.stopPropagation();
    const reservation = {
      id: Math.random().toString(36).substr(2, 9),
      vehicleId: vehicle.id,
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 86400000).toISOString(),
      totalPrice: vehicle.pricePerDay,
      status: 'Pendiente' as const,
      createdAt: new Date().toISOString(),
    };
    addToCart(reservation);
  };

  return (
    <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
      <DialogTrigger asChild>
        <Card className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer bg-white">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img 
              src={vehicle.image} 
              alt={vehicle.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              <Badge className="bg-white/90 text-slate-900 border-none backdrop-blur-sm px-2 py-0.5 text-[10px] font-bold">
                {vehicle.type}
              </Badge>
              {vehicle.popular && (
                <Badge className="bg-brand-orange text-white border-none px-2 py-0.5 text-[10px] font-bold shadow-lg">
                  HOT
                </Badge>
              )}
            </div>
            <div className="absolute top-3 right-3">
              <div className="bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1 shadow-sm">
                <Star size={12} className="text-yellow-500 fill-yellow-500" />
                <span className="text-[10px] font-bold text-slate-700">{vehicle.rating}</span>
              </div>
            </div>
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          
          <CardContent className="p-4 space-y-4">
            <div>
              <h3 className="font-bold text-slate-800 text-lg group-hover:text-brand-orange transition-colors">{vehicle.name}</h3>
              <p className="text-xs text-slate-400 font-medium">{vehicle.category} • {vehicle.fuel}</p>
            </div>

            <div className="flex items-center justify-between text-slate-500">
              <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-lg">
                <Users size={14} className="text-slate-400" />
                <span className="text-[11px] font-semibold">{vehicle.capacity.split(' ')[0]}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-lg">
                <Settings size={14} className="text-slate-400" />
                <span className="text-[11px] font-semibold">{vehicle.transmission.substring(0, 4)}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-lg">
                <Fuel size={14} className="text-slate-400" />
                <span className="text-[11px] font-semibold">{vehicle.fuel.substring(0, 3)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-50">
              <div>
                <span className="text-xl font-black text-slate-900">${vehicle.pricePerDay}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase ml-1">/ día</span>
              </div>
              <Button 
                size="icon"
                onClick={handleBooking}
                className="rounded-xl bg-brand-navy hover:bg-brand-orange text-white h-10 w-10 transition-all duration-300"
              >
                <Plus size={20} />
              </Button>
            </div>
          </CardContent>
        </Card>
      </DialogTrigger>
      
      <DialogContent className="max-w-4xl p-0 overflow-hidden rounded-3xl border-none">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-square md:aspect-auto">
            <img 
              src={vehicle.image} 
              alt={vehicle.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Gallery placeholder icons */}
            <div className="absolute bottom-4 left-4 right-4 flex gap-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-12 h-12 rounded-lg border-2 border-white/40 overflow-hidden bg-slate-800/40 backdrop-blur-sm cursor-pointer hover:border-brand-orange">
                  <img src={vehicle.image} alt="gallery" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>
          <div className="p-8 space-y-6 overflow-y-auto max-h-[80vh] md:max-h-none">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge className="bg-brand-orange/10 text-brand-orange border-none uppercase text-[10px] tracking-widest">{vehicle.category}</Badge>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star size={14} fill="currentColor" />
                  <span className="text-xs font-bold text-slate-700">{vehicle.rating} (42 reseñas)</span>
                </div>
              </div>
              <DialogTitle className="text-3xl font-black tracking-tight text-slate-900">{vehicle.name}</DialogTitle>
              <p className="text-slate-500 text-sm leading-relaxed">{vehicle.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {vehicle.specs.map((spec, i) => (
                <div key={i} className="p-4 bg-slate-50 rounded-2xl flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">{spec.label}</span>
                  <span className="text-sm font-bold text-slate-800">{spec.value}</span>
                </div>
              ))}
              <div className="p-4 bg-slate-50 rounded-2xl flex flex-col gap-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Motorización</span>
                <span className="text-sm font-bold text-slate-800">{vehicle.fuel}</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl flex flex-col gap-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Tracción</span>
                <span className="text-sm font-bold text-slate-800">{vehicle.transmission}</span>
              </div>
            </div>

            <div className="p-6 bg-brand-navy rounded-3xl text-white space-y-4">
               <div className="flex justify-between items-end">
                 <div>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">A partir de</p>
                   <div className="flex items-baseline gap-1">
                     <span className="text-3xl font-black">${vehicle.pricePerDay}</span>
                     <span className="text-xs font-medium text-slate-400">/día</span>
                   </div>
                 </div>
                 <Badge className="bg-green-500/20 text-green-400 border-none mb-1">Disponible ahora</Badge>
               </div>
               <Button 
                onClick={handleBooking}
                className="w-full bg-brand-orange hover:bg-brand-orange-hover h-14 rounded-2xl font-bold text-lg"
               >
                 Reservar Vehículo
               </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
