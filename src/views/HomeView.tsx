import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { MOCK_VEHICLES, CATEGORIES } from '../data/mockData';
import { VehicleCard } from '../components/VehicleCard';
import { Input } from '../components/ui/input';
import { Search, SlidersHorizontal, Car, Truck, Bus, Bike } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { cn } from '@/lib/utils';

export function HomeView() {
  const { selectedCategory, setCategory, searchQuery, setSearchQuery } = useStore();
  
  const filteredVehicles = MOCK_VEHICLES.filter(v => {
    const matchesCategory = selectedCategory === 'Todos' || v.category === selectedCategory;
    const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         v.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const popularVehicles = MOCK_VEHICLES.filter(v => v.popular);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-brand-navy p-8 md:p-12 text-white">
        <div className="relative z-10 max-w-2xl space-y-4">
          <Badge className="bg-brand-orange text-white border-none hover:bg-brand-orange">Oferta de Verano -30%</Badge>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
            Muévete con libertad. <br />
            <span className="text-brand-orange">Toda la flota</span> en un click.
          </h1>
          <p className="text-slate-300 text-sm md:text-base max-w-lg">
            Desde scooters urbanos hasta camiones de carga pesada. Alquiler profesional con asistencia 24/7.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input 
                placeholder="Buscar vehículo, marca o categoría..." 
                className="bg-white/10 border-white/20 pl-10 h-11 text-white placeholder:text-slate-500 focus-visible:ring-brand-orange"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button className="bg-brand-orange hover:bg-brand-orange-hover h-11 px-8 font-semibold">
              Explorar Flota
            </Button>
          </div>
        </div>
        
        {/* Background Decorative element */}
        <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-10 hidden lg:block">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-full w-full object-cover">
            <path fill="#f97316" d="M44.7,-76.4C58.3,-69.2,70.1,-58.4,78.2,-45.1C86.3,-31.8,90.8,-15.9,89.5,-0.7C88.2,14.4,81.3,28.8,71.8,40.1C62.4,51.5,50.5,59.8,38.1,66.8C25.6,73.7,12.8,79.2,-1.2,81.4C-15.3,83.5,-30.5,82.3,-43.8,75.8C-57.1,69.2,-68.4,57.3,-76.2,43.6C-84,30,-88.2,15,-87.3,0.5C-86.3,-14,-80.2,-28,-70.7,-39.1C-61.2,-50.2,-48.3,-58.4,-35.6,-66.2C-22.9,-74,-11.5,-81.4,2.9,-86.3C17.3,-91.2,31.1,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">Categorías</h2>
          <Button variant="ghost" size="sm" className="text-brand-orange font-semibold">Ver Todo</Button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          <button
            onClick={() => setCategory('Todos')}
            className={cn(
              "flex flex-col items-center gap-2 min-w-[80px] p-4 rounded-2xl border transition-all",
              selectedCategory === 'Todos' 
                ? "bg-brand-navy border-brand-navy text-white shadow-lg" 
                : "bg-white border-slate-100 text-slate-600 hover:border-slate-200"
            )}
          >
             <SlidersHorizontal size={24} />
             <span className="text-xs font-bold">Todos</span>
          </button>
          {CATEGORIES.map((cat) => {
            const Icon = cat.id === 'Autos' ? Car : cat.id === 'Camiones' ? Truck : cat.id === 'Omnibus' ? Bus : Bike;
            return (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id as any)}
                className={cn(
                  "flex flex-col items-center gap-2 min-w-[80px] p-4 rounded-2xl border transition-all",
                  selectedCategory === cat.id 
                    ? "bg-brand-navy border-brand-navy text-white shadow-lg" 
                    : "bg-white border-slate-100 text-slate-600 hover:border-slate-200 px-6"
                )}
              >
                <Icon size={24} />
                <span className="text-xs font-bold">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Popular Vehicles */}
      {selectedCategory === 'Todos' && !searchQuery && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800">Más Populares</h2>
            <div className="flex gap-1">
               <div className="w-2 h-2 rounded-full bg-brand-orange" />
               <div className="w-2 h-2 rounded-full bg-slate-200" />
               <div className="w-2 h-2 rounded-full bg-slate-200" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularVehicles.map(vehicle => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </section>
      )}

      {/* Main Catalog */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">
            {selectedCategory === 'Todos' ? 'Flota Disponible' : `Catálogo: ${selectedCategory}`}
          </h2>
          <span className="text-sm text-slate-500 font-medium">{filteredVehicles.length} vehículos encontrados</span>
        </div>
        
        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredVehicles.map(vehicle => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
            <p className="text-slate-400">No encontramos vehículos que coincidan con tu búsqueda.</p>
          </div>
        )}
      </section>
    </div>
  );
}
