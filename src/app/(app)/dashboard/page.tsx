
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
  ArrowRightLeft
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

  // Estimation State
  const [estimation, setEstimation] = useState<{ distance: string; time: string; price: string } | null>(null);

  useEffect(() => {
    const profile = UserService.getProfile();
    setUser(profile);
    if (profile?.role === 'rider') {
      setIsOnline(true);
    }
  }, []);

  // Update estimation when locations change
  useEffect(() => {
    if (pickup && destination && status === 'idle') {
      // Simulate estimation logic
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

  // Simulate Passenger Ride Request Sequence
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    if (status === 'requesting') {
      timeout = setTimeout(() => {
        setStatus('accepted');
        toast({ title: "Driver Matched!", description: "Driver Eric has accepted your request." });
      }, 3000);
    } else if (status === 'accepted') {
      timeout = setTimeout(() => {
        setStatus('arriving');
        toast({ title: "Driver Arriving", description: "Eric is 1 minute away from your location." });
      }, 4000);
    } else if (status === 'arriving') {
      timeout = setTimeout(() => {
        setStatus('active');
        setProgress(0);
        toast({ title: "Ride Started", description: "You are now on your way to destination." });
      }, 4000);
    }

    return () => clearTimeout(timeout);
  }, [status, toast]);

  // Simulate trip progress
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === 'active' && progress < 100) {
      interval = setInterval(() => {
        setProgress((prev) => {
          const next = prev + Math.floor(Math.random() * 5) + 2;
          return next > 100 ? 100 : next;
        });
      }, 2000);
    } else if (status === 'active' && progress === 100) {
      setStatus('completed');
      toast({ title: "Arrived!", description: "You have reached your destination." });
    }
    return () => clearInterval(interval);
  }, [status, progress, toast]);

  // Simulate Incoming Request for Drivers
  useEffect(() => {
    if (user?.role === 'rider' && isOnline && status === 'idle' && !incomingRequest) {
      const timer = setTimeout(() => {
        setIncomingRequest({
          id: Math.random().toString(36).substr(2, 9),
          customerName: "Alice Keza",
          pickup: "Kigali City Tower",
          destination: "Kigali International Airport",
          fare: "RWF 5,000",
          rating: "4.8"
        });
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [user, isOnline, status, incomingRequest]);

  const handleLocationFromMap = (type: 'pickup' | 'destination', label: string) => {
    if (type === 'pickup') setPickup(label);
    else setDestination(label);
    
    toast({
      title: "Map Selected",
      description: `${type.toUpperCase()} set to: ${label}`,
    });
  };

  const handleRequestRide = async () => {
    if (!pickup || !destination) {
      toast({ 
        variant: "destructive",
        title: "Missing Details", 
        description: "Please enter pickup and destination." 
      });
      return;
    }
    
    setStatus('requesting');
    
    const newRide: Ride = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user?.id || 'demo-user',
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
    
    toast({
      title: "Request Accepted",
      description: "Mission started. Follow the map to the pickup point.",
    });
  };

  const handleRejectRequest = () => {
    setIncomingRequest(null);
    toast({
      title: "Request Rejected",
      description: "The request has been dismissed.",
    });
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
      {/* Incoming Request Notification for Drivers */}
      {isRider && incomingRequest && (
        <div className="absolute inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in zoom-in duration-300">
          <Card className="w-full max-w-md bg-slate-900 border-primary/20 shadow-2xl shadow-primary/20 rounded-[2.5rem] overflow-hidden">
            <CardHeader className="bg-primary/10 border-b border-white/5 p-8">
              <div className="flex items-center justify-between mb-2">
                <Badge className="bg-primary text-white font-black uppercase tracking-widest text-[10px] px-3">New Mission</Badge>
                <div className="flex items-center gap-1 text-secondary font-black italic">
                   <DollarSign className="h-4 w-4" /> {incomingRequest.fare}
                </div>
              </div>
              <CardTitle className="text-2xl font-black text-white italic tracking-tighter">Ride Request Received</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-black text-white">{incomingRequest.customerName}</p>
                  <p className="text-[10px] text-slate-500 font-black flex items-center gap-1"><CheckCircle2 className="h-3 w-3 text-emerald-500" /> 4.8 Verified Passenger</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <Button variant="outline" className="h-16 rounded-2xl border-white/10 bg-white/5 text-white font-black uppercase text-[10px] tracking-widest" onClick={handleRejectRequest}>
                  REJECT
                </Button>
                <Button className="h-16 rounded-2xl bg-primary text-white font-black uppercase text-[10px] tracking-widest" onClick={handleAcceptRequest}>
                  ACCEPT
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Map View */}
      <div className="flex-1 relative order-2 sm:order-1 h-full min-h-[40vh] sm:min-h-full">
        <MockMap 
          pickup={activeRide?.pickup || pickup}
          destination={activeRide?.destination || destination} 
          isSystemActive={true} 
          onLocationSelect={handleLocationFromMap}
          progress={progress}
        />
        
        {/* Terminal HUD */}
        <div className="absolute top-6 right-6 z-30 flex flex-col gap-3">
          {isRider && (
            <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-4 rounded-3xl flex items-center gap-4 shadow-2xl">
              <Navigation className={cn("h-5 w-5", isOnline ? "text-emerald-500" : "text-slate-500")} />
              <div className="flex flex-col pr-4">
                <span className="text-[9px] font-black uppercase tracking-widest text-white/50">Status</span>
                <span className="text-sm font-bold text-white uppercase">{isOnline ? 'Online' : 'Offline'}</span>
              </div>
              <Switch checked={isOnline} onCheckedChange={setIsOnline} className="data-[state=checked]:bg-emerald-500" />
            </div>
          )}
        </div>
      </div>

      {/* Control Panel */}
      <div className="w-full sm:w-[500px] p-4 sm:p-6 sm:absolute sm:top-0 sm:left-0 z-20 h-fit sm:h-full order-1 sm:order-2 overflow-auto pointer-events-none">
        <div className="pointer-events-auto bg-slate-900/95 backdrop-blur-3xl sm:h-[calc(100vh-3rem)] sm:my-6 rounded-[3rem] shadow-2xl border border-white/10 flex flex-col overflow-hidden text-white">
          <div className="p-8 sm:p-10 flex flex-col h-full">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-primary p-2.5 rounded-xl shadow-lg shadow-primary/40">
                  <Zap className="h-5 w-5 fill-current text-white" />
                </div>
                <h1 className="text-xl font-black italic uppercase tracking-tighter">VOYAGE<span className="text-primary">.{user.role}</span></h1>
              </div>
              <Badge variant="outline" className="border-white/20 text-emerald-400 gap-1.5 px-3 py-1 bg-emerald-500/5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live
              </Badge>
            </div>

            {status === 'idle' ? (
              <div className="space-y-6">
                {isRider ? (
                   <div className="py-20 text-center space-y-6">
                      <div className="w-32 h-32 rounded-full border-4 border-slate-800 bg-slate-900 flex items-center justify-center mx-auto">
                        <Navigation className={cn("h-12 w-12", isOnline ? "text-emerald-500 animate-pulse" : "text-slate-700")} />
                      </div>
                      <h2 className="text-2xl font-black italic">{isOnline ? 'Scanning for Missions...' : 'System Locked'}</h2>
                      {!isOnline && <Button className="rounded-full bg-emerald-500 px-8 h-12 font-black uppercase" onClick={() => setIsOnline(true)}>GO ONLINE</Button>}
                   </div>
                ) : (
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-1">Pickup Location</Label>
                        <Input 
                          placeholder="Where are you?" 
                          className="h-14 bg-white/5 border-white/10 rounded-2xl pl-6 text-white font-bold placeholder:text-slate-600"
                          value={pickup}
                          onChange={(e) => setPickup(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-1">Destination</Label>
                        <Input 
                          placeholder="Where are you going?" 
                          className="h-14 bg-white/5 border-white/10 rounded-2xl pl-6 text-white font-bold placeholder:text-slate-600"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Fare Estimation Card */}
                    {estimation && (
                      <Card className="bg-primary/10 border-primary/20 rounded-[2rem] overflow-hidden animate-in fade-in slide-in-from-top-4 duration-500">
                        <CardContent className="p-6">
                           <div className="flex items-center justify-between mb-6">
                             <div className="bg-primary p-2 rounded-lg">
                               <ArrowRightLeft className="h-4 w-4 text-white" />
                             </div>
                             <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Trip Summary</span>
                           </div>
                           <div className="grid grid-cols-3 gap-4">
                             <div className="text-center">
                               <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Distance</p>
                               <div className="flex items-center justify-center gap-1 text-white font-black italic">
                                 <Navigation className="h-3 w-3 text-secondary" /> {estimation.distance}
                               </div>
                             </div>
                             <div className="text-center border-x border-white/5">
                               <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Est. Time</p>
                               <div className="flex items-center justify-center gap-1 text-white font-black italic">
                                 <Timer className="h-3 w-3 text-secondary" /> {estimation.time}
                               </div>
                             </div>
                             <div className="text-center">
                               <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Fare Est.</p>
                               <div className="flex items-center justify-center gap-1 text-primary font-black italic">
                                  {estimation.price}
                               </div>
                             </div>
                           </div>
                        </CardContent>
                      </Card>
                    )}

                    <Button 
                      className="w-full h-16 text-lg font-black rounded-2xl bg-primary hover:bg-primary/90 mt-4 group shadow-xl shadow-primary/20" 
                      onClick={handleRequestRide}
                      disabled={!pickup || !destination}
                    >
                      REQUEST RIDE <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                )}
              </div>
            ) : status === 'requesting' ? (
              <div className="flex-1 flex flex-col items-center justify-center space-y-8 animate-in zoom-in">
                 <div className="relative w-24 h-24">
                    <Loader2 className="h-full w-full text-primary animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center"><Navigation className="h-8 w-8 text-primary" /></div>
                 </div>
                 <div className="text-center space-y-2">
                   <p className="text-xl font-black text-primary tracking-tighter uppercase italic">Finding Nearest Driver...</p>
                   <p className="text-[9px] text-slate-500 font-black uppercase tracking-[0.3em] animate-pulse">Request Sent</p>
                 </div>
              </div>
            ) : (
              <div className="space-y-8 animate-in slide-in-from-bottom-8">
                {/* Status HUD */}
                <Card className="bg-primary/10 border-primary/20 rounded-[2rem] overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-primary p-2 rounded-lg">
                          <Car className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="text-[9px] font-black uppercase text-slate-500">Ride Status</p>
                          <p className="text-lg font-black text-primary uppercase italic">
                            {status === 'accepted' && "Driver Accepted"}
                            {status === 'arriving' && "Driver Coming"}
                            {status === 'active' && "Mission Active"}
                            {status === 'completed' && "Arrived"}
                          </p>
                        </div>
                      </div>
                      <Badge className="bg-emerald-500/20 text-emerald-500 border-none font-black px-3 py-1">
                        {status === 'active' ? `${progress}%` : "LIVE"}
                      </Badge>
                    </div>
                    
                    {/* Visual Progress Steps for Passenger */}
                    <div className="flex justify-between items-center px-2 py-4">
                      {[
                        { id: 'requesting', label: 'Sent', icon: Check },
                        { id: 'accepted', label: 'Accepted', icon: User },
                        { id: 'arriving', label: 'Coming', icon: Clock },
                        { id: 'active', label: 'Ride', icon: Car },
                        { id: 'completed', label: 'End', icon: CheckCircle2 }
                      ].map((step, i, arr) => {
                        const isDone = arr.findIndex(s => s.id === status) >= i || status === 'completed';
                        return (
                          <div key={step.id} className="flex flex-col items-center gap-2 relative">
                             <div className={cn(
                               "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 border-2",
                               isDone ? "bg-primary border-primary text-white" : "bg-transparent border-white/10 text-slate-600"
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

                {/* Ride Info Card */}
                <div className="bg-white/5 rounded-[2.5rem] p-8 border border-white/5 space-y-6">
                   <div className="flex items-center justify-between">
                     <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-2xl bg-slate-800 overflow-hidden relative">
                          <Image src={`https://picsum.photos/seed/${status}/100/100`} alt="Avatar" fill className="object-cover" />
                       </div>
                       <div>
                         <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Your Captain</p>
                         <p className="text-lg font-black">{activeRide?.driverName || "Eric Partner"}</p>
                       </div>
                     </div>
                     <div className="text-right">
                        <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Total Fare</p>
                        <p className="text-xl font-black text-secondary italic">{activeRide?.fare}</p>
                     </div>
                   </div>

                   <div className="space-y-4 pt-4 border-t border-white/5">
                     <div className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 shadow-[0_0_10px_rgba(40,65,189,1)]" />
                        <div>
                          <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">From</p>
                          <p className="font-bold text-white truncate max-w-[200px]">{activeRide?.pickup}</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4">
                        <MapPin className="h-4 w-4 text-secondary mt-1" />
                        <div>
                          <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">To</p>
                          <p className="font-bold text-white truncate max-w-[200px]">{activeRide?.destination}</p>
                        </div>
                     </div>
                   </div>

                   {status === 'active' && (
                     <div className="space-y-2 pt-4 border-t border-white/5">
                        <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase">
                          <span>Progress</span>
                          <span className="text-primary">{progress}%</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
                        </div>
                     </div>
                   )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-14 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 font-black uppercase text-[10px] tracking-widest">
                    <ShieldCheck className="mr-2 h-4 w-4 text-emerald-500" /> SOS HELP
                  </Button>
                  <Button 
                    className={cn(
                      "h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest",
                      status === 'completed' ? "bg-emerald-500 hover:bg-emerald-600" : "bg-slate-700 opacity-50 cursor-not-allowed"
                    )} 
                    onClick={status === 'completed' ? resetTrip : undefined}
                    disabled={status !== 'completed'}
                  >
                    <CheckCircle2 className="mr-2 h-4 w-4" /> COMPLETE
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
