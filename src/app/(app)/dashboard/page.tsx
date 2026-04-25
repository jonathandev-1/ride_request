
"use client";

import { useState, useEffect } from "react";
import { MockMap } from "@/components/dashboard/MockMap";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { MapPin, Clock, CreditCard, ChevronRight, Car, User, Sparkles, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useUser, useFirestore, useCollection } from "@/firebase";
import { collection, addDoc, serverTimestamp, query, where, limit, orderBy } from "firebase/firestore";

const rideOptions = [
  { id: 'standard', name: 'Standard', price: '$12.50', time: '4 min', icon: Car, color: 'bg-primary' },
  { id: 'premium', name: 'Premium', price: '$22.00', time: '6 min', icon: Sparkles, color: 'bg-indigo-600' },
  { id: 'pool', name: 'Pool', price: '$8.20', time: '12 min', icon: User, color: 'bg-secondary' },
];

export default function DashboardPage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [step, setStep] = useState(1);
  const [selectedRide, setSelectedRide] = useState(rideOptions[0]);

  // Listen for the current user's most recent active ride
  const ridesQuery = user ? query(
    collection(db, "rides"),
    where("userId", "==", user.uid),
    where("status", "in", ["pending", "active"]),
    orderBy("createdAt", "desc"),
    limit(1)
  ) : null;

  const { data: activeRides } = useCollection(ridesQuery);
  const activeRide = activeRides?.[0];

  useEffect(() => {
    if (activeRide) {
      if (activeRide.status === 'pending') setStep(2);
      if (activeRide.status === 'active') setStep(3);
    }
  }, [activeRide]);

  const handleRequestRide = () => {
    if (!pickup || !destination) {
      toast({ title: "Details Required", description: "Please enter both pickup and destination." });
      return;
    }
    setStep(2);
  };

  const handleConfirmRide = () => {
    if (!user || !db) return;

    addDoc(collection(db, "rides"), {
      userId: user.uid,
      pickup,
      destination,
      status: 'pending',
      fare: selectedRide.price,
      rideType: selectedRide.name,
      createdAt: serverTimestamp(),
      driverName: "John Doe",
      carModel: "White Tesla Model 3"
    });

    toast({ title: "Ride Requested", description: "Searching for nearby drivers..." });
    setStep(3);
  };

  const reset = () => {
    setStep(1);
    setPickup("");
    setDestination("");
  };

  return (
    <div className="relative h-screen flex flex-col sm:flex-row bg-slate-50 overflow-hidden">
      <div className="flex-1 relative order-2 sm:order-1 h-full min-h-[40vh] sm:min-h-full">
        <MockMap />
      </div>

      <div className="w-full sm:w-[420px] bg-background/95 sm:bg-white/95 backdrop-blur-xl p-4 sm:p-6 sm:absolute sm:top-4 sm:left-4 z-20 h-fit sm:h-[calc(100vh-2rem)] order-1 sm:order-2 overflow-auto sm:rounded-3xl sm:shadow-2xl border-none">
        <Card className="border-none shadow-none bg-transparent">
          <CardHeader className="p-0 pb-6">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-xl text-white">
                <Car className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-2xl font-black text-primary tracking-tight">VoyageConnect</CardTitle>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Premium Mobility</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0 space-y-6">
            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-left-4 duration-500">
                <div className="space-y-4 relative mb-6">
                  <div className="absolute left-6 top-10 bottom-10 w-0.5 bg-muted-foreground/10 z-0" />
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0 border border-secondary/20">
                      <div className="w-3 h-3 rounded-full bg-secondary" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <Label className="text-[10px] uppercase font-black text-muted-foreground tracking-widest ml-1">Current Location</Label>
                      <Input 
                        placeholder="Pickup Point" 
                        className="h-12 bg-white/50 border-none shadow-sm focus-visible:ring-secondary text-base rounded-xl"
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <Label className="text-[10px] uppercase font-black text-muted-foreground tracking-widest ml-1">Destination</Label>
                      <Input 
                        placeholder="Where to?" 
                        className="h-12 bg-white/50 border-none shadow-sm focus-visible:ring-primary text-base rounded-xl"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <Button className="w-full h-14 text-lg font-bold shadow-xl shadow-primary/20 rounded-2xl" onClick={handleRequestRide}>
                  Find Available Rides
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black">Choose a Ride</h3>
                </div>
                <div className="space-y-3">
                  {rideOptions.map((option) => (
                    <div 
                      key={option.id}
                      onClick={() => setSelectedRide(option)}
                      className={cn(
                        "flex items-center gap-4 p-4 rounded-2xl cursor-pointer border-2 transition-all duration-300",
                        selectedRide.id === option.id ? "border-primary bg-primary/5 shadow-xl scale-[1.02]" : "border-transparent bg-white shadow-sm hover:shadow-md"
                      )}
                    >
                      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg", option.color)}>
                        <option.icon className="h-7 w-7" />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-lg">{option.name}</div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1 font-medium">
                          <Clock className="h-3 w-3" /> {option.time}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-black text-primary">{option.price}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-4">
                  <Button variant="ghost" className="h-14 w-14 rounded-2xl bg-muted/50" onClick={() => setStep(1)}>
                    <ChevronRight className="h-6 w-6 rotate-180" />
                  </Button>
                  <Button className="flex-1 h-14 text-lg font-bold rounded-2xl shadow-xl shadow-primary/20" onClick={handleConfirmRide}>
                    Confirm {selectedRide.name}
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-in fade-in slide-in-from-bottom-8 duration-500 space-y-6">
                <div className="flex items-center gap-4 bg-primary p-6 rounded-3xl text-white shadow-2xl relative overflow-hidden">
                  <div className="relative">
                    <Image 
                      src="https://picsum.photos/seed/driver1/120/120" 
                      alt="Driver" 
                      width={80} 
                      height={80} 
                      className="rounded-2xl border-4 border-white/20 shadow-2xl"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-black text-[10px] font-black px-2 py-0.5 rounded-full shadow-lg border-2 border-primary">
                      ★ 4.9
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="text-xs opacity-80 font-black uppercase tracking-widest mb-1">Your Driver</div>
                    <div className="text-2xl font-black leading-none mb-1">{activeRide?.driverName || "John Doe"}</div>
                    <div className="text-sm opacity-90 font-medium">{activeRide?.carModel || "White Tesla Model 3"}</div>
                  </div>
                </div>
                
                <div className="bg-white rounded-3xl p-6 shadow-xl space-y-6 border border-slate-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Status</div>
                      <div className="font-bold text-primary flex items-center gap-2 uppercase">
                         <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                         {activeRide?.status || "Processing"}
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="h-14 rounded-2xl gap-2 font-bold">
                      <MessageSquare className="h-5 w-5" /> Message
                    </Button>
                    <Button variant="outline" className="h-14 rounded-2xl gap-2 font-bold">
                      <CreditCard className="h-5 w-5" /> Payment
                    </Button>
                  </div>
                </div>

                <Button variant="ghost" className="w-full text-destructive font-bold h-12" onClick={reset}>
                  Cancel Ride
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
