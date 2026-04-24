"use client";

import { useState } from "react";
import { MockMap } from "@/components/dashboard/MockMap";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { MapPin, Search, Clock, CreditCard, ChevronRight, Car, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const rideOptions = [
  { id: 'standard', name: 'Standard', price: '$12.50', time: '4 min', icon: Car, color: 'bg-primary' },
  { id: 'premium', name: 'Premium', price: '$22.00', time: '6 min', icon: Sparkles, color: 'bg-indigo-600' },
  { id: 'pool', name: 'Pool', price: '$8.20', time: '12 min', icon: User, color: 'bg-secondary' },
];

export default function DashboardPage() {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [step, setStep] = useState(1); // 1: Input, 2: Select Ride, 3: Tracking
  const [selectedRide, setSelectedRide] = useState(rideOptions[0]);
  const { toast } = useToast();

  const handleRequestRide = () => {
    if (!pickup || !destination) {
      toast({ title: "Error", description: "Please enter both pickup and destination." });
      return;
    }
    setStep(2);
  };

  const handleConfirmRide = () => {
    toast({ title: "Ride Requested", description: "Searching for nearby drivers..." });
    setStep(3);
    // Simulate finding a driver
    setTimeout(() => {
      toast({ title: "Driver Assigned", description: "John is on his way in a White Tesla." });
    }, 2000);
  };

  const reset = () => {
    setStep(1);
    setPickup("");
    setDestination("");
  };

  return (
    <div className="relative h-full flex flex-col sm:flex-row">
      {/* Map Background */}
      <div className="flex-1 relative order-2 sm:order-1 min-h-[40vh] sm:min-h-0">
        <MockMap />
      </div>

      {/* Floating Control Panel */}
      <div className="w-full sm:w-[400px] bg-background/95 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none p-4 sm:absolute sm:top-0 sm:left-0 z-20 h-fit sm:h-full order-1 sm:order-2 overflow-auto">
        <Card className="glass-card mb-4 border-none shadow-2xl overflow-hidden">
          <CardHeader className="bg-primary text-primary-foreground pb-4">
            <CardTitle className="text-xl flex items-center gap-2">
              <Car className="h-5 w-5" /> VoyageConnect
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            {step === 1 && (
              <>
                <div className="space-y-4 relative">
                  <div className="absolute left-6 top-10 bottom-10 w-0.5 bg-muted-foreground/20 z-0" />
                  <div className="flex items-center gap-3 relative z-10">
                    <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <Label htmlFor="pickup" className="text-xs uppercase font-bold text-muted-foreground tracking-wider">Pickup</Label>
                      <Input 
                        id="pickup" 
                        placeholder="Current Location" 
                        className="bg-muted/50 border-none focus-visible:ring-secondary"
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-3 relative z-10">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0">
                      <MapPin className="h-3 w-3 text-white" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <Label htmlFor="destination" className="text-xs uppercase font-bold text-muted-foreground tracking-wider">Destination</Label>
                      <Input 
                        id="destination" 
                        placeholder="Where to?" 
                        className="bg-muted/50 border-none focus-visible:ring-primary"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <Button className="w-full h-12 text-lg shadow-lg" onClick={handleRequestRide}>
                  Find a Ride
                </Button>
              </>
            )}

            {step === 2 && (
              <>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold">Select Ride</h3>
                  <Badge variant="outline" className="text-primary border-primary">Estimated Fare</Badge>
                </div>
                <div className="space-y-3">
                  {rideOptions.map((option) => (
                    <div 
                      key={option.id}
                      onClick={() => setSelectedRide(option)}
                      className={cn(
                        "flex items-center gap-4 p-4 rounded-xl cursor-pointer border-2 transition-all",
                        selectedRide.id === option.id ? "border-primary bg-primary/5 shadow-md" : "border-transparent bg-muted/30 hover:bg-muted/50"
                      )}
                    >
                      <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center text-white", option.color)}>
                        <option.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold flex items-center gap-2">
                          {option.name}
                          {option.id === 'standard' && <Badge className="text-[10px] h-4">Best Value</Badge>}
                        </div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {option.time} away
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-primary">{option.price}</div>
                        <div className="text-[10px] text-muted-foreground">Incl. taxes</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2 pt-4">
                  <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>Back</Button>
                  <Button className="flex-[2]" onClick={handleConfirmRide}>Confirm {selectedRide.name}</Button>
                </div>
              </>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="flex items-center gap-4 bg-primary/10 p-4 rounded-xl">
                  <div className="relative">
                    <Image 
                      src="https://picsum.photos/seed/driver1/100/100" 
                      alt="Driver" 
                      width={64} 
                      height={64} 
                      className="rounded-full border-2 border-white shadow-md"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-yellow-400 text-xs font-bold px-1.5 rounded flex items-center gap-1">
                      ★ 4.9
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-lg">John Doe</div>
                    <div className="text-sm text-muted-foreground">White Tesla Model 3</div>
                    <div className="text-sm font-bold text-primary uppercase">ABC-1234</div>
                  </div>
                  <Button size="icon" variant="outline" className="rounded-full h-10 w-10 border-primary text-primary hover:bg-primary/10">
                    <Navigation className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Status</span>
                    <Badge className="bg-green-500 hover:bg-green-600">Heading to Pickup</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Estimated Arrival</span>
                    <span className="font-bold">4 mins</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-full rounded-full w-1/3 transition-all duration-1000" />
                  </div>
                </div>

                <Button variant="destructive" className="w-full" onClick={reset}>Cancel Ride</Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Tips or Rewards Card */}
        {step === 1 && (
          <Card className="glass-card border-none shadow-lg mt-4 bg-secondary text-white">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="bg-white/20 p-2 rounded-lg">
                <CreditCard className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold">10% Off your next 5 rides</div>
                <div className="text-[10px] opacity-80">Use code CONNECT10 during checkout</div>
              </div>
              <ChevronRight className="h-5 w-5 opacity-50" />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

import { Sparkles, Navigation as NavigationIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";