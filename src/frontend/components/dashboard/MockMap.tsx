
"use client";

import { useEffect, useState } from "react";
import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";
import { Navigation, MapPin, AlertCircle, Compass } from "lucide-react";
import { cn } from "@/frontend/lib/utils";
import Image from "next/image";

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";
const DEFAULT_CENTER = { lat: -1.9441, lng: 30.0619 }; // Kigali

interface MockMapProps {
  destination?: string;
  isSystemActive?: boolean;
}

export function MockMap({ destination, isSystemActive = true }: MockMapProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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

  // If no API key, show a high-quality mock map background with a placeholder image
  if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
    return (
      <div className="relative w-full h-full bg-[#070b14] flex items-center justify-center overflow-hidden">
        {/* Mock Map Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://picsum.photos/seed/kigalimap/1200/800" 
            alt="Mock Map" 
            fill 
            className="object-cover opacity-20 grayscale brightness-50"
            data-ai-hint="city map"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-[#070b14]/50" />
        </div>

        {/* Radar/Grid Overlay */}
        <div className="absolute inset-0 opacity-10 z-1" 
          style={{ 
            backgroundImage: `radial-gradient(circle at 2px 2px, #3b82f6 1px, transparent 0)`,
            backgroundSize: '40px 40px' 
          }} 
        />
        
        {/* Centered Glass Card */}
        <div className="relative z-10 bg-slate-900/60 backdrop-blur-3xl p-10 py-16 rounded-[3rem] border border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.8)] max-w-md w-full mx-4">
          <div className="w-20 h-20 bg-primary/20 rounded-3xl flex items-center justify-center mx-auto mb-10 rotate-12 shadow-2xl shadow-primary/20">
            <Navigation className="h-10 w-10 text-primary animate-pulse" />
          </div>
          <h3 className="text-3xl font-black text-white text-center tracking-tighter mb-4">
            {destination ? `Tracking: ${destination}` : 'Ready for Dispatch'}
          </h3>
          <p className="text-slate-500 text-center text-sm leading-relaxed font-medium mb-12">
            Terminal stands ready. Connect Google Maps API in .env for real-time satellite tracking and street intelligence.
          </p>
          
          {/* Progress Visual */}
          <div className="flex items-center justify-center gap-4 relative">
            <div className="flex flex-col items-center gap-2">
               <div className="w-4 h-4 rounded-full bg-primary shadow-[0_0_15px_#2841BD]" />
               <span className="text-[10px] text-slate-600 font-black uppercase tracking-widest">START</span>
            </div>
            <div className="flex-1 h-[2px] bg-slate-800 relative">
               {destination && (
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

  return (
    <APIProvider apiKey={API_KEY}>
      <div className="w-full h-full relative">
        <Map
          defaultCenter={DEFAULT_CENTER}
          defaultZoom={14}
          gestureHandling={'greedy'}
          disableDefaultUI={true}
          mapId={"dark_mode_style"}
          className="w-full h-full"
        >
          <Marker position={DEFAULT_CENTER} label="You" />
          {destination && <Marker position={{ lat: -1.950, lng: 30.065 }} label="Dest" />}
        </Map>
        
        <div className="absolute bottom-6 left-6 z-10 bg-slate-900/90 backdrop-blur-md px-5 py-3 rounded-2xl text-[10px] font-black text-white flex items-center gap-3 shadow-2xl border border-white/10 tracking-widest uppercase">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          Voyage Live Signal
        </div>
      </div>
    </APIProvider>
  );
}
