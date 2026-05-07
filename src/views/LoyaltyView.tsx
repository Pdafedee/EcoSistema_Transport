import * as React from 'react';
import { useStore } from '../store/useStore';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Award, Zap, Gift, CheckCircle2, Star, Trophy, Crown } from 'lucide-react';
import { motion } from 'motion/react';
import { Progress } from '../components/ui/progress';
import { cn } from '@/lib/utils';

export function LoyaltyView() {
  const { user } = useStore();

  const tiers = [
    { name: 'Bronce', min: 0, icon: Award, color: 'text-slate-400', bg: 'bg-slate-100' },
    { name: 'Plata', min: 500, icon: Zap, color: 'text-slate-500', bg: 'bg-blue-50' },
    { name: 'Oro', min: 1000, icon: Crown, color: 'text-yellow-500', bg: 'bg-yellow-50' },
    { name: 'Platino', min: 2500, icon: Trophy, color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  const currentTierIndex = tiers.findIndex(t => t.name === user.tier);
  const nextTier = tiers[currentTierIndex + 1];
  const progress = nextTier ? (user.points / nextTier.min) * 100 : 100;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      {/* Tier Status */}
      <Card className="overflow-hidden border-none shadow-xl bg-brand-navy dark">
        <CardContent className="p-0">
          <div className="grid md:grid-cols-5">
            <div className="col-span-3 p-8 space-y-6">
              <div className="space-y-2">
                <Badge className="bg-brand-orange text-white border-none uppercase text-[10px] tracking-widest font-bold">Programa de Fidelidad</Badge>
                <h1 className="text-4xl font-black tracking-tight text-white">Hola, {user.name.split(' ')[0]}</h1>
                <p className="text-slate-400">Estás en el nivel <span className="font-bold text-brand-orange uppercase">{user.tier}</span>. ¡Faltan {nextTier ? nextTier.min - user.points : 0} puntos para el siguiente nivel!</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                  <span className="text-slate-500">Progreso de nivel</span>
                  <span className="text-white">{user.points} / {nextTier?.min || 'MAX'} pts</span>
                </div>
                <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-brand-orange rounded-full shadow-[0_0_12px_rgba(249,115,22,0.5)]"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-1 bg-slate-800/50 backdrop-blur-sm p-4 rounded-2xl border border-white/5">
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Puntos disponibles</p>
                  <p className="text-2xl font-black text-white">{user.points.toLocaleString()}</p>
                </div>
                <div className="flex-1 bg-slate-800/50 backdrop-blur-sm p-4 rounded-2xl border border-white/5">
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Reservas este año</p>
                  <p className="text-2xl font-black text-white">12</p>
                </div>
              </div>
            </div>
            <div className="col-span-2 bg-gradient-to-br from-brand-orange to-orange-600 flex items-center justify-center p-8">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full" />
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.3 }}
                  className="w-40 h-40 bg-white rounded-[40px] shadow-2xl flex items-center justify-center -rotate-12"
                >
                  <Crown size={80} className="text-brand-orange" />
                </motion.div>
                <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-brand-navy rounded-2xl flex items-center justify-center border-4 border-brand-orange shadow-xl rotate-12">
                   <Star size={24} className="text-brand-orange fill-brand-orange" />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stamp Card */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Tarjeta de Sellos</h2>
          <Badge variant="outline" className="text-slate-500 border-slate-200">Cada 10 reservas, 1 día GRATIS</Badge>
        </div>
        <div className="grid grid-cols-5 md:grid-cols-10 gap-3">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="aspect-square relative flex items-center justify-center">
              <div className={`w-full h-full rounded-2xl border-2 border-dashed flex items-center justify-center transition-all duration-500 ${i < user.stamps ? 'bg-brand-orange/10 border-brand-orange shadow-inner' : 'bg-white border-slate-200'}`}>
                {i < user.stamps ? (
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring" }}
                  >
                    <CheckCircle2 size={24} className="text-brand-orange" />
                  </motion.div>
                ) : (
                  <span className="text-lg font-black text-slate-200">{i + 1}</span>
                )}
              </div>
              {i === 9 && (
                <div className="absolute -top-2 -right-2">
                  <Gift size={20} className="text-brand-orange animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Rewards Grid */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Canjear Recompensas</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <RewardItem 
            title="Día Gratis - SUV" 
            points={2500} 
            icon={<Gift className="text-purple-500" />} 
            description="Canjea un día de alquiler gratuito para cualquier SUV de la flota."
          />
          <RewardItem 
            title="Upgrade Ejecutivo" 
            points={800} 
            icon={<Crown className="text-yellow-500" />} 
            description="Mejora tu reserva de Sedán a Clase Ejecutiva sin costo adicional."
          />
          <RewardItem 
            title="Seguro Premium" 
            points={1200} 
            icon={<Award className="text-blue-500" />} 
            description="Protección total 100% libre de deducible para tu próximo alquiler."
          />
          <RewardItem 
            title="Conductor Extra" 
            points={400} 
            icon={<Zap className="text-orange-500" />} 
            description="Añade un segundo conductor a tu reserva de forma gratuita."
          />
        </div>
      </section>
    </div>
  );
}

function RewardItem({ title, points, icon, description }: { title: string; points: number; icon: React.ReactNode; description: string }) {
  const { user } = useStore();
  const canAfford = user.points >= points;

  return (
    <Card className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all">
      <CardContent className="p-6 flex gap-4">
        <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <div className="flex-1 space-y-1">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-slate-800">{title}</h3>
            <Badge variant={canAfford ? 'default' : 'outline'} className={canAfford ? 'bg-brand-navy hover:bg-brand-navy' : 'text-slate-400 opacity-50'}>
              {points.toLocaleString()} pts
            </Badge>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
          <div className="pt-2">
            <Button size="sm" variant={canAfford ? 'outline' : 'ghost'} disabled={!canAfford} className="h-8 text-xs font-bold border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white">
              {canAfford ? 'Canjear' : 'Faltan puntos'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
