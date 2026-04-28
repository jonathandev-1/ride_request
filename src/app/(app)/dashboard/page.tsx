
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
  DollarSign,
  CheckCircle2,
  ShieldCheck,
  Timer,
  User,
  Car,
  Check,
  Clock,
  ArrowRightLeft,
  Trophy,
  Activity
} from "lucide-react";
import { useToast } from "@/frontend/hooks/use-toast";
import { cn } from "@/frontend/lib/utils";
import Image from "next/image";
import { UserService, UserProfile } from "@/frontend/services/user-service";
import { RideService, Ride } from "@/frontend/services/ride-service";
import { Card, CardContent, CardHeader, CardTitle } from "@/frontend/components/ui/card";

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

  // Estimation State
  const [estimation, setEstimation] = useState<{ distance: string; time: string; price: string } | null>(null);

  useEffect(() => {
    const profile = UserService.getProfile();
    setUser(profile);
    
    // Initial stats fetch
    RideService.getRides().then(rides => {
      const completed = rides.filter(r => r.status === 'completed');
      setCompletedCount(completed.length);
      const total = completed.reduce((acc, curr) => {
        const val = parseInt(curr.fare.replace(/[^0-9]/g, '')) || 0;
        return acc + val;
      }, 0);
      setEarnings(total);
    });

    if (profile?.role === 'rider') {
      setIsOnline(true);
    }
  }, []);

  // Update estimation when locations change
  useEffect(() => {
    if (pickup && destination && status === 'idle') {
      const dist = (Math.random() * 10 + 2).toFixed(1);
      const time = Math.round(parseFloat(dist) * 2.5);
      const price = Math.round(parseFloat(dist) * 450 + 1000);
      
      setEstimation({
        distance: `${dist} km`,
        time: `${time} mins`,
        price: `RWF ${price.toLocaleString()}`
      });
    } else {
      setEstimation(null);
    }
  }, [pickup, destination, status]);

  // Simulation Sequence
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (status === 'requesting') {
      timeout = setTimeout(() => {
        setStatus('accepted');
        toast({ title: "Driver Matched!", description: "Captain Eric has accepted your mission." });
      }, 3000);
    } else if (status === 'accepted') {
      timeout = setTimeout(() => setStatus('arriving'), 4000);
    } else if (status === 'arriving') {
      timeout = setTimeout(() => {
        setStatus('active');
        setProgress(0);
        toast({ title: "Mission Active", description: "You are now on your way to destination." });
      }, 4000);
    }
    return () => clearTimeout(timeout);
  }, [status, toast]);

  // Trip Progress Simulation & Completion Persistence
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === 'active' && progress < 100) {
      interval = setInterval(() => {
        setProgress((prev) => {
          const next = prev + Math.floor(Math.random() * 8) + 3;
          return next > 100 ? 100 : next;
        });
      }, 1500);
    } else if (status === 'active' && progress === 100) {
      setStatus('completed');
      
      // PERSIST TRIP TO HISTORY
      if (activeRide) {
        const completedRide: Ride = {
          ...activeRide,
          status: 'completed'
        };
        RideService.saveRide(completedRide);
        
        if (user?.role === 'rider') {
          const fareValue = parseInt(activeRide.fare.replace(/[^0-9]/g, '') || '0');
          setEarnings(prev => prev + fareValue);
          setCompletedCount(prev => prev + 1);
        }
      }
      
      toast({ title: "Mission Accomplished", description: "Target destination reached successfully." });
    }
    return () => clearInterval(interval);
  }, [status, progress, toast, user, activeRide]);

  // Rider Request Simulation for Drivers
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
      }, 6000);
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
    // Initial save (will be updated when completed)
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
    toast({ title: "Request Accepted", description: "Follow the signal to pickup location." });
  };

  const resetTrip = () => {
    setStatus('idle');
    setActiveRide(null);
    setPickup("");
    setDestination("");
    setProgress(0);
    setEstimation(null);
  };

  if (!user) return null;
  const isRider = user.role === 'rider';

  return (
    <div className="relative h-screen flex flex-col sm:flex-row bg-slate-950 overflow-hidden font-body">
      {/* Incoming Request Notification */}
      {isRider && incomingRequest && (
        <div className="absolute inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in zoom-in duration-300">
          <Card className="w-full max-w-md bg-slate-900 border-primary/20 shadow-2xl shadow-primary/20 rounded-[2.5rem] overflow-hidden">
            <CardHeader className="bg-primary/10 border-b border-white/5 p-8 text-center">
              <Badge className="bg-primary text-white font-black uppercase tracking-widest text-[10px] mb-4">Urgent Dispatch</Badge>
              <CardTitle className="text-3xl font-black text-white italic tracking-tighter">NEW MISSION</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-black text-white">{incomingRequest.customerName}</p>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3 text-emerald-500" /> {incomingRequest.rating} Rating
                  </p>
                </div>
                <div className="ml-auto text-right">
                  <p className="text-[10px] text-slate-500 uppercase font-black">Est. Fare</p>
                  <p className="text-lg font-black text-emerald-400 italic">{incomingRequest.fare}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                  <p className="text-xs font-bold text-slate-400 truncate">{incomingRequest.pickup}</p>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-3.5 w-3.5 text-secondary" />
                  <p className="text-xs font-bold text-slate-400 truncate">{incomingRequest.destination}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <Button variant="outline" className="h-16 rounded-2xl border-white/10 bg-white/5 text-white font-black" onClick={() => setIncomingRequest(null)}>REJECT</Button>
                <Button className="h-16 rounded-2xl bg-primary text-white font-black" onClick={handleAcceptRequest}>ACCEPT MISSION</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Map Section */}
      <div className="flex-1 relative order-2 sm:order-1 h-full min-h-[40vh] sm:min-h-full">
        <MockMap 
          pickup={activeRide?.pickup || pickup}
          destination={activeRide?.destination || destination} 
          isSystemActive={true} 
          onLocationSelect={handleLocationFromMap}
          progress={progress}
        />
        
        {/* Map Overlays */}
        <div className="absolute top-6 right-6 z-30 flex flex-col gap-3">
          {isRider && (
            <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 p-4 rounded-3xl flex items-center gap-4 shadow-2xl">
              <div className="flex flex-col pr-4 border-r border-white/10">
                <span className="text-[9px] font-black uppercase tracking-widest text-white/50 mb-1">Status</span>
                <span className={cn("text-xs font-bold uppercase", isOnline ? "text-emerald-400" : "text-slate-500")}>
                  {isOnline ? 'Active Scanning' : 'Terminal Locked'}
                </span>
              </div>
              <Switch checked={isOnline} onCheckedChange={setIsOnline} className="data-[state=checked]:bg-emerald-500" />
            </div>
          )}
        </div>
      </div>

      {/* Control Panel Section */}
      <div className="w-full sm:w-[500px] p-4 sm:p-6 sm:absolute sm:top-0 sm:left-0 z-20 h-fit sm:h-full order-1 sm:order-2 overflow-auto pointer-events-none">
        <div className="pointer-events-auto bg-slate-900/95 backdrop-blur-3xl sm:h-[calc(100vh-3rem)] sm:my-6 rounded-[3rem] shadow-2xl border border-white/10 flex flex-col overflow-hidden text-white">
          <div className="p-8 sm:p-10 flex flex-col h-full">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-primary p-2.5 rounded-xl">
                  <Zap className="h-5 w-5 fill-current text-white" />
                </div>
                <h1 className="text-xl font-black italic uppercase tracking-tighter">VOYAGE<span className="text-primary">.{user.role}</span></h1>
              </div>
              <Badge variant="outline" className="border-white/20 text-emerald-400 gap-1.5 px-3 py-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live Terminal
              </Badge>
            </div>

            {status === 'idle' ? (
              <div className="space-y-6">
                {isRider ? (
                  <div className="space-y-6">
                    {/* Driver Earnings & Stats Card */}
                    <Card className="bg-primary/10 border-primary/20 rounded-[2.5rem] overflow-hidden">
                      <CardContent className="p-8">
                        <div className="flex items-center justify-between mb-8">
                           <div className="bg-primary/20 p-3 rounded-2xl">
                              <Trophy className="h-6 w-6 text-primary" />
                           </div>
                           <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Today's Performance</span>
                        </div>
                        <div className="grid grid-cols-2 gap-8">
                          <div>
                            <p className="text-[10px] font-black text-slate-500 uppercase mb-2">Total Earnings</p>
                            <p className="text-3xl font-black text-white italic tracking-tighter">RWF {earnings.toLocaleString()}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] font-black text-slate-500 uppercase mb-2">Completed Missions</p>
                            <p className="text-3xl font-black text-secondary italic tracking-tighter">{completedCount}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="py-12 text-center space-y-6">
                      <div className={cn(
                        "w-24 h-24 rounded-full border-4 flex items-center justify-center mx-auto transition-all duration-700",
                        isOnline ? "border-emerald-500/20 bg-emerald-500/5" : "border-slate-800 bg-slate-900"
                      )}>
                        <Activity className={cn("h-10 w-10", isOnline ? "text-emerald-500 animate-pulse" : "text-slate-700")} />
                      </div>
                      <div className="space-y-2">
                        <h2 className="text-2xl font-black italic">{isOnline ? 'Scanning for Missions...' : 'Terminal Locked'}</h2>
                        <p className="text-sm text-slate-500 font-medium">
                          {isOnline ? 'Stay in the high-demand area to receive faster dispatches.' : 'Unlock the terminal to start receiving ride requests.'}
                        </p>
                      </div>
                      {!isOnline && <Button className="rounded-full bg-emerald-500 px-10 h-14 font-black uppercase" onClick={() => setIsOnline(true)}>GO ONLINE</Button>}
                    </div>
                  </div>
                ) : (
                  /* Passenger Request Form */
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-1">Pickup Point</Label>
                        <Input 
                          placeholder="Search pickup location..." 
                          className="h-14 bg-white/5 border-white/10 rounded-2xl pl-6 text-white font-bold"
                          value={pickup}
                          onChange={(e) => setPickup(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-1">Destination Target</Label>
                        <Input 
                          placeholder="Search destination..." 
                          className="h-14 bg-white/5 border-white/10 rounded-2xl pl-6 text-white font-bold"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                        />
                      </div>
                    </div>

                    {estimation && (
                      <Card className="bg-primary/10 border-primary/20 rounded-[2rem] overflow-hidden animate-in fade-in slide-in-from-top-4">
                        <CardContent className="p-6">
                           <div className="grid grid-cols-3 gap-4 text-center">
                             <div>
                               <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Distance</p>
                               <div className="text-sm font-black italic">{estimation.distance}</div>
                             </div>
                             <div className="border-x border-white/5">
                               <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Est. Time</p>
                               <div className="text-sm font-black italic">{estimation.time}</div>
                             </div>
                             <div>
                               <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Fare Est.</p>
                               <div className="text-sm font-black text-primary italic">{estimation.price}</div>
                             </div>
                           </div>
                        </CardContent>
                      </Card>
                    )}

                    <Button 
                      className="w-full h-16 text-lg font-black rounded-2xl bg-primary shadow-xl shadow-primary/20" 
                      onClick={handleRequestRide}
                      disabled={!pickup || !destination}
                    >
                      REQUEST MISSION <ChevronRight className="ml-2 h-5 w-5" />
                    </Button>
                  </div>
                )}
              </div>
            ) : status === 'requesting' ? (
              <div className="flex-1 flex flex-col items-center justify-center space-y-8">
                 <div className="relative w-24 h-24">
                    <Loader2 className="h-full w-full text-primary animate-spin" />
                    <Navigation className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 text-primary" />
                 </div>
                 <div className="text-center space-y-2">
                   <p className="text-xl font-black text-primary uppercase italic tracking-tighter">Locating Fleet...</p>
                   <p className="text-[9px] text-slate-500 font-black uppercase tracking-[0.3em] animate-pulse">Request Transmitting</p>
                 </div>
              </div>
            ) : (
              /* Active Trip View (Mission Control) */
              <div className="space-y-8 animate-in slide-in-from-bottom-8">
                <Card className="bg-primary/10 border-primary/20 rounded-[2rem] overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="bg-primary p-2 rounded-lg">
                          <Car className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="text-[9px] font-black uppercase text-slate-500">Mission Type</p>
                          <p className="text-lg font-black text-primary uppercase italic">
                            {status === 'accepted' && "Matched"}
                            {status === 'arriving' && "Approaching"}
                            {status === 'active' && "Mission Active"}
                            {status === 'completed' && "Success"}
                          </p>
                        </div>
                      </div>
                      <Badge className="bg-emerald-500/20 text-emerald-500 border-none font-black px-3 py-1">
                        {status === 'active' ? `${progress}%` : "SYNCED"}
                      </Badge>
                    </div>
                    
                    {/* Status Tracker */}
                    <div className="flex justify-between items-center px-2 py-2">
                      {[
                        { id: 'accepted', icon: User, label: 'Matched' },
                        { id: 'arriving', icon: Clock, label: 'Coming' },
                        { id: 'active', icon: Navigation, label: 'Transit' },
                        { id: 'completed', icon: CheckCircle2, label: 'Success' }
                      ].map((step, i, arr) => {
                        const isDone = arr.findIndex(s => s.id === status) >= i || status === 'completed';
                        return (
                          <div key={step.id} className="flex flex-col items-center gap-2 relative">
                             <div className={cn(
                               "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 border-2 z-10",
                               isDone ? "bg-primary border-primary text-white" : "bg-slate-900 border-white/10 text-slate-600"
                             )}>
                               <step.icon className="h-4 w-4" />
                             </div>
                             <span className={cn("text-[8px] font-black uppercase tracking-widest", isDone ? "text-primary" : "text-slate-600")}>{step.label}</span>
                             {i < arr.length - 1 && <div className={cn("absolute left-8 top-4 w-6 h-0.5", arr.findIndex(s => s.id === status) > i ? "bg-primary" : "bg-white/10")} />}
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Target Information Card */}
                <div className="bg-white/5 rounded-[2.5rem] p-8 border border-white/5 space-y-6">
                   <div className="flex items-center justify-between">
                     <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-2xl bg-slate-800 overflow-hidden relative">
                          <Image src={`https://picsum.photos/seed/${activeRide?.id}/100/100`} alt="Avatar" fill className="object-cover" />
                       </div>
                       <div>
                         <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">{isRider ? 'Passenger' : 'Commander'}</p>
                         <p className="text-lg font-black">{isRider ? activeRide?.customerName : (activeRide?.driverName || "Eric P.")}</p>
                       </div>
                     </div>
                     <div className="text-right">
                        <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Est. Fare</p>
                        <p className="text-xl font-black text-secondary italic">{activeRide?.fare}</p>
                     </div>
                   </div>

                   <div className="space-y-4 pt-4 border-t border-white/5">
                     <div className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                        <div>
                          <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Origins</p>
                          <p className="font-bold text-white text-sm">{activeRide?.pickup}</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4">
                        <MapPin className="h-4 w-4 text-secondary mt-1" />
                        <div>
                          <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Target Destination</p>
                          <p className="font-bold text-white text-sm">{activeRide?.destination}</p>
                        </div>
                     </div>
                   </div>

                   {status === 'active' && (
                     <div className="space-y-3 pt-4 border-t border-white/5">
                        <div className="flex justify-between text-[10px] font-black uppercase">
                          <span className="text-slate-500">Transit Progress</span>
                          <span className="text-primary">{progress}%</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
                        </div>
                     </div>
                   )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-14 rounded-2xl border-white/10 bg-white/5 text-white font-black">
                    <ShieldCheck className="mr-2 h-4 w-4 text-emerald-500" /> SOS HELP
                  </Button>
                  <Button 
                    className={cn(
                      "h-14 rounded-2xl font-black uppercase tracking-widest",
                      status === 'completed' ? "bg-emerald-500 hover:bg-emerald-600" : "bg-slate-700 opacity-50 cursor-not-allowed"
                    )} 
                    onClick={status === 'completed' ? resetTrip : undefined}
                    disabled={status !== 'completed'}
                  >
                    COMPLETE MISSION
                  </Button>
                </div>
              </div>
            )}
            
            <div className="mt-auto pt-8 text-center">
               <p className="text-[9px] text-slate-600 font-black uppercase tracking-[0.4em]">Voyage Encryption Protocol v2.5</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
