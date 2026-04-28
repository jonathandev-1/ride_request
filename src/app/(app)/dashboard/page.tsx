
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
  Car,
  Bell,
  Check,
  X
} from "lucide-react";
import { useToast } from "@/frontend/hooks/use-toast";
import { cn } from "@/frontend/lib/utils";
import Image from "next/image";
import { Backend } from "@/frontend/lib/api-client";
import { UserService, UserProfile } from "@/frontend/services/user-service";
import { RideService } from "@/frontend/services/ride-service";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/frontend/components/ui/card";

export default function DashboardPage() {
  const { toast } = useToast();
  
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isSystemActive, setIsSystemActive] = useState(true);
  const [isOnline, setIsOnline] = useState(false);
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [fare, setFare] = useState("");
  const [status, setStatus] = useState<'idle' | 'requesting' | 'pending' | 'active'>('idle');
  const [activeRide, setActiveRide] = useState<any>(null);
  const [progress, setProgress] = useState(0);
  const [incomingRequest, setIncomingRequest] = useState<any>(null);

  useEffect(() => {
    const profile = UserService.getProfile();
    setUser(profile);
    if (profile?.role === 'rider') {
      setIsOnline(true);
    }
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
      }, 5000);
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
      // Simulate passenger requesting a ride
      const newRide = {
        id: Math.random().toString(36).substr(2, 9),
        userId: user?.id || 'demo-user',
        pickup,
        destination,
        fare: fare ? `RWF ${Number(fare).toLocaleString()}` : "RWF 2,500",
        customerName: `${user?.firstName} ${user?.lastName}`,
        status: 'pending' as const,
        createdAt: new Date().toISOString()
      };
      
      await RideService.saveRide(newRide);
      
      // Simulate matching logic for passenger
      setTimeout(() => {
        setActiveRide(newRide);
        setStatus('active');
        setProgress(0);
        toast({ 
          title: "Driver Matched!", 
          description: "Driver Eric is on the way to your location." 
        });
      }, 4000);
      
    } catch (error) {
      toast({ 
        variant: "destructive", 
        title: "System Error", 
        description: "Failed to connect to the Dispatch Server." 
      });
      setStatus('idle');
    }
  };

  const handleAcceptRequest = async () => {
    if (!incomingRequest) return;
    
    const ride = {
      ...incomingRequest,
      status: 'active',
      driverId: user?.id,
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
    setFare("");
    setProgress(0);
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
              <CardDescription className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-2">Incoming Transmission</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-black text-white">{incomingRequest.customerName}</p>
                  <p className="text-[10px] text-slate-500 font-black flex items-center gap-1"><CheckCircle2 className="h-3 w-3 text-emerald-500" /> {incomingRequest.rating} Verified Passenger</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                  <div>
                    <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Pickup</p>
                    <p className="text-sm font-bold text-white">{incomingRequest.pickup}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-secondary shrink-0" />
                  <div>
                    <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Destination</p>
                    <p className="text-sm font-bold text-white">{incomingRequest.destination}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <Button 
                  variant="outline" 
                  className="h-16 rounded-2xl border-white/10 bg-white/5 text-white font-black uppercase text-[10px] tracking-widest hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20"
                  onClick={handleRejectRequest}
                >
                  <X className="mr-2 h-5 w-5" /> REJECT
                </Button>
                <Button 
                  className="h-16 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20"
                  onClick={handleAcceptRequest}
                >
                  <Check className="mr-2 h-5 w-5" /> ACCEPT
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Map View */}
      <div className="flex-1 relative order-2 sm:order-1 h-full min-h-[40vh] sm:min-h-full">
        <MockMap 
          pickup={status === 'active' ? activeRide?.pickup : pickup}
          destination={status === 'active' ? activeRide?.destination : destination} 
          isSystemActive={isSystemActive} 
          onLocationSelect={handleLocationFromMap}
          progress={progress}
        />
        
        {/* Terminal Switch Overlay */}
        <div className="absolute top-6 right-6 z-30 pointer-events-auto flex flex-col gap-3">
          {isRider && (
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 p-4 rounded-[2rem] flex items-center gap-4 shadow-2xl">
              <div className={cn(
                "p-2 rounded-full",
                isOnline ? "bg-emerald-500/20 text-emerald-500" : "bg-slate-700/20 text-slate-500"
              )}>
                <Navigation className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-white/50 leading-none">Status</span>
                <span className="text-sm font-bold text-white uppercase tracking-tight">
                  {isOnline ? 'Online' : 'Offline'}
                </span>
              </div>
              <Switch 
                checked={isOnline} 
                onCheckedChange={setIsOnline}
                className="data-[state=checked]:bg-emerald-500"
              />
            </div>
          )}
          
          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 p-4 rounded-[2rem] flex items-center gap-4 shadow-2xl">
            <div className={cn(
              "p-2 rounded-full",
              isSystemActive ? "bg-emerald-500/20 text-emerald-500" : "bg-destructive/20 text-destructive"
            )}>
              <Power className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/50 leading-none">System</span>
              <span className="text-sm font-bold text-white uppercase tracking-tight">
                {isSystemActive ? 'Online' : 'Locked'}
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
                {isRider ? (
                   <div className="flex-1 flex flex-col items-center justify-center text-center py-20 space-y-6">
                      <div className={cn(
                        "w-32 h-32 rounded-full border-4 flex items-center justify-center transition-all duration-500",
                        isOnline ? "border-emerald-500/30 bg-emerald-500/10" : "border-slate-800 bg-slate-900"
                      )}>
                        <Navigation className={cn("h-12 w-12", isOnline ? "text-emerald-500 animate-pulse" : "text-slate-700")} />
                      </div>
                      <div className="space-y-2">
                        <h2 className="text-2xl font-black italic">{isOnline ? 'Waiting for Missions' : 'System Offline'}</h2>
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest leading-relaxed">
                          {isOnline ? 'Scanning for nearby ride requests...' : 'Go online to start receiving missions.'}
                        </p>
                      </div>
                      {!isOnline && (
                        <Button className="rounded-full bg-emerald-500 hover:bg-emerald-600 px-8 h-14 font-black uppercase tracking-widest gap-2" onClick={() => setIsOnline(true)}>
                          <Power className="h-4 w-4" /> Go Online
                        </Button>
                      )}
                   </div>
                ) : (
                  <div className="space-y-6">
                    {/* Pickup Input */}
                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-1 flex items-center justify-between">
                        <span>Where should I be picked up?</span>
                        <span className="text-primary/60 flex items-center gap-1 cursor-help"><MousePointer2 className="h-3 w-3" /> or select on map</span>
                      </Label>
                      <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 rounded-full border-2 border-primary/40 flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        </div>
                        <Input 
                          placeholder="Search for pickup point..." 
                          className="h-16 bg-white/5 border-white/10 rounded-2xl pl-12 text-lg font-bold placeholder:text-slate-600 focus:bg-white/10 transition-all"
                          value={pickup}
                          onChange={(e) => setPickup(e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Destination Input */}
                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-1 flex items-center justify-between">
                        <span>Where am I going?</span>
                        <span className="text-secondary/60 flex items-center gap-1 cursor-help"><MousePointer2 className="h-3 w-3" /> or select on map</span>
                      </Label>
                      <div className="relative group">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-secondary" />
                        <Input 
                          placeholder="Set destination..." 
                          className="h-16 bg-white/5 border-white/10 rounded-2xl pl-12 text-lg font-bold placeholder:text-slate-600 focus:bg-white/10 transition-all"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                        />
                      </div>
                    </div>

                    <Button 
                      className="w-full h-20 text-xl font-black rounded-[2rem] shadow-2xl bg-primary hover:bg-primary/90 shadow-primary/30 group mt-4 transition-all hover:scale-[1.02] active:scale-[0.98]"
                      onClick={handleStartTrip}
                    >
                      REQUEST RIDE <ChevronRight className="ml-2 h-6 w-6 group-hover:translate-x-2 transition-transform" />
                    </Button>
                  </div>
                )}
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
                      {activeRide?.customerName || 'Partner'}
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
                    <CheckCircle2 className="mr-2 h-5 w-5" /> COMPLETE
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
