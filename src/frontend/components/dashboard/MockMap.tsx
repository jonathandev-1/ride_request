
"use client";

import { useEffect, useState } from "react";
import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";
import { Navigation, MapPin, AlertCircle, Compass, MousePointer2 } from "lucide-react";
import { cn } from "@/frontend/lib/utils";
import Image from "next/image";

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";
const DEFAULT_CENTER = { lat: -1.9441, lng: 30.0619 }; // Kigali

interface MockMapProps {
  pickup?: string;
  destination?: string;
  isSystemActive?: boolean;
  onLocationSelect?: (type: 'pickup' | 'destination', label: string) => void;
}

export function MockMap({ pickup, destination, isSystemActive = true, onLocationSelect }: MockMapProps) {
  const [mounted, setMounted] = useState(false);
  const [activeSelectType, setActiveSelectType] = useState<'pickup' | 'destination' | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleMapClick = (e: any) => {
    if (!activeSelectType || !onLocationSelect) return;
    
    // In a real Google Map, we would get geocoding data here.
    // For this mock, we simulate picking a location.
    const mockLocations = [
      "Kigali City Tower", "Kimironko Market", "Remera Corner", 
      "Gikondo Expo Ground", "Nyarutarama Heights", "Kacyiru Office"
    ];
    const randomLoc = mockLocations[Math.floor(Math.random() * mockLocations.length)];
    
    onLocationSelect(activeSelectType, randomLoc);
    setActiveSelectType(null); // Reset selection mode
  };

  if (!mounted) {
    return <div className="w-full h-full bg-slate-950 animate-pulse" />;
  }

  if (!isSystemActive) {
    return (
      <div className="relative w-full h-full bg-slate-950 flex flex-col items-center justify-center p-8 text-center overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="w-20 h-20 bg-destructive/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-destructive/30">
            <AlertCircle className="h-10 w-10 text-destructive" />
          </div>
          <h3 className="text-3xl font-black text-white tracking-tight italic uppercase">System Offline</h3>
          <p className="text-slate-500 max-w-xs mx-auto text-sm font-bold uppercase tracking-widest">
            THE TRACKING TERMINAL IS CURRENTLY DEACTIVATED.
          </p>
        </div>
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ff0000_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#070b14] flex items-center justify-center overflow-hidden">
      {/* Mock Map Background Image */}
      <div className="absolute inset-0 z-0 cursor-crosshair" onClick={handleMapClick}>
        <Image 
          src="https://picsum.photos/seed/kigalimap/1200/800" 
          alt="Mock Map" 
          fill 
          className="object-cover opacity-20 grayscale brightness-50"
          data-ai-hint="city map"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-[#070b14]/50" />
      </div>

      {/* Map Interaction Controls */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 z-30 flex gap-4 pointer-events-auto">
        <button 
          onClick={() => setActiveSelectType('pickup')}
          className={cn(
            "px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border",
            activeSelectType === 'pickup' 
              ? "bg-primary text-white border-primary shadow-[0_0_20px_rgba(40,65,189,0.5)]" 
              : "bg-slate-900/80 text-slate-400 border-white/10 backdrop-blur-md hover:bg-slate-800"
          )}
        >
          <div className="flex items-center gap-2">
            <MousePointer2 className="h-3 w-3" /> Select Pickup on Map
          </div>
        </button>
        <button 
          onClick={() => setActiveSelectType('destination')}
          className={cn(
            "px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border",
            activeSelectType === 'destination' 
              ? "bg-secondary text-white border-secondary shadow-[0_0_20px_rgba(71,181,235,0.5)]" 
              : "bg-slate-900/80 text-slate-400 border-white/10 backdrop-blur-md hover:bg-slate-800"
          )}
        >
          <div className="flex items-center gap-2">
            <MousePointer2 className="h-3 w-3" /> Select Dest on Map
          </div>
        </button>
      </div>
      
      {/* Centered Glass Card */}
      <div className="relative z-10 bg-slate-900/60 backdrop-blur-3xl p-8 py-12 rounded-[3rem] border border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.8)] max-w-md w-full mx-4 pointer-events-none">
        <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-8 rotate-12">
          <Navigation className="h-8 w-8 text-primary animate-pulse" />
        </div>
        <h3 className="text-2xl font-black text-white text-center tracking-tighter mb-2">
          {pickup && destination ? 'Route Established' : 'Awaiting Dispatch'}
        </h3>
        <p className="text-slate-500 text-center text-[10px] uppercase font-bold tracking-widest mb-10">
          {activeSelectType ? `Click on Map to set ${activeSelectType}` : 'Ready for New Mission'}
        </p>
        
        {/* Progress Visual */}
        <div className="flex items-center justify-center gap-4 relative">
          <div className="flex flex-col items-center gap-2">
             <div className={cn(
               "w-4 h-4 rounded-full transition-all duration-500",
               pickup ? "bg-primary shadow-[0_0_15px_#2841BD]" : "bg-slate-800"
             )} />
             <span className="text-[10px] text-slate-600 font-black uppercase tracking-widest">START</span>
          </div>
          <div className="flex-1 h-[2px] bg-slate-800 relative">
             {pickup && destination && (
               <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary w-full animate-in slide-in-from-left duration-1000" />
             )}
          </div>
          <div className="flex flex-col items-center gap-2">
             <div className={cn(
               "w-4 h-4 rounded-full transition-all duration-500",
               destination ? "bg-secondary shadow-[0_0_15px_#47B5EB]" : "bg-slate-800"
             )} />
             <span className="text-[10px] text-slate-600 font-black uppercase tracking-widest">DEST</span>
          </div>
        </div>
      </div>

      {/* Animated HUD Elements */}
      <div className="absolute bottom-10 right-10 z-10 hidden md:block">
        <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10">
          <Compass className="h-6 w-6 text-primary animate-spin-slow" />
          <div className="text-[10px] font-black uppercase tracking-[0.2em] text-white">
            <p className="opacity-50">Signal Strength</p>
            <p className="text-emerald-400">Optimal 100%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
