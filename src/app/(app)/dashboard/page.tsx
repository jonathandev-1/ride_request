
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
  Navigation,
  CheckCircle2,
  ShieldCheck,
  Timer,
  User,
  Car,
  Clock,
  Trophy,
  Activity,
  ArrowRight
} from "lucide-react";
import { useToast } from "@/frontend/hooks/use-toast";
import { cn } from "@/frontend/lib/utils";
import Image from "next/image";
import { UserService, UserProfile } from "@/frontend/services/user-service";
import { RideService, Ride } from "@/frontend/services/ride-service";
import { Card, CardContent } from "@/frontend/components/ui/card";

export default function DashboardPage() {
  const { toast } = useToast();
  
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isOnline, setIsOnline] = useState(false);
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [status, setStatus] = useState<'idle' | 'requesting' | 'accepted' | 'arriving' | 'active' | 'completed'>('idle');
  const [activeRide, setActiveRide] = useState<Ride | null>(null);
  const [progress, setProgress] = useState(0);
  const [incomingRequest, setIncomingRequest] = useState<any>(null);
  const [earnings, setEarnings] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [estimation, setEstimation] = useState<{ distance: string; time: string; price: string } | null>(null);

  useEffect(() => {
    const profile = UserService.getProfile();
    setUser(profile);
    
    RideService.getRides().then(rides => {
      const completed = rides.filter(r => r.status === 'completed');
      setCompletedCount(completed.length);
      const total = completed.reduce((acc, curr) => {
        const val = parseInt(curr.fare.replace(/[^0-9]/g, '')) || 0;
        return acc + val;
      }, 0);
      setEarnings(total);
    });

    if (profile?.role === 'rider') setIsOnline(true);
  }, []);

  useEffect(() => {
    if (pickup && destination && status === 'idle') {
      const dist = (Math.random() * 8 + 1).toFixed(1);
      const time = Math.round(parseFloat(dist) * 3);
      const price = Math.round(parseFloat(dist) * 500 + 1200);
      
      setEstimation({
        distance: `${dist} km`,
        time: `${time} mins`,
        price: `RWF ${price.toLocaleString()}`
      });
    } else {
      setEstimation(null);
    }
  }, [pickup, destination, status]);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (status === 'requesting') {
      timeout = setTimeout(() => {
        setStatus('accepted');
        toast({ title: "MISSION ACCEPTED", description: "Captain Eric is on the move." });
      }, 3000);
    } else if (status === 'accepted') {
      timeout = setTimeout(() => setStatus('arriving'), 4000);
    } else if (status === 'arriving') {
      timeout = setTimeout(() => {
        setStatus('active');
        setProgress(0);
      }, 4000);
    }
    return () => clearTimeout(timeout);
  }, [status, toast]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === 'active' && progress < 100) {
      interval = setInterval(() => {
        setProgress((prev) => {
          const next = prev + Math.floor(Math.random() * 5) + 2;
          return next > 100 ? 100 : next;
        });
      }, 1000);
    } else if (status === 'active' && progress === 100) {
      setStatus('completed');
      if (activeRide) {
        RideService.saveRide({ ...activeRide, status: 'completed' });
        if (user?.role === 'rider') {
          const fareValue = parseInt(activeRide.fare.replace(/[^0-9]/g, '') || '0');
          setEarnings(prev => prev + fareValue);
          setCompletedCount(prev => prev + 1);
        }
      }
      toast({ title: "MISSION SUCCESS", description: "Target reached. Payment processed." });
    }
    return () => clearInterval(interval);
  }, [status, progress, toast, activeRide, user]);

  useEffect(() => {
    if (user?.role === 'rider' && isOnline && status === 'idle' && !incomingRequest) {
      const timer = setTimeout(() => {
        setIncomingRequest({
          id: Math.random().toString(36).substr(2, 9),
          customerName: "Alice Keza",
          pickup: "Kigali City Tower",
          destination: "Kigali Airport",
          fare: "RWF 6,500",
          rating: "4.9"
        });
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [user, isOnline, status, incomingRequest]);

  const handleLocationFromMap = (type: 'pickup' | 'destination', label: string) => {
    if (type === 'pickup') setPickup(label);
    else setDestination(label);
  };

  const handleRequestRide = async () => {
    if (!pickup || !destination) return;
    setStatus('requesting');
    const newRide: Ride = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user?.id || 'demo',
      pickup,
      destination,
      fare: estimation?.price || "RWF 3,500",
      customerName: `${user?.firstName} ${user?.lastName}`,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setActiveRide(newRide);
    await RideService.saveRide(newRide);
  };

  const handleAcceptRequest = async () => {
    if (!incomingRequest) return;
    const ride: Ride = {
      ...incomingRequest,
      status: 'active',
      driverId: user?.id,
      driverName: `${user?.firstName} ${user?.lastName}`,
      createdAt: new Date().toISOString()
    };
    await RideService.saveRide(ride);
    setActiveRide(ride);
    setStatus('active');
    setIncomingRequest(null);
    setProgress(0);
    toast({ title: "MISSION ACTIVE", description: "Proceed to target pickup." });
  };

  if (!user) return null;
  const isDriver = user.role === 'rider';

  return (
    <div className="relative h-screen flex flex-col sm:flex-row bg-[#020617] overflow-hidden">
      {/* Driver Mission Alert */}
      {isDriver && incomingRequest && (
        <div className="absolute inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-xl p-4 animate-in fade-in zoom-in duration-500">
          <Card className="w-full max-w-md glass-dark rounded-[3rem] overflow-hidden border-primary/30 shadow-[0_0_100px_rgba(59,130,246,0.2)]">
            <div className="p-10 space-y-8">
              <div className="flex justify-between items-center">
                <Badge className="bg-primary text-white font-black px-4 py-1">NEW MISSION</Badge>
                <p className="text-secondary font-black italic">{incomingRequest.fare}</p>
              </div>
              <div className="flex items-center gap-4 p-5 bg-white/5 rounded-3xl border border-white/5">
                <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center">
                  <User className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">{incomingRequest.customerName}</h3>
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" /> {incomingRequest.rating} Verified
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 rounded-full bg-primary mt-1 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                  <p className="text-sm font-bold text-slate-300">{incomingRequest.pickup}</p>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-secondary mt-0.5" />
                  <p className="text-sm font-bold text-slate-300">{incomingRequest.destination}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <Button variant="outline" className="h-16 rounded-2xl border-white/10 bg-white/5 text-white font-black" onClick={() => setIncomingRequest(null)}>IGNORE</Button>
                <Button className="h-16 rounded-2xl bg-primary text-white font-black shadow-2xl shadow-primary/20" onClick={handleAcceptRequest}>ACCEPT MISSION</Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Map Section */}
      <div className="flex-1 relative h-full">
        <MockMap 
          pickup={activeRide?.pickup || pickup}
          destination={activeRide?.destination || destination} 
          progress={progress}
          onLocationSelect={handleLocationFromMap}
        />
        
        {/* Map UI Elements */}
        <div className="absolute top-6 right-6 z-30 space-y-3">
          {isDriver && (
            <div className="glass-dark px-6 py-4 rounded-3xl flex items-center gap-5 shadow-2xl">
              <div className="text-right">
                <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1">Signal Status</p>
                <p className={cn("text-xs font-black uppercase", isOnline ? "text-emerald-400" : "text-slate-500")}>
                  {isOnline ? 'Online' : 'Offline'}
                </p>
              </div>
              <Switch checked={isOnline} onCheckedChange={setIsOnline} className="data-[state=checked]:bg-emerald-500" />
            </div>
          )}
        </div>
      </div>

      {/* Control Panel (Surgical Design) */}
      <div className="w-full sm:w-[480px] p-4 sm:p-6 sm:absolute sm:top-0 sm:left-0 z-20 h-fit sm:h-full pointer-events-none">
        <div className="pointer-events-auto glass-dark sm:h-[calc(100vh-3rem)] sm:my-6 rounded-[3.5rem] flex flex-col overflow-hidden text-white border-white/5 shadow-2xl">
          <div className="p-10 flex flex-col h-full space-y-10">
            {/* Logo Section */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-primary p-3 rounded-2xl shadow-xl shadow-primary/20 rotate-3">
                  <Car className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-2xl font-black italic tracking-tighter uppercase">VOYAGE<span className="text-primary">.OS</span></h1>
              </div>
              <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 gap-2 px-4 py-1.5 rounded-full font-black text-[10px] bg-emerald-500/5">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> LIVE TERMINAL
              </Badge>
            </div>

            {status === 'idle' ? (
              <div className="space-y-10">
                {isDriver ? (
                  <div className="space-y-10">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="bg-white/5 p-6 rounded-[2.5rem] border border-white/5 space-y-2">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Earnings</p>
                        <p className="text-2xl font-black italic">RWF {earnings.toLocaleString()}</p>
                      </div>
                      <div className="bg-white/5 p-6 rounded-[2.5rem] border border-white/5 space-y-2">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Missions</p>
                        <p className="text-2xl font-black italic text-secondary">{completedCount}</p>
                      </div>
                    </div>

                    <div className="py-20 text-center space-y-8">
                      <div className={cn(
                        "w-28 h-28 rounded-full border-4 flex items-center justify-center mx-auto transition-all duration-1000",
                        isOnline ? "border-emerald-500/20 bg-emerald-500/5 animate-pulse-soft" : "border-white/5 bg-white/5"
                      )}>
                        <Activity className={cn("h-12 w-12 transition-colors", isOnline ? "text-emerald-500" : "text-slate-700")} />
                      </div>
                      <div className="space-y-3">
                        <h2 className="text-3xl font-black italic">{isOnline ? 'Scanning for Requests...' : 'System Locked'}</h2>
                        <p className="text-sm text-slate-500 font-medium max-w-[240px] mx-auto">
                          {isOnline ? 'Keep the terminal active to receive high-value dispatches.' : 'You must go online to begin receiving mission requests.'}
                        </p>
                      </div>
                      {!isOnline && (
                        <Button className="rounded-full bg-emerald-500 h-16 px-12 text-white font-black uppercase shadow-2xl shadow-emerald-500/20 hover:scale-105 transition-transform" onClick={() => setIsOnline(true)}>GO ONLINE</Button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div className="space-y-5">
                      <div className="space-y-3">
                        <Label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-1">Pickup Point</Label>
                        <div className="relative group">
                          <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-primary transition-colors group-focus-within:text-white" />
                          <Input 
                            placeholder="Current Location..." 
                            className="h-16 bg-white/5 border-white/10 rounded-[1.5rem] pl-16 text-white font-bold focus:bg-white/10 transition-all border-2 focus:border-primary/50"
                            value={pickup}
                            onChange={(e) => setPickup(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <Label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-1">Target Destination</Label>
                        <div className="relative group">
                          <Navigation className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-secondary transition-colors group-focus-within:text-white" />
                          <Input 
                            placeholder="Where to?" 
                            className="h-16 bg-white/5 border-white/10 rounded-[1.5rem] pl-16 text-white font-bold focus:bg-white/10 transition-all border-2 focus:border-secondary/50"
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    {estimation && (
                      <div className="bg-primary/10 border border-primary/20 rounded-[2.5rem] p-8 space-y-6 animate-in slide-in-from-top-4 duration-500">
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Distance</p>
                            <p className="text-sm font-black italic">{estimation.distance}</p>
                          </div>
                          <div className="border-x border-white/10">
                            <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Est. Time</p>
                            <p className="text-sm font-black italic">{estimation.time}</p>
                          </div>
                          <div>
                            <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Fare Est.</p>
                            <p className="text-sm font-black text-primary italic">{estimation.price}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <Button 
                      className="w-full h-18 text-xl font-black rounded-[2rem] bg-primary shadow-2xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all" 
                      onClick={handleRequestRide}
                      disabled={!pickup || !destination}
                    >
                      REQUEST MISSION <ArrowRight className="ml-3 h-6 w-6" />
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex-1 flex flex-col space-y-10 animate-in fade-in duration-700">
                {/* Active Trip Visualizer */}
                <div className="bg-white/5 rounded-[3rem] p-10 border border-white/5 space-y-10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-6">
                    <Badge className="bg-emerald-500 text-white font-black px-4">{status.toUpperCase()}</Badge>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-3xl bg-slate-800 relative overflow-hidden border-2 border-white/10 shadow-2xl">
                      <Image src={`https://picsum.photos/seed/${activeRide?.id}/200/200`} alt="Avatar" fill className="object-cover" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] mb-1">{isDriver ? 'Passenger' : 'Assigned Captain'}</p>
                      <h3 className="text-2xl font-black italic tracking-tighter">{isDriver ? activeRide?.customerName : (activeRide?.driverName || "Eric P.")}</h3>
                      <div className="flex gap-1 mt-2">
                        {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary" />)}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6 pt-10 border-t border-white/5">
                    <div className="flex items-start gap-5">
                      <div className="w-3 h-3 rounded-full bg-primary mt-1.5 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                      <div>
                        <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1">Point Alpha (Pickup)</p>
                        <p className="font-bold text-lg leading-tight">{activeRide?.pickup}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-5">
                      <MapPin className="h-5 w-5 text-secondary mt-1" />
                      <div>
                        <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1">Target Omega (Destination)</p>
                        <p className="font-bold text-lg leading-tight">{activeRide?.destination}</p>
                      </div>
                    </div>
                  </div>

                  {status === 'active' && (
                    <div className="space-y-4 pt-10 border-t border-white/5">
                      <div className="flex justify-between items-end">
                        <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Transit Progress</p>
                        <p className="text-2xl font-black text-primary italic tracking-tighter">{progress}%</p>
                      </div>
                      <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-1">
                        <div className="h-full bg-primary rounded-full transition-all duration-700 shadow-[0_0_20px_rgba(59,130,246,0.5)]" style={{ width: `${progress}%` }} />
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-auto grid grid-cols-2 gap-5">
                  <Button variant="outline" className="h-16 rounded-[1.5rem] border-white/10 bg-white/5 text-white font-black uppercase tracking-widest hover:bg-white/10">
                    <ShieldCheck className="mr-3 h-5 w-5 text-emerald-500" /> SOS
                  </Button>
                  <Button 
                    className={cn(
                      "h-16 rounded-[1.5rem] font-black uppercase tracking-widest transition-all",
                      status === 'completed' ? "bg-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.3)]" : "bg-slate-800 opacity-50 cursor-not-allowed"
                    )} 
                    onClick={status === 'completed' ? () => window.location.reload() : undefined}
                    disabled={status !== 'completed'}
                  >
                    COMPLETE
                  </Button>
                </div>
              </div>
            )}
            
            <p className="text-center text-[9px] text-slate-600 font-black uppercase tracking-[0.5em] mt-auto">Voyage Terminal v2.9 // Encryption Active</p>
          </div>
        </div>
      </div>
    </div>
  );
}
