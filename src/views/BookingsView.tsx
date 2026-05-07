import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { MOCK_VEHICLES } from '../data/mockData';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Trash2, Calendar, MapPin, CreditCard, ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function BookingsView() {
  const { cart, removeFromCart } = useStore();
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  const totalPrice = cart.reduce((acc, curr) => acc + curr.totalPrice, 0);

  const handleCheckout = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      setIsSuccess(true);
      // In a real app we would clear cart and save to history
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-6 text-center animate-in zoom-in duration-300">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-500">
          <Check size={48} strokeWidth={3} />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-slate-800">¡Reserva Exitosa!</h1>
          <p className="text-slate-500">Has recibido un correo con los detalles de tu alquiler.</p>
        </div>
        <Button onClick={() => window.location.reload()} className="bg-brand-navy hover:bg-slate-800 px-8 h-12 rounded-xl font-bold">
          Volver al Inicio
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Column: Cart items & Forms */}
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-4 text-xs font-black uppercase tracking-[0.2em]">
            <span className={step >= 1 ? 'text-brand-orange' : 'text-slate-300'}>01 Carrito</span>
            <ChevronRight size={14} className="text-slate-200" />
            <span className={step >= 2 ? 'text-brand-orange' : 'text-slate-300'}>02 Entrega</span>
            <ChevronRight size={14} className="text-slate-200" />
            <span className={step >= 3 ? 'text-brand-orange' : 'text-slate-300'}>03 Pago</span>
          </div>

          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Tu Reserva</h1>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-4"
              >
                {cart.length > 0 ? (
                  cart.map((item) => {
                    const vehicle = MOCK_VEHICLES.find(v => v.id === item.vehicleId);
                    if (!vehicle) return null;
                    return (
                      <Card key={item.id} className="border-none shadow-sm overflow-hidden group">
                        <CardContent className="p-0 flex flex-col sm:flex-row">
                          <div className="w-full sm:w-48 h-32 overflow-hidden">
                            <img src={vehicle.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                          </div>
                          <div className="flex-1 p-4 flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-bold text-slate-800">{vehicle.name}</h3>
                                <p className="text-xs text-slate-400">{vehicle.type} • {vehicle.category}</p>
                              </div>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="text-slate-300 hover:text-red-500"
                                onClick={() => removeFromCart(item.id)}
                              >
                                <Trash2 size={18} />
                              </Button>
                            </div>
                            <div className="flex items-center justify-between mt-4">
                              <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500 uppercase">
                                <div className="flex items-center gap-1">
                                  <Calendar size={14} className="text-brand-orange" />
                                  <span>24 May - 26 May</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className="bg-slate-100 px-1.5 py-0.5 rounded">2 días</span>
                                </div>
                              </div>
                              <span className="text-lg font-black text-slate-900">${item.totalPrice}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })
                ) : (
                  <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                    <p className="text-slate-400 font-medium">Tu carrito está vacío.</p>
                  </div>
                )}
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6 bg-white p-8 rounded-3xl shadow-sm"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Lugar de Retiro</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-orange" size={18} />
                      <input className="w-full bg-slate-50 border-none rounded-xl h-12 pl-10 text-sm font-bold focus:ring-2 ring-brand-orange" placeholder="Sede Central - Madrid" defaultValue="Sede Central - Madrid" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Lugar de Entrega</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input className="w-full bg-slate-50 border-none rounded-xl h-12 pl-10 text-sm font-bold focus:ring-2 ring-brand-orange" placeholder="Misma sede" />
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-blue-50 rounded-2xl flex gap-3 text-blue-700">
                  <Badge className="bg-blue-600 text-white border-none h-6">Info</Badge>
                  <p className="text-xs font-medium">La entrega a domicilio tiene un cargo adicional de $15. El retiro en sede es gratuito.</p>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="bg-brand-navy rounded-3xl p-8 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-20">
                    <CreditCard size={120} />
                  </div>
                  <div className="relative space-y-8">
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-10 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-lg" />
                      <span className="font-bold tracking-widest italic opacity-50">VISA</span>
                    </div>
                    <div className="space-y-4">
                      <div className="text-2xl tracking-[0.3em] font-mono">•••• •••• •••• 4242</div>
                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-[10px] uppercase font-bold opacity-40">Titular</p>
                          <p className="font-bold">CARLOS FERNANDEZ</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] uppercase font-bold opacity-40">Vence</p>
                          <p className="font-bold">12 / 28</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                   <button className="h-16 border-2 border-brand-orange rounded-2xl flex items-center justify-center bg-brand-orange/5">
                      <span className="font-bold text-brand-orange">Crédito</span>
                   </button>
                   <button className="h-16 border-2 border-slate-100 rounded-2xl flex items-center justify-center hover:border-slate-200 transition-colors">
                      <span className="font-bold text-slate-400">PayPal</span>
                   </button>
                   <button className="h-16 border-2 border-slate-100 rounded-2xl flex items-center justify-center hover:border-slate-200 transition-colors">
                      <span className="font-bold text-slate-400">Pagar Luego</span>
                   </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Order Summary */}
        <div className="w-full md:w-80 lg:w-96 shrink-0">
          <Card className="sticky top-24 border-none shadow-xl bg-white rounded-3xl overflow-hidden">
            <div className="bg-slate-50 p-6">
              <h2 className="font-black text-slate-800 uppercase tracking-widest text-xs">Resumen de Orden</h2>
            </div>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Subtotal</span>
                  <span className="text-slate-800 font-bold">${totalPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Seguro Básico</span>
                  <span className="text-slate-800 font-bold">$25</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">IVA (19%)</span>
                  <span className="text-slate-800 font-bold">${Math.round(totalPrice * 0.19)}</span>
                </div>
                {step > 1 && (
                  <div className="flex justify-between text-sm text-green-600 font-bold italic">
                    <span>Descuento Miembro Oro</span>
                    <span>-$40</span>
                  </div>
                )}
              </div>
              
              <div className="space-y-2 pt-4 border-t border-slate-50">
                <div className="relative">
                  <input className="w-full bg-slate-50 border-none rounded-xl h-10 px-4 text-xs font-bold focus:ring-1 ring-brand-orange" placeholder="CÓDIGO DE CUPÓN" />
                  <Button variant="ghost" className="absolute right-1 top-1 bottom-1 h-8 text-[10px] font-black text-brand-orange">APLICAR</Button>
                </div>
              </div>

              <div className="flex justify-between items-end pt-4 border-t border-slate-50">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total a pagar</p>
                  <p className="text-3xl font-black text-slate-900">${step > 1 ? totalPrice + 25 + Math.round(totalPrice * 0.19) - 40 : totalPrice + 25 + Math.round(totalPrice * 0.19)}</p>
                </div>
              </div>

              <Button 
                onClick={handleCheckout}
                disabled={cart.length === 0}
                className="w-full bg-brand-orange hover:bg-brand-orange-hover h-14 rounded-2xl font-black text-lg group"
              >
                {step === 3 ? 'Confirmar Reserva' : 'Siguiente Paso'}
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <p className="text-[10px] text-center text-slate-400 font-medium">Al confirmar, aceptas nuestros términos y condiciones de alquiler.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
