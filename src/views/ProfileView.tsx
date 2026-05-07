import * as React from 'react';
import { useStore } from '../store/useStore';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Settings, LogOut, Bell, Shield, Clock, MapPin, ChevronRight, MessageSquare, HelpCircle, Award, CreditCard, Zap, Calendar } from 'lucide-react';
import { MOCK_VEHICLES } from '../data/mockData';
import { cn } from '@/lib/utils';

export function ProfileView() {
  const { user } = useStore();

  const history = [
    { id: 'R-892', vehicleId: 'a1', date: '12 Ene 2026', status: 'Completada', price: 170 },
    { id: 'R-451', vehicleId: 'c1', date: '04 Feb 2026', status: 'Completada', price: 240 },
    { id: 'R-220', vehicleId: 'm2', date: '20 Mar 2026', status: 'En curso', price: 130 },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center gap-6 p-8 bg-white rounded-3xl shadow-sm border border-slate-100">
        <div className="relative">
          <Avatar className="w-24 h-24 border-4 border-slate-50 shadow-lg">
             <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} />
             <AvatarFallback>CF</AvatarFallback>
          </Avatar>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-brand-orange rounded-full border-4 border-white flex items-center justify-center">
            <Award size={14} className="text-white" />
          </div>
        </div>
        <div className="text-center md:text-left flex-1 space-y-1">
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">{user.name}</h1>
            <Badge className="w-fit mx-auto md:mx-0 bg-yellow-50 text-yellow-600 border-yellow-200 hover:bg-yellow-50 uppercase text-[10px] font-bold">Miembro {user.tier}</Badge>
          </div>
          <p className="text-slate-400 text-sm font-medium">{user.email}</p>
          <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-4">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-700">{user.points}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Puntos</span>
            </div>
            <div className="w-px h-3 bg-slate-200 hidden sm:block self-center" />
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-700">14</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Alquileres</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" size="icon" className="rounded-xl h-12 w-12 border-slate-200 text-slate-400 hover:text-brand-orange">
              <Settings size={20} />
           </Button>
           <Button variant="outline" size="icon" className="rounded-xl h-12 w-12 border-slate-200 text-slate-400 hover:text-red-500">
              <LogOut size={20} />
           </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Left Column: Settings */}
        <div className="space-y-6">
          <section className="space-y-3">
             <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2">Configuración</h3>
             <div className="space-y-1">
               <ProfileNavItem icon={<Bell size={18} />} label="Notificaciones" />
               <ProfileNavItem icon={<Shield size={18} />} label="Privacidad y Seguridad" />
               <ProfileNavItem icon={<CreditCard size={18} />} label="Métodos de Pago" />
               <ProfileNavItem icon={<MapPin size={18} />} label="Direcciones de Retiro" />
             </div>
          </section>

          <section className="space-y-3">
             <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2">Soporte</h3>
             <div className="space-y-1">
               <ProfileNavItem icon={<MessageSquare size={18} />} label="Chat de Ayuda" highlight />
               <ProfileNavItem icon={<HelpCircle size={18} />} label="Preguntas Frecuentes" />
             </div>
          </section>
        </div>

        {/* Right Column: History */}
        <div className="md:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Historial Reciente</h3>
            <Button variant="link" className="text-[10px] font-black text-brand-orange tracking-widest uppercase h-auto p-0">Ver Todos</Button>
          </div>
          
          <div className="space-y-4">
            {history.map((booking) => {
              const vehicle = MOCK_VEHICLES.find(v => v.id === booking.vehicleId);
              return (
                <Card key={booking.id} className="border-none shadow-sm hover:shadow-md transition-all group overflow-hidden">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-50 shrink-0 border border-slate-100">
                        <img src={vehicle?.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-slate-800 text-sm leading-none">{vehicle?.name}</h4>
                          <span className="text-[10px] font-mono text-slate-400 tracking-tighter">{booking.id}</span>
                        </div>
                        <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          <span className="flex items-center gap-1"><Calendar size={12} /> {booking.date}</span>
                          <Badge variant="outline" className={cn(
                            "h-5 text-[9px] border-none",
                            booking.status === 'Completada' ? "bg-green-50 text-green-600" : "bg-blue-50 text-blue-600"
                          )}>
                             {booking.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                       <p className="text-sm font-black text-slate-900">${booking.price}</p>
                       <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Total</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          <Card className="bg-brand-orange p-6 border-none shadow-orange-200 shadow-lg text-white relative overflow-hidden group cursor-pointer">
             <div className="absolute right-0 top-0 p-4 opacity-20 group-hover:scale-110 transition-transform">
               <Zap size={80} strokeWidth={3} />
             </div>
             <div className="relative z-10 space-y-2">
                <h4 className="font-black text-xl leading-tight">¿Necesitas ayuda con <br />tus beneficios?</h4>
                <p className="text-xs font-bold text-white/80 max-w-[200px]">Agenda una llamada con tu asesor de cuenta exclusivo.</p>
                <div className="pt-2">
                  <Button size="sm" className="bg-white text-brand-orange hover:bg-slate-50 rounded-xl font-bold h-10 px-6">Llamar Ahora</Button>
                </div>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ProfileNavItem({ icon, label, highlight }: { icon: React.ReactNode; label: string; highlight?: boolean }) {
  return (
    <button className={cn(
      "w-full flex items-center justify-between p-3 rounded-2xl transition-all group",
      highlight ? "bg-brand-navy dark text-white shadow-lg" : "hover:bg-slate-100 text-slate-600"
    )}>
      <div className="flex items-center gap-3">
        <div className={cn(
          "h-9 w-9 rounded-xl flex items-center justify-center transition-all",
          highlight ? "bg-brand-orange text-white" : "bg-slate-50 text-slate-400 group-hover:bg-white group-hover:text-brand-orange shadow-sm"
        )}>
          {icon}
        </div>
        <span className="text-sm font-bold tracking-tight">{label}</span>
      </div>
      <ChevronRight size={16} className={highlight ? "text-slate-500" : "text-slate-300 group-hover:text-brand-orange group-hover:translate-x-1 transition-all"} />
    </button>
  );
}
