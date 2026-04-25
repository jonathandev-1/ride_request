
"use client";

import { useState, useEffect } from "react";
import { MockMap } from "@/components/dashboard/MockMap";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, CreditCard, ChevronRight, Car, User, Sparkles, MessageSquare, ShieldCheck, Zap, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import Image from "next/image";

const rideOptions = [
  { id: 'standard', name: 'Standard', price: '$12.50', time: '4 min', icon: Car, color: 'bg-primary' },
  { id: 'premium', name: 'Premium', price: '$22.00', time: '6 min', icon: Sparkles, color: 'bg-indigo-600' },
  { id: 'pool', name: 'Pool', price: '$8.20', time: '12 min', icon: User, color: 'bg-emerald-500' },
];

export default function DashboardPage() {
  const { toast } = useToast();
  
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [step, setStep] = useState(1);
  const [selectedRide, setSelectedRide] = useState(rideOptions[0]);
  const [activeRide, setActiveRide] = useState<any>(null);
  const [requesting, setRequesting] = useState(false);

  const handleRequestRide = () => {
    if (!pickup || !destination) {
      toast({ title: "Details Required", description: "Please enter both pickup and destination." });
      return;
    }
    setRequesting(true);
    setTimeout(() => {
      setRequesting(false);
      setStep(2);
    }, 1200);
  };

  const handleConfirmRide = () => {
    const newRide = {
      id: Math.random().toString(36).substr(2, 9),
      pickup,
      destination,
      status: 'completed', // For the sake of this prototype, we'll auto-complete it later
      fare: selectedRide.price,
      rideType: selectedRide.name,
      driverName: "Eric Munyaneza",
      carModel: "Black Tesla Model S",
      rating: "4.98",
      createdAt: new Date().toISOString()
    };
    
    // Save to local storage for History page
    const existingRides = JSON.parse(localStorage.getItem('voyage_rides') || '[]');
    localStorage.setItem('voyage_rides', JSON.stringify([newRide, ...existingRides]));

    setActiveRide(newRide);
    toast({ title: "Ride Confirmed", description: "Your driver is heading your way." });
    setStep(3);

    setTimeout(() => {
      setActiveRide((prev: any) => ({ ...prev, status: 'arrived' }));
      toast({ title: "Driver Arrived", description: "Eric has reached your location." });
    }, 4000);
  };

  const reset = () => {
    setStep(1);
    setPickup("");
    setDestination("");
    setActiveRide(null);
  };

  return (
    <div className="relative h-screen flex flex-col sm:flex-row bg-[#f1f5f9] overflow-hidden">
      <div className="flex-1 relative order-2 sm:order-1 h-full min-h-[40vh] sm:min-h-full">
        <MockMap />
      </div>

      <div className="w-full sm:w-[440px] p-4 sm:p-6 sm:absolute sm:top-0 sm:left-0 z-20 h-fit sm:h-full order-1 sm:order-2 overflow-auto pointer-events-none">
        <div className="pointer-events-auto bg-white/95 backdrop-blur-2xl sm:h-[calc(100vh-3rem)] sm:my-6 rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.12)] border border-white/40 flex flex-col overflow-hidden">
          
          <div className="p-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-primary p-3 rounded-[1.25rem] text-white shadow-xl shadow-primary/20">
                  <Zap className="h-6 w-6 fill-current" />
                </div>
                <div>
                  <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none">Voyage</h1>
                  <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em] mt-1">Premium Mobility</p>
                </div>
              </div>
              <div className="bg-slate-100 p-2 rounded-full">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
              </div>
            </div>

            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-left-6 duration-700">
                <div className="space-y-6 relative mb-8">
                  <div className="absolute left-7 top-14 bottom-14 w-[1px] bg-slate-200 z-0" />
                  
                  <div className="flex items-center gap-5 relative z-10 group">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0 border-2 border-slate-100 group-focus-within:border-secondary transition-all">
                      <div className="w-3.5 h-3.5 rounded-full bg-secondary shadow-[0_0_10px_#47B5EB]" />
                    </div>
                    <div className="flex-1">
                      <Label className="text-[10px] uppercase font-black text-slate-400 tracking-widest ml-1">Pickup Point</Label>
                      <Input 
                        placeholder="Current Location" 
                        className="h-14 bg-transparent border-none text-lg font-bold placeholder:text-slate-300 focus-visible:ring-0 px-1"
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-5 relative z-10 group">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0 border-2 border-slate-100 group-focus-within:border-primary transition-all">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <Label className="text-[10px] uppercase font-black text-slate-400 tracking-widest ml-1">Your Destination</Label>
                      <Input 
                        placeholder="Where to?" 
                        className="h-14 bg-transparent border-none text-lg font-bold placeholder:text-slate-300 focus-visible:ring-0 px-1"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <Button 
                  className="w-full h-16 text-lg font-black shadow-2xl shadow-primary/30 rounded-3xl gap-3" 
                  onClick={handleRequestRide}
                  disabled={requesting}
                >
                  {requesting ? <Loader2 className="h-6 w-6 animate-spin" /> : "Find Available Rides"}
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-right-6 duration-700 space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black text-slate-900">Choose Service</h3>
                  <Badge variant="secondary" className="rounded-lg">Fastest Nearby</Badge>
                </div>
                <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                  {rideOptions.map((option) => (
                    <div 
                      key={option.id}
                      onClick={() => setSelectedRide(option)}
                      className={cn(
                        "flex items-center gap-5 p-5 rounded-[2rem] cursor-pointer border-2 transition-all duration-300",
                        selectedRide.id === option.id 
                          ? "border-primary bg-primary/5 shadow-2xl scale-[1.03]" 
                          : "border-transparent bg-slate-50 hover:bg-slate-100"
                      )}
                    >
                      <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-xl", option.color)}>
                        <option.icon className="h-8 w-8" />
                      </div>
                      <div className="flex-1">
                        <div className="font-black text-lg text-slate-900">{option.name}</div>
                        <div className="text-xs text-slate-400 flex items-center gap-1.5 font-bold">
                          <Clock className="h-3.5 w-3.5" /> {option.time} wait
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-black text-primary tracking-tight">{option.price}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-4 pt-4">
                  <Button variant="outline" className="h-16 w-16 rounded-3xl bg-slate-50 border-slate-100" onClick={() => setStep(1)}>
                    <ChevronRight className="h-7 w-7 rotate-180" />
                  </Button>
                  <Button className="flex-1 h-16 text-lg font-black rounded-3xl shadow-2xl shadow-primary/30" onClick={handleConfirmRide}>
                    Confirm {selectedRide.name}
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-in fade-in slide-in-from-bottom-10 duration-700 space-y-8">
                <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/40 transition-all" />
                  
                  <div className="flex items-center gap-6 relative z-10">
                    <div className="relative">
                      <Image 
                        src="https://picsum.photos/seed/driver8/150/150" 
                        alt="Driver" 
                        width={90} 
                        height={90} 
                        className="rounded-3xl border-4 border-white/10 shadow-2xl"
                      />
                      <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-black text-[10px] font-black px-2.5 py-1 rounded-full shadow-lg border-2 border-slate-900">
                        ★ {activeRide?.rating}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="text-[10px] opacity-60 font-black uppercase tracking-widest mb-2">Driver Incoming</div>
                      <div className="text-2xl font-black leading-none mb-2">{activeRide?.driverName}</div>
                      <div className="text-sm opacity-80 font-bold bg-white/10 w-fit px-3 py-1 rounded-lg">
                        {activeRide?.carModel}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between px-2">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-sm font-black text-slate-900 uppercase tracking-widest">
                        {activeRide?.status === 'arrived' ? 'DRIVER AT PICKUP' : 'ON THE WAY'}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-slate-400">Arriving in 2 mins</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="h-16 rounded-3xl gap-3 font-black border-slate-200 hover:bg-slate-50 transition-all">
                      <MessageSquare className="h-5 w-5" /> Chat
                    </Button>
                    <Button variant="outline" className="h-16 rounded-3xl gap-3 font-black border-slate-200 hover:bg-slate-50 transition-all">
                      <CreditCard className="h-5 w-5" /> Safety
                    </Button>
                  </div>

                  <Button variant="ghost" className="w-full text-slate-400 font-bold h-12 hover:text-destructive transition-colors" onClick={reset}>
                    Cancel Request
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-auto p-8 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                 <CreditCard className="h-5 w-5 text-slate-400" />
               </div>
               <div>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Payment</p>
                 <p className="text-sm font-bold text-slate-900">Visa •••• 4242</p>
               </div>
            </div>
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
