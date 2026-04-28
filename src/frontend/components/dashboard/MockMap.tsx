
"use client";

import { useEffect, useState } from "react";
import { Navigation, MapPin, AlertCircle, Compass, MousePointer2, Zap, Circle } from "lucide-react";
import { cn } from "@/frontend/lib/utils";
import Image from "next/image";

interface MockMapProps {
  pickup?: string;
  destination?: string;
  isSystemActive?: boolean;
  onLocationSelect?: (type: 'pickup' | 'destination', label: string) => void;
  progress?: number;
}

export function MockMap({ pickup, destination, isSystemActive = true, onLocationSelect, progress = 0 }: MockMapProps) {
  const [mounted, setMounted] = useState(false);
  const [activeSelectType, setActiveSelectType] = useState<'pickup' | 'destination' | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleMapClick = (e: any) => {
    if (!activeSelectType || !onLocationSelect) return;
    
    const mockLocations = [
      "Kigali City Tower", "Kimironko Market", "Remera Corner", 
      "Gikondo Expo Ground", "Nyarutarama Heights", "Kacyiru Office",
      "Gahanga Stadium", "Nyamirambo Sector", "Nyabugogo Terminal"
    ];
    const randomLoc = mockLocations[Math.floor(Math.random() * mockLocations.length)];
    
    onLocationSelect(activeSelectType, randomLoc);
    setActiveSelectType(null);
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

  const isTripActive = progress > 0 && progress < 100;

  return (
    <div className="relative w-full h-full bg-[#070b14] flex items-center justify-center overflow-hidden">
      {/* Background Map Image */}
      <div className="absolute inset-0 z-0 cursor-crosshair" onClick={handleMapClick}>
        <Image 
          src="https://picsum.photos/seed/kigalimap/1200/800" 
          alt="Mock Map" 
          fill 
          className={cn(
            "object-cover transition-opacity duration-1000 grayscale brightness-50",
            isTripActive ? "opacity-30" : "opacity-20"
          )}
          data-ai-hint="city map"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-[#070b14]/50" />
      </div>

      {/* Spatially Rendered Markers (Simulated) */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Current Location Dot (Always present) */}
        <div className="absolute top-[40%] left-[30%] -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/40 blur-md rounded-full animate-ping" />
            <div className="w-4 h-4 bg-primary rounded-full border-2 border-white shadow-lg relative z-10" />
            <span className="absolute top-6 left-1/2 -translate-x-1/2 text-[8px] font-black text-primary bg-black/50 px-2 py-0.5 rounded whitespace-nowrap uppercase tracking-widest">Your Location</span>
          </div>
        </div>

        {/* Pickup Marker */}
        {pickup && (
          <div className="absolute top-[60%] left-[20%] -translate-x-1/2 -translate-y-1/2 animate-in zoom-in duration-500">
            <div className="relative">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white/95 text-slate-900 px-3 py-1 rounded-lg text-[9px] font-bold shadow-xl border border-primary/20 whitespace-nowrap after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-8 after:border-transparent after:border-t-white/95">
                {pickup}
              </div>
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center border-4 border-white shadow-2xl">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
            </div>
          </div>
        )}

        {/* Destination Marker */}
        {destination && (
          <div className="absolute top-[30%] left-[70%] -translate-x-1/2 -translate-y-1/2 animate-in zoom-in duration-700">
            <div className="relative">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-secondary/95 text-white px-3 py-1 rounded-lg text-[9px] font-bold shadow-xl border border-white/20 whitespace-nowrap after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-8 after:border-transparent after:border-t-secondary/95">
                {destination}
              </div>
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center border-4 border-white shadow-2xl">
                <MapPin className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
        )}

        {/* Route Line (Simulated with SVG) */}
        {pickup && destination && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-50" preserveAspectRatio="none">
            <path 
              d="M 20% 60% Q 45% 50% 70% 30%" 
              stroke="white" 
              strokeWidth="4" 
              fill="transparent" 
              strokeDasharray="8 8" 
              className={isTripActive ? "animate-[dash_20s_linear_infinite]" : ""}
            />
            {isTripActive && (
              <circle r="6" fill="#47B5EB" className="animate-[move_10s_linear_infinite]" style={{
                offsetPath: "path('M 20% 60% Q 45% 50% 70% 30%')",
                offsetDistance: `${progress}%`
              }} />
            )}
          </svg>
        )}
      </div>

      {/* Map Interaction Controls */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 z-30 flex gap-4 pointer-events-auto">
        {!isTripActive && (
          <>
            <button 
              onClick={() => setActiveSelectType('pickup')}
              className={cn(
                "px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border shadow-2xl",
                activeSelectType === 'pickup' 
                  ? "bg-primary text-white border-primary shadow-primary/40" 
                  : "bg-slate-900/80 text-slate-400 border-white/10 backdrop-blur-md hover:bg-slate-800"
              )}
            >
              <div className="flex items-center gap-2">
                <MousePointer2 className="h-3 w-3" /> Select Pickup
              </div>
            </button>
            <button 
              onClick={() => setActiveSelectType('destination')}
              className={cn(
                "px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border shadow-2xl",
                activeSelectType === 'destination' 
                  ? "bg-secondary text-white border-secondary shadow-secondary/40" 
                  : "bg-slate-900/80 text-slate-400 border-white/10 backdrop-blur-md hover:bg-slate-800"
              )}
            >
              <div className="flex items-center gap-2">
                <MousePointer2 className="h-3 w-3" /> Select Dest
              </div>
            </button>
          </>
        )}
      </div>
      
      {/* Navigation HUD */}
      <div className={cn(
        "absolute bottom-24 sm:bottom-12 left-1/2 -translate-x-1/2 z-20 w-full max-w-sm px-6 transition-all duration-500",
        isTripActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      )}>
        <div className="bg-slate-900/90 backdrop-blur-2xl p-6 rounded-[2.5rem] border border-white/10 shadow-2xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-emerald-500/20 p-3 rounded-2xl">
              <Navigation className="h-5 w-5 text-emerald-500 animate-pulse" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Arrival Estimate</p>
              <p className="text-xl font-black text-white italic">~8 MINS</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Progress</p>
            <p className="text-xl font-black text-primary italic">{progress}%</p>
          </div>
        </div>
      </div>

      {/* Satellite Info */}
      <div className="absolute top-6 left-6 z-20 hidden md:block">
        <div className="bg-black/40 backdrop-blur-md border border-white/5 rounded-2xl p-4 flex items-center gap-4">
          <div className="relative">
             <Circle className="h-8 w-8 text-primary/20" />
             <Compass className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 text-primary animate-spin-slow" />
          </div>
          <div className="text-[8px] font-black uppercase tracking-[0.3em] text-white/40">
            <p>Lat: -1.9441</p>
            <p>Lng: 30.0619</p>
          </div>
        </div>
      </div>
      
      {/* Animated Elements CSS */}
      <style jsx>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -100;
          }
        }
        @keyframes move {
          from { offset-distance: 0%; }
          to { offset-distance: 100%; }
        }
      `}</style>
    </div>
  );
}
