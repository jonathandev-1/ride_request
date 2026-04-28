
"use client";

import { useState, useEffect } from "react";
import { MockMap } from "@/frontend/components/dashboard/MockMap";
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
  ShieldCheck,
  MousePointer2,
  Timer,
  User,
  Car
} from "lucide-react";
import { useToast } from "@/frontend/hooks/use-toast";
import { cn } from "@/frontend/lib/utils";
import Image from "next/image";
import { Backend } from "@/frontend/lib/api-client";
import { UserService, UserProfile } from "@/frontend/services/user-service";

export default function DashboardPage() {
  const { toast } = useToast();
  
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isSystemActive, setIsSystemActive] = useState(true);
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [fare, setFare] = useState("");
  const [status, setStatus] = useState<'idle' | 'requesting' | 'active'>('idle');
  const [activeRide, setActiveRide] = useState<any>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setUser(UserService.getProfile());
  }, []);

  // Simulate trip progress
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === 'active' && progress < 100) {
      interval = setInterval(() => {
        setProgress((prev) => {
          const next = prev + Math.floor(Math.random() * 5) + 1;
          return next > 100 ? 100 : next;
        });
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [status, progress]);

  const handleLocationFromMap = (type: 'pickup' | 'destination', label: string) => {
    if (type === 'pickup') setPickup(label);
    else setDestination(label);
    
    toast({
      title: "Map Selected",
      description: `${type.toUpperCase()} set to: ${label}`,
    });
  };

  const handleStartTrip = async () => {
    if (!pickup || !destination) {
      toast({ 
        variant: "destructive",
        title: "Missing Details", 
        description: "Please enter pickup and destination." 
      });
      return;
    }
    
    setStatus('requesting');
    
    try {
      // Simulate API call to save ride
      const newRide = await Backend.rides.saveRide({
        pickup,
        destination,
        fare: fare ? `RWF ${Number(fare).toLocaleString()}` : "RWF 2,500",
        customerName: user?.role === 'rider' ? 'Alice Keza (Passenger)' : `${user?.firstName} ${user?.lastName}`
      });
      
      setTimeout(() => {
        setActiveRide(newRide);
        setStatus('active');
        setProgress(0);
        toast({ 
          title: user?.role === 'rider' ? "Mission Active" : "Driver Found!", 
          description: user?.role === 'rider' ? "Passenger location confirmed." : "Your driver is on the way." 
        });
      }, 2500);
      
    } catch (error) {
      toast({ 
        variant: "destructive", 
        title: "System Error", 
        description: "Failed to connect to the Dispatch Server." 
      });
      setStatus('idle');
    }
  };

  const resetTrip = () => {
    setStatus('idle');
    setActiveRide(null);
    setPickup("");
    setDestination("");
    setFare("");
    setProgress(0);
  };

  if (!user) return null;

  const isRider = user.role === 'rider';

  return (
    <div className="relative h-screen flex flex-col sm:flex-row bg-slate-950 overflow-hidden font-body">
      {/* Map View */}
      <div className="flex-1 relative order-2 sm:order-1 h-full min-h-[40vh] sm:min-h-full">
        <MockMap 
          pickup={pickup}
          destination={destination} 
          isSystemActive={isSystemActive} 
          onLocationSelect={handleLocationFromMap}
          progress={progress}
        />
        
        {/* Terminal Switch Overlay */}
        <div className="absolute top-6 right-6 z-30 pointer-events-auto">
          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 p-4 rounded-[2rem] flex items-center gap-4 shadow-2xl">
            <div className={cn(
              "p-2 rounded-full",
              isSystemActive ? "bg-emerald-500/20 text-emerald-500" : "bg-destructive/20 text-destructive"
            )}>
              <Power className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/50 leading-none">System Status</span>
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

      {/* Terminal Side Panel */}
      <div className="w-full sm:w-[500px] p-4 sm:p-6 sm:absolute sm:top-0 sm:left-0 z-20 h-fit sm:h-full order-1 sm:order-2 overflow-auto pointer-events-none">
        <div className="pointer-events-auto bg-slate-900/95 backdrop-blur-3xl sm:h-[calc(100vh-3rem)] sm:my-6 rounded-[3rem] shadow-[0_40px_80px_rgba(0,0,0,0.5)] border border-white/10 flex flex-col overflow-hidden text-white">
          <div className="p-8 sm:p-12 flex flex-col h-full">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-4">
                <div className="bg-primary p-3 rounded-2xl shadow-xl shadow-primary/40 rotate-3">
                  <Zap className="h-6 w-6 fill-current text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-black tracking-tighter italic leading-none uppercase">VOYAGE<span className="text-primary">.{user.role}</span></h1>
                  <p className="text-[10px] text-primary font-black uppercase tracking-[0.3em] mt-1">Terminal v2.5</p>
                </div>
              </div>
              <Badge variant="outline" className="border-white/20 text-emerald-400 gap-1.5 px-3 py-1 bg-emerald-500/5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live
              </Badge>
            </div>

            {!isSystemActive ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in zoom-in duration-500">
                <div className="w-24 h-24 bg-white/5 rounded-[2.5rem] flex items-center justify-center border border-white/10">
                  <XCircle className="h-10 w-10 text-destructive" />
                </div>
                <h2 className="text-2xl font-black">System Locked</h2>
                <p className="text-slate-400 text-sm max-w-[200px] mx-auto font-medium uppercase tracking-widest leading-relaxed">Activate terminal to proceed.</p>
              </div>
            ) : status === 'idle' ? (
              <div className="space-y-8 animate-in slide-in-from-left-8">
                <div className="space-y-6">
                  {/* Pickup Input */}
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-1 flex items-center justify-between">
                      <span>{isRider ? 'Passenger Location' : 'Where should I be picked up?'}</span>
                      <span className="text-primary/60 flex items-center gap-1 cursor-help"><MousePointer2 className="h-3 w-3" /> or select on map</span>
                    </Label>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 rounded-full border-2 border-primary/40 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      </div>
                      <Input 
                        placeholder={isRider ? "Search for pickup point..." : "E.g., Kigali City Tower"} 
                        className="h-16 bg-white/5 border-white/10 rounded-2xl pl-12 text-lg font-bold placeholder:text-slate-600 focus:bg-white/10 transition-all"
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Destination Input */}
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-1 flex items-center justify-between">
                      <span>{isRider ? 'Destination' : 'Where am I going?'}</span>
                      <span className="text-secondary/60 flex items-center gap-1 cursor-help"><MousePointer2 className="h-3 w-3" /> or select on map</span>
                    </Label>
                    <div className="relative group">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-secondary" />
                      <Input 
                        placeholder={isRider ? "Set destination..." : "E.g., Kigali International Airport"} 
                        className="h-16 bg-white/5 border-white/10 rounded-2xl pl-12 text-lg font-bold placeholder:text-slate-600 focus:bg-white/10 transition-all"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Fare Input (Optional or estimated) */}
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-1">
                      {isRider ? 'Estimated Fare (RWF)' : 'Willing to Pay / Estimate (RWF)'}
                    </Label>
                    <div className="relative group">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-emerald-500" />
                      <Input 
                        type="number"
                        placeholder="2500" 
                        className="h-16 bg-white/5 border-white/10 rounded-2xl pl-12 text-lg font-bold placeholder:text-slate-600 focus:bg-white/10"
                        value={fare}
                        onChange={(e) => setFare(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <Button 
                  className={cn(
                    "w-full h-20 text-xl font-black rounded-[2rem] shadow-2xl group mt-4 transition-all hover:scale-[1.02] active:scale-[0.98]",
                    isRider ? "bg-primary hover:bg-primary/90 shadow-primary/30" : "bg-secondary hover:bg-secondary/90 shadow-secondary/30"
                  )} 
                  onClick={handleStartTrip}
                >
                  {isRider ? 'START MISSION' : 'REQUEST RIDE'} <ChevronRight className="ml-2 h-6 w-6 group-hover:translate-x-2 transition-transform" />
                </Button>
              </div>
            ) : status === 'requesting' ? (
              <div className="flex-1 flex flex-col items-center justify-center space-y-8 animate-in zoom-in duration-500">
                 <div className="relative">
                   <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full animate-pulse" />
                   <div className="relative w-32 h-32 border-4 border-primary/20 rounded-full flex items-center justify-center">
                      <Loader2 className="h-20 w-20 text-primary animate-spin" />
                      <div className="absolute inset-0 border-4 border-t-secondary border-transparent rounded-full animate-[spin_3s_linear_infinite]" />
                   </div>
                 </div>
                 <div className="text-center space-y-2">
                   <p className="text-2xl font-black text-primary tracking-tighter uppercase italic">
                     {isRider ? 'Linking Satellite...' : 'Searching for Drivers...'}
                   </p>
                   <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.4em] animate-pulse">
                     Encryption Protocol Active
                   </p>
                 </div>
              </div>
            ) : (
              <div className="space-y-8 animate-in slide-in-from-bottom-12">
                <div className="bg-gradient-to-br from-primary to-indigo-900 p-8 rounded-[3rem] shadow-2xl flex items-center gap-6 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                    {isRider ? <User className="h-24 w-24" /> : <Car className="h-24 w-24" />}
                  </div>
                  <div className="relative z-10 w-20 h-20 rounded-3xl border-4 border-white/20 overflow-hidden shadow-xl">
                    <Image 
                      src={`https://picsum.photos/seed/${isRider ? 'passenger' : 'driver'}/200/200`} 
                      alt="User" 
                      fill 
                      className="object-cover"
                    />
                  </div>
                  <div className="relative z-10">
                    <p className="text-[10px] opacity-60 font-black uppercase tracking-widest mb-1">
                      {isRider ? 'Target Passenger' : 'Assigned Driver'}
                    </p>
                    <h3 className="text-2xl font-black leading-none truncate max-w-[200px]">
                      {isRider ? activeRide?.customerName : 'Alice Keza (Voyage Pro)'}
                    </h3>
                    <p className="text-sm font-bold mt-2 text-secondary flex items-center gap-2">
                      <DollarSign className="h-3 w-3" /> {activeRide?.fare}
                    </p>
                  </div>
                </div>

                <div className="bg-white/5 rounded-[2.5rem] p-8 space-y-8 border border-white/5 shadow-inner">
                   <div className="space-y-6">
                     <div className="flex items-center gap-5">
                        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                           <div className="w-2 h-2 rounded-full bg-primary" />
                        </div>
                        <div className="flex-1 overflow-hidden">
                          <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">Pickup Location</p>
                          <p className="font-bold text-lg leading-tight truncate">{activeRide?.pickup}</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-5">
                        <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center shrink-0">
                           <MapPin className="h-5 w-5 text-secondary" />
                        </div>
                        <div className="flex-1 overflow-hidden">
                          <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">Target Destination</p>
                          <p className="font-bold text-lg leading-tight truncate">{activeRide?.destination}</p>
                        </div>
                     </div>
                   </div>

                   <div className="space-y-3 pt-4 border-t border-white/5">
                     <div className="flex justify-between items-end text-[10px] font-black text-slate-500 uppercase tracking-widest">
                       <span className="flex items-center gap-2"><Timer className="h-3 w-3 text-primary" /> Mission Progress</span>
                       <span className={cn(
                         "animate-pulse font-black",
                         progress === 100 ? "text-emerald-500" : "text-primary"
                       )}>
                        {progress === 100 ? "ARRIVED" : `${progress}%`}
                       </span>
                     </div>
                     <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5">
                       <div 
                        className="h-full bg-gradient-to-r from-primary via-blue-400 to-emerald-500 rounded-full transition-all duration-1000 ease-linear shadow-[0_0_15px_rgba(40,65,189,0.5)]" 
                        style={{ width: `${progress}%` }}
                       />
                     </div>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-16 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 font-black uppercase text-[10px] tracking-widest">
                    <ShieldCheck className="mr-2 h-5 w-5 text-emerald-500" /> SOS HELP
                  </Button>
                  <Button 
                    className={cn(
                      "h-16 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl transition-all",
                      progress === 100 ? "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20" : "bg-slate-700 opacity-50 cursor-not-allowed"
                    )} 
                    onClick={progress === 100 ? resetTrip : undefined}
                    disabled={progress < 100}
                  >
                    <CheckCircle2 className="mr-2 h-5 w-5" /> {isRider ? 'COMPLETE' : 'FINISH'}
                  </Button>
                </div>
              </div>
            )}
            
            <div className="mt-auto pt-10 text-center">
               <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.4em]">Voyage Encryption Protocol v2.5</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
