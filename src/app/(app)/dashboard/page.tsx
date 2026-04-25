"use client";

import { useState } from "react";
import { MockMap } from "@/frontend/components/dashboard/MockMap";
import { Card } from "@/frontend/components/ui/card";
import { Input } from "@/frontend/components/ui/input";
import { Button } from "@/frontend/components/ui/button";
import { Label } from "@/frontend/components/ui/label";
import { Badge } from "@/frontend/components/ui/badge";
import { Switch } from "@/frontend/components/ui/switch";
import { 
  MapPin, 
  ChevronRight, 
  Zap, 
  Loader2,
  Power,
  Navigation,
  DollarSign,
  CheckCircle2,
  XCircle,
  ShieldCheck
} from "lucide-react";
import { useToast } from "@/frontend/hooks/use-toast";
import { cn } from "@/frontend/lib/utils";
import Image from "next/image";
import { Backend } from "@/backend/server";

export default function DashboardPage() {
  const { toast } = useToast();
  
  const [isSystemActive, setIsSystemActive] = useState(true);
  const [destination, setDestination] = useState("");
  const [fare, setFare] = useState("");
  const [status, setStatus] = useState<'idle' | 'requesting' | 'active'>('idle');
  const [activeRide, setActiveRide] = useState<any>(null);

  const handleStartTrip = async () => {
    if (!destination || !fare) {
      toast({ 
        variant: "destructive",
        title: "Missing Details", 
        description: "Please enter destination and fare amount." 
      });
      return;
    }
    
    setStatus('requesting');
    
    try {
      // Guhamagara Backend Server JS (API Bridge)
      const newRide = await Backend.rides.saveRide({
        destination,
        fare: `RWF ${Number(fare).toLocaleString()}`,
        pickup: "Kigali Terminal",
      });
      
      setActiveRide(newRide);
      setStatus('active');
      
      toast({ title: "Mission Active", description: `Route established to ${destination}` });
    } catch (error) {
      toast({ 
        variant: "destructive", 
        title: "Connection Error", 
        description: "Failed to communicate with Voyage Server." 
      });
      setStatus('idle');
    }
  };

  const resetTrip = () => {
    setStatus('idle');
    setActiveRide(null);
    setDestination("");
    setFare("");
  };

  return (
    <div className="relative h-screen flex flex-col sm:flex-row bg-slate-950 overflow-hidden font-body">
      {/* Map View */}
      <div className="flex-1 relative order-2 sm:order-1 h-full min-h-[40vh] sm:min-h-full">
        <MockMap destination={activeRide?.destination || destination} isSystemActive={isSystemActive} />
        
        {/* System Toggle Overlay */}
        <div className="absolute top-6 right-6 z-30 pointer-events-auto">
          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 p-4 rounded-[2rem] flex items-center gap-4 shadow-2xl">
            <div className={cn(
              "p-2 rounded-full",
              isSystemActive ? "bg-emerald-500/20 text-emerald-500" : "bg-destructive/20 text-destructive"
            )}>
              <Power className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/50 leading-none">Terminal Status</span>
              <span className="text-sm font-bold text-white uppercase tracking-tight">
                {isSystemActive ? 'Online' : 'Offline'}
              </span>
            </div>
            <Switch 
              checked={isSystemActive} 
              onCheckedChange={setIsSystemActive}
              className="data-[state=checked]:bg-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Control Terminal Sidebar */}
      <div className="w-full sm:w-[460px] p-4 sm:p-6 sm:absolute sm:top-0 sm:left-0 z-20 h-fit sm:h-full order-1 sm:order-2 overflow-auto pointer-events-none">
        <div className="pointer-events-auto bg-slate-900/95 backdrop-blur-3xl sm:h-[calc(100vh-3rem)] sm:my-6 rounded-[3rem] shadow-[0_40px_80px_rgba(0,0,0,0.5)] border border-white/10 flex flex-col overflow-hidden text-white">
          <div className="p-10 flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-4">
                <div className="bg-primary p-3 rounded-2xl shadow-xl shadow-primary/40 rotate-3">
                  <Zap className="h-6 w-6 fill-current text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-black tracking-tighter italic">VOYAGE<span className="text-primary">.DRIVE</span></h1>
                  <p className="text-[10px] text-primary font-black uppercase tracking-[0.3em]">Driver Terminal v2.5</p>
                </div>
              </div>
              <Badge variant="outline" className="border-white/20 text-emerald-400 gap-1.5 px-3 py-1 bg-emerald-500/5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live
              </Badge>
            </div>

            {/* UI States */}
            {!isSystemActive ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in zoom-in duration-500">
                <div className="w-24 h-24 bg-white/5 rounded-[2.5rem] flex items-center justify-center border border-white/10">
                  <XCircle className="h-10 w-10 text-destructive" />
                </div>
                <h2 className="text-2xl font-black">System Locked</h2>
                <p className="text-slate-400 text-sm max-w-[200px] mx-auto font-medium">Please activate the system switch to access driver controls.</p>
              </div>
            ) : status === 'idle' ? (
              <div className="space-y-10 animate-in slide-in-from-left-8">
                <div className="space-y-8">
                  <div className="space-y-3">
                    <Label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-1">Destination</Label>
                    <div className="relative">
                      <Navigation className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
                      <Input 
                        placeholder="Where are you going?" 
                        className="h-16 bg-white/5 border-white/10 rounded-2xl pl-12 text-lg font-bold placeholder:text-slate-600 focus:bg-white/10 transition-all"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-1">Fare (RWF)</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
                      <Input 
                        type="number"
                        placeholder="5000" 
                        className="h-16 bg-white/5 border-white/10 rounded-2xl pl-12 text-lg font-bold placeholder:text-slate-600 focus:bg-white/10"
                        value={fare}
                        onChange={(e) => setFare(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <Button 
                  className="w-full h-20 text-xl font-black rounded-[2rem] bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/30 group" 
                  onClick={handleStartTrip}
                >
                  START MISSION <ChevronRight className="ml-2 h-6 w-6 group-hover:translate-x-2 transition-transform" />
                </Button>
              </div>
            ) : status === 'requesting' ? (
              <div className="flex-1 flex flex-col items-center justify-center space-y-6">
                 <div className="relative">
                   <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
                   <Loader2 className="h-16 w-16 text-primary animate-spin relative" />
                 </div>
                 <p className="text-lg font-bold animate-pulse text-primary tracking-tighter uppercase italic">Calibrating Route...</p>
              </div>
            ) : (
              <div className="space-y-10 animate-in slide-in-from-bottom-12">
                <div className="bg-gradient-to-br from-primary to-indigo-900 p-8 rounded-[2.5rem] shadow-2xl flex items-center gap-6 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                    <Zap className="h-20 w-20" />
                  </div>
                  <Image 
                    src="https://picsum.photos/seed/customer/200/200" 
                    alt="Customer" 
                    width={80} 
                    height={80} 
                    className="rounded-3xl border-4 border-white/20 relative z-10"
                  />
                  <div className="relative z-10">
                    <p className="text-[10px] opacity-60 font-black uppercase tracking-widest mb-1">Active Passenger</p>
                    <h3 className="text-2xl font-black leading-none">{activeRide?.customerName}</h3>
                    <p className="text-sm font-bold mt-2 text-secondary">{activeRide?.fare}</p>
                  </div>
                </div>
                <div className="bg-white/5 rounded-3xl p-6 space-y-6 border border-white/5">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                         <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-wider">Destination</p>
                        <p className="font-bold text-lg leading-tight truncate">{activeRide?.destination}</p>
                      </div>
                   </div>
                   <div className="space-y-2">
                     <div className="flex justify-between items-end text-[10px] font-black text-slate-500 uppercase">
                       <span>Voyage Status</span>
                       <span className="text-emerald-500 animate-pulse">In Transit</span>
                     </div>
                     <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-emerald-500 w-[75%] animate-pulse" />
                     </div>
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-16 rounded-[1.5rem] border-white/10 bg-white/5 hover:bg-white/10 font-bold">
                    <ShieldCheck className="mr-2 h-5 w-5 text-emerald-500" /> Panic
                  </Button>
                  <Button className="h-16 rounded-[1.5rem] bg-emerald-500 hover:bg-emerald-600 font-black" onClick={resetTrip}>
                    <CheckCircle2 className="mr-2 h-5 w-5" /> Arrived
                  </Button>
                </div>
              </div>
            )}
            
            {/* Footer */}
            <div className="mt-auto pt-10 text-center">
               <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.4em]">Encrypted Session • Kigali Hub</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
